
import { describe, it, expect } from "vitest";
import { monthlyCost, ASSUMPTIONS, analyseWorkload } from "./index";
import type { ModelRecord, WorkloadLine } from "../types";
import { MODELS } from "../models";

const testModel: ModelRecord = {
  id: "test-model",
  apiId: "test-model",
  provider: "OpenAI",
  name: "Test Model",
  role: "mid",
  inputPerM: 2,
  outputPerM: 10,
  cache: {
    readPerM: 0.2,
    writePerM: 1,
  },
  batch: {
    inputPerM: 1,
    outputPerM: 5,
    stacksWithCache: false,
  },
  tiers: {
    chat: 1,
  },
  priceUrl: "https://example.com",
  checkedOn: "2026-12-20",
};

const workload: WorkloadLine = {
  modelId: "test-model",
  requestsPerMonth: 100,
  inputTokens: 1000,
  outputTokens: 500,
  task: "chat",
  quality: "frontier",
  cachedPrefixShare: 0.5,
  batchableShare: 0.25,
};

describe("LLM Cost Engine", () => {
  it("calculates normal monthly token cost correctly", () => {
    const cost = monthlyCost(testModel, workload, {
      cache: false,
      batch: false,
    });

    expect(cost).toBeCloseTo(0.7, 8);
  });

  it("calculates cached token cost correctly", () => {
    const cost = monthlyCost(testModel, workload, {
      cache: true,
      batch: false,
    });

    expect(cost).toBeCloseTo(0.614, 8);
  });

  it("calculates batch processing cost correctly", () => {
    const cost = monthlyCost(testModel, workload, {
      cache: false,
      batch: true,
    });

    expect(cost).toBeCloseTo(0.6125, 8);
  });

  it("does not apply cache savings when caching is disabled", () => {
    const normalCost = monthlyCost(testModel, workload, {
      cache: false,
      batch: false,
    });

    const cachedCost = monthlyCost(testModel, workload, {
      cache: true,
      batch: false,
    });

    expect(normalCost).toBeGreaterThan(cachedCost);
  });

  it("does not double-count standard and batch requests", () => {
    const cost = monthlyCost(testModel, workload, {
      cache: false,
      batch: true,
    });

    expect(cost).toBeCloseTo(0.75 * 0.7 + 0.25 * 0.35, 8);
  });

  it("uses the configured cache hit rate", () => {
    expect(ASSUMPTIONS.cacheHitRate).toBe(0.9);
  });

  it("analyses a workload and returns cost totals", () => {
    const model = MODELS.find(
      (item) => item.tiers.chat !== undefined,
    );

    if (!model) {
      throw new Error("No model supports the chat task");
    }

    const result = analyseWorkload([
      {
        ...workload,
        modelId: model.id,
      },
    ]);

    expect(result.results).toHaveLength(1);
    expect(result.currentCost).toBeGreaterThan(0);
    expect(result.finalCost).toBeGreaterThanOrEqual(0);
    expect(result.monthlySaving).toBeCloseTo(
      result.currentCost - result.finalCost,
      8,
    );
  });

  it("does not double-count savings across optimization steps", () => {
    const model = MODELS.find(
      (item) => item.tiers.chat !== undefined,
    );

    if (!model) {
      throw new Error("No model supports the chat task");
    }

    const result = analyseWorkload([
      {
        ...workload,
        modelId: model.id,
      },
    ]);

    const totalLeverSaving = Object.values(
      result.byLever,
    ).reduce((sum, saving) => sum + saving, 0);

    expect(totalLeverSaving).toBeCloseTo(
      result.monthlySaving,
      8,
    );
  });
});
