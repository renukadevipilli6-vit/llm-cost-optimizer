import { MODELS, getModel } from "../models";
import type { ModelRecord, Quality, Tier, WorkloadLine } from "../types";

export const ASSUMPTIONS = {
  cacheHitRate: 0.9,
  hoursPerMonth: 730,
  meterlineDiscount: 0.2,
};

// Share of requests assumed "easy" enough to send to a cheaper model.
const ROUTING_SHARE: Record<Quality, number> = {
  frontier: 0,
  good_enough: 0.3,
  cheapest: 0.5,
};

const MAX_TIER: Record<Quality, Tier> = {
  frontier: 1,
  good_enough: 2,
  cheapest: 3,
};

export type Lever = "downgrade" | "caching" | "batch" | "routing" | "committed";

export interface LeverStep {
  lever: Lever;
  saving: number;
}

export interface OptionSummary {
  modelId: string;
  monthlyCost: number;
  tier: Tier | undefined;
}

export interface LineResult {
  currentModelId: string;
  currentCost: number;
  recommendedModelId: string;
  routingModelId?: string;
  steps: LeverStep[];
  finalCost: number;
  totalSaving: number;
  optimisationSaving: number; // savings before the Meterline discount
  topOptions: OptionSummary[];
}

interface Options {
  cache: boolean;
  batch: boolean;
}

const PLAIN: Options = { cache: false, batch: false };

function mustGetModel(id: string): ModelRecord {
  const m = getModel(id);
  if (!m) throw new Error(`Unknown model id: ${id}`);
  return m;
}

// Cost of ALL requests, with prices scaled (used for batch discounts).
function tokenCost(
  m: ModelRecord,
  l: WorkloadLine,
  useCache: boolean,
  inScale: number,
  outScale: number,
): number {
  const cacheOn = useCache && m.cache !== undefined;
  const prefixTokens = cacheOn ? l.inputTokens * l.cachedPrefixShare : 0;
  const freshTokens = l.inputTokens - prefixTokens;

  let prefixPrice = 0;
  if (cacheOn && m.cache) {
    // A miss pays the cache-write price if the provider charges one,
    // otherwise the normal input price.
    const missPrice = m.cache.writePerM ?? m.inputPerM;
    prefixPrice =
      ASSUMPTIONS.cacheHitRate * m.cache.readPerM +
      (1 - ASSUMPTIONS.cacheHitRate) * missPrice;
  }

  const perRequest =
    (freshTokens * m.inputPerM * inScale +
      prefixTokens * prefixPrice * inScale +
      l.outputTokens * m.outputPerM * outScale) /
    1e6;

  return l.requestsPerMonth * perRequest;
}

export function monthlyCost(m: ModelRecord, l: WorkloadLine, opts: Options): number {
  const batchShare = opts.batch && m.batch ? l.batchableShare : 0;
  const cacheOn = opts.cache && m.cache !== undefined;

  const standard = (1 - batchShare) * tokenCost(m, l, cacheOn, 1, 1);

  let batched = 0;
  if (batchShare > 0 && m.batch) {
    const inScale = m.batch.inputPerM / m.inputPerM;
    const outScale = m.batch.outputPerM / m.outputPerM;
    batched =
      batchShare *
      tokenCost(m, l, cacheOn && m.batch.stacksWithCache, inScale, outScale);
  }

  // Hourly storage fee (Gemini): one cached copy of the prefix, all month.
  const storagePrice = m.cache?.storagePerMPerHour;
  const storage =
    cacheOn && storagePrice
      ? ((l.inputTokens * l.cachedPrefixShare) / 1e6) *
        storagePrice *
        ASSUMPTIONS.hoursPerMonth
      : 0;

  return standard + batched + storage;
}

// Cost of one model after applying caching, then batch, only when they help.
function optimise(m: ModelRecord, l: WorkloadLine) {
  const plain = monthlyCost(m, l, PLAIN);
  const cached = monthlyCost(m, l, { cache: true, batch: false });
  const cacheApplied = cached < plain;
  const afterCache = cacheApplied ? cached : plain;

  const batched = monthlyCost(m, l, { cache: cacheApplied, batch: true });
  const afterBatch = batched < afterCache ? batched : afterCache;

  return { plain, afterCache, afterBatch };
}

export function analyseLine(l: WorkloadLine): LineResult {
  const current = mustGetModel(l.modelId);
  const currentCost = monthlyCost(current, l, PLAIN);
  const maxTier = MAX_TIER[l.quality];

  // 1) Which models are allowed? (the current model is always allowed)
  const eligible = [{ model: current, opt: optimise(current, l) }];
  for (const m of MODELS) {
    if (m.id === current.id) continue;
    const tier = m.tiers[l.task];
    if (tier === undefined || tier > maxTier) continue;
    // a "downgrade" must be cheaper on its own, before caching or batch
    if (monthlyCost(m, l, PLAIN) > currentCost) continue;
    eligible.push({ model: m, opt: optimise(m, l) });
  }

  // Cheapest after caching and batch; ties keep the current model.
  let best = eligible[0];
  for (const e of eligible) {
    if (e.opt.afterBatch < best.opt.afterBatch - 1e-9) best = e;
  }

  // 2) Apply levers in a fixed order on a running cost.
  const steps: LeverStep[] = [];
  let running = currentCost;
  const apply = (lever: Lever, newCost: number) => {
    const saving = Math.max(0, running - newCost);
    steps.push({ lever, saving });
    running -= saving;
    return saving;
  };

  apply("downgrade", best.opt.plain);
  apply("caching", best.opt.afterCache);
  apply("batch", best.opt.afterBatch);

  // Routing: part of the traffic goes to the cheapest model that has a tier
  // for this task. It never applies when quality must stay frontier.
  const share = ROUTING_SHARE[l.quality];
  let routingModelId: string | undefined;
  let routedCost = running;
  if (share > 0) {
    let router: { model: ModelRecord; cost: number } | undefined;
    for (const m of MODELS) {
      if (m.id === best.model.id || m.tiers[l.task] === undefined) continue;
      const cost = optimise(m, l).afterBatch;
      if (!router || cost < router.cost) router = { model: m, cost };
    }
    if (router && router.cost < running) {
      routedCost = (1 - share) * running + share * router.cost;
      routingModelId = router.model.id;
    }
  }
  apply("routing", routedCost);

  const beforeCommitted = running;
  apply("committed", running * (1 - ASSUMPTIONS.meterlineDiscount));

  const topOptions: OptionSummary[] = [...eligible]
    .sort((a, b) => a.opt.afterBatch - b.opt.afterBatch)
    .slice(0, 3)
    .map((e) => ({
      modelId: e.model.id,
      monthlyCost: e.opt.afterBatch,
      tier: e.model.tiers[l.task],
    }));

  return {
    currentModelId: current.id,
    currentCost,
    recommendedModelId: best.model.id,
    routingModelId,
    steps,
    finalCost: running,
    totalSaving: currentCost - running,
    optimisationSaving: currentCost - beforeCommitted,
    topOptions,
  };
}

export function analyseWorkload(lines: WorkloadLine[]) {
  const results = lines.map(analyseLine);
  const sum = (f: (r: LineResult) => number) =>
    results.reduce((total, r) => total + f(r), 0);

  const byLever: Record<Lever, number> = {
    downgrade: 0,
    caching: 0,
    batch: 0,
    routing: 0,
    committed: 0,
  };
  for (const r of results) {
    for (const s of r.steps) byLever[s.lever] += s.saving;
  }

  const currentCost = sum((r) => r.currentCost);
  const finalCost = sum((r) => r.finalCost);

  return {
    results,
    currentCost,
    finalCost,
    monthlySaving: currentCost - finalCost,
    annualSaving: (currentCost - finalCost) * 12,
    optimisationSaving: sum((r) => r.optimisationSaving),
    byLever,
  };
}