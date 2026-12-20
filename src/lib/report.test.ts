import { describe, it, expect } from "vitest";
import { classifyReport, lineReason } from "./reports";
import type { LineSummary } from "./reports";
import type { WorkloadLine } from "./types";

describe("classifyReport", () => {
  it("flags large savings for a Meterline conversation", () => {
    expect(
      classifyReport({ monthlySaving: 1500, optimisationSaving: 1000, currentCost: 5000 }),
    ).toBe("high");
  });

  it("is honest about tiny savings", () => {
    expect(
      classifyReport({ monthlySaving: 20, optimisationSaving: 10, currentCost: 100 }),
    ).toBe("low");
  });

  it("treats a setup with almost no optimisation left as efficient", () => {
    expect(
      classifyReport({ monthlySaving: 400, optimisationSaving: 10, currentCost: 2000 }),
    ).toBe("low");
  });

  it("uses the middle case when there is a real but moderate saving", () => {
    expect(
      classifyReport({ monthlySaving: 400, optimisationSaving: 300, currentCost: 2000 }),
    ).toBe("medium");
  });
});

describe("lineReason", () => {
  const line: WorkloadLine = {
    modelId: "gpt-6-luna",
    requestsPerMonth: 1_000_000,
    inputTokens: 1000,
    outputTokens: 500,
    task: "classification",
    quality: "cheapest",
    cachedPrefixShare: 0,
    batchableShare: 0,
  };

  it("says so when the current model is already the cheapest fit", () => {
    const result: LineSummary = {
      currentModelId: "gpt-6-luna",
      recommendedModelId: "gpt-6-luna",
      steps: [
        { lever: "downgrade", saving: 0 },
        { lever: "committed", saving: 100 },
      ],
    };
    expect(lineReason(line, result)).toContain("already the cheapest");
  });

  it("explains a downgrade using the quality requirement", () => {
    const result: LineSummary = {
      currentModelId: "claude-fable-5-2",
      recommendedModelId: "claude-haiku-5-5",
      steps: [{ lever: "downgrade", saving: 500 }],
    };
    expect(lineReason({ ...line, modelId: "claude-fable-5-2" }, result)).toContain("meets your");
  });
});