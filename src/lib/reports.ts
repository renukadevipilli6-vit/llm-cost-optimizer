import { getModel } from "./models";
import type { Quality, TaskType, WorkloadLine } from "./types";

export type Lever = "downgrade" | "caching" | "batch" | "routing" | "committed";

// The few fields this file needs from an engine line result.
export interface LineSummary {
  currentModelId: string;
  recommendedModelId: string;
  steps: { lever: string; saving: number }[];
}

export const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const modelName = (id: string) => getModel(id)?.name ?? id;

export const TASK_LABEL: Record<TaskType, string> = {
  chat: "chat",
  classification: "classification and extraction",
  summarisation: "summarisation",
  code: "code generation",
  rag: "RAG and Q&A",
  agentic: "agentic multi-step work",
};

const QUALITY_LABEL: Record<Quality, string> = {
  frontier: "must stay frontier",
  good_enough: "good enough is fine",
  cheapest: "cheapest that works",
};

export const LEVER_LABEL: Record<Lever, string> = {
  downgrade: "Model downgrade",
  caching: "Prompt caching",
  batch: "Batch pricing",
  routing: "Routing",
  committed: "Meterline committed capacity",
};

const leverLabel = (lever: string) => LEVER_LABEL[lever as Lever] ?? lever;

export type ReportCase = "high" | "medium" | "low";

// high: Meterline can capture a lot. low: be honest, don't invent savings.
export function classifyReport(a: {
  monthlySaving: number;
  optimisationSaving: number;
  currentCost: number;
}): ReportCase {
  if (a.monthlySaving > 1000) return "high";
  if (a.monthlySaving < 50) return "low";
  if (a.optimisationSaving < 0.05 * a.currentCost) return "low";
  return "medium";
}

export function lineReason(line: WorkloadLine, r: LineSummary): string {
  const current = modelName(r.currentModelId);

  if (r.recommendedModelId !== r.currentModelId) {
    const rec = getModel(r.recommendedModelId);
    return `${rec?.name ?? r.recommendedModelId} meets your "${QUALITY_LABEL[line.quality]}" requirement for ${TASK_LABEL[line.task]} (Tier ${rec?.tiers[line.task]}) at a lower price than ${current}.`;
  }

  const biggest = r.steps
    .filter((s) => s.lever !== "committed" && s.saving > 0)
    .sort((a, b) => b.saving - a.saving)[0];

  if (biggest) {
    return `${current} already fits your requirement; your biggest saving is ${leverLabel(biggest.lever).toLowerCase()} (${usd(biggest.saving)}/month).`;
  }
  return `${current} is already the cheapest option that meets your requirement; only committed capacity would lower the bill.`;
}

export function tradeoff(modelId: string, task: TaskType): string {
  const m = getModel(modelId);
  if (!m) return "";
  const tier = m.tiers[task];
  const base =
    tier === 1
      ? "Frontier quality, highest price band."
      : tier === 2
        ? "Near-frontier on most tasks at a lower price."
        : tier === 3
          ? "Best for simple, well-defined tasks; weaker on hard ones."
          : "Your current model (no benchmark placement for this task).";
  return m.provider === "DeepSeek" ? `${base} Check your data-residency rules.` : base;
}