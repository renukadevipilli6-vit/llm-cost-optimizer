
import { z } from "zod";
import { MODELS } from "./models";

const validModelIds = new Set(
  MODELS.map((model) => model.id),
);

export const workloadLineSchema = z.object({
  modelId: z.string().min(1).refine(
    (id) => validModelIds.has(id),
    { message: "Unknown model ID" },
  ),

  requestsPerMonth: z.number().int().nonnegative(),
  inputTokens: z.number().int().nonnegative(),
  outputTokens: z.number().int().nonnegative(),

  task: z.enum([
    "chat",
    "classification",
    "summarisation",
    "code",
    "rag",
    "agentic",
  ]),

  quality: z.enum([
    "frontier",
    "good_enough",
    "cheapest",
  ]),

  cachedPrefixShare: z.number().min(0).max(1),
  batchableShare: z.number().min(0).max(1),
}).strict();

export const workloadSchema = z
  .array(workloadLineSchema)
  .min(1, "At least one workload line is required");

export type ValidatedWorkloadLine = z.infer<
  typeof workloadLineSchema
>;
