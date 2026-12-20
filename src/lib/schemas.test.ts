
import { describe, it, expect } from "vitest";
import { MODELS } from "./models";
import {
  workloadLineSchema,
  workloadSchema,
} from "./schemas";

const validModel = MODELS.find(
  (model) => model.tiers.chat !== undefined,
);

if (!validModel) {
  throw new Error("No model supports chat");
}

const validLine = {
  modelId: validModel.id,
  requestsPerMonth: 1000,
  inputTokens: 1000,
  outputTokens: 500,
  task: "chat" as const,
  quality: "frontier" as const,
  cachedPrefixShare: 0.5,
  batchableShare: 0.2,
};

describe("Workload Schema Validation", () => {
  it("accepts a valid workload line", () => {
    const result = workloadLineSchema.safeParse(validLine);

    expect(result.success).toBe(true);
  });

  it("rejects an unknown model ID", () => {
    const result = workloadLineSchema.safeParse({
      ...validLine,
      modelId: "unknown-model",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a cache share above 1", () => {
    const result = workloadLineSchema.safeParse({
      ...validLine,
      cachedPrefixShare: 1.5,
    });

    expect(result.success).toBe(false);
  });

  it("rejects a batch share above 1", () => {
    const result = workloadLineSchema.safeParse({
      ...validLine,
      batchableShare: 1.5,
    });

    expect(result.success).toBe(false);
  });

  it("rejects negative token counts", () => {
    const result = workloadLineSchema.safeParse({
      ...validLine,
      inputTokens: -100,
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty workload", () => {
    const result = workloadSchema.safeParse([]);

    expect(result.success).toBe(false);
  });
});
