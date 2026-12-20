export type TaskType =
  | "chat"
  | "classification"
  | "summarisation"
  | "code"
  | "rag"
  | "agentic";

export type Quality = "frontier" | "good_enough" | "cheapest";

export type Tier = 1 | 2 | 3;

export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Together";

// Prices are USD per 1 million tokens (MTok).
export interface CacheInfo {
  readPerM: number;             // price of a cache hit
  writePerM?: number;           // extra cost to write the cache (Anthropic, OpenAI)
  storagePerMPerHour?: number;  // hourly storage fee (Gemini)
}

export interface BatchInfo {
  inputPerM: number;
  outputPerM: number;
  stacksWithCache: boolean;     // can batch and caching discounts combine?
}

export interface ModelRecord {
  id: string;                   // our own id
  apiId: string;                // id used when calling the provider
  provider: Provider;
  name: string;
  role: "flagship" | "mid" | "small";
  inputPerM: number;
  outputPerM: number;
  cache?: CacheInfo;            // undefined = caching not offered
  batch?: BatchInfo;            // undefined = batch not offered
  // Missing task = not eligible to be RECOMMENDED for it (no evidence).
  tiers: Partial<Record<TaskType, Tier>>;
  priceUrl: string;
  checkedOn: string;
  notes?: string;
}

export interface WorkloadLine {
  modelId: string;              // the model the user uses today
  requestsPerMonth: number;
  inputTokens: number;          // average per request
  outputTokens: number;         // average per request
  task: TaskType;
  quality: Quality;
  cachedPrefixShare: number;    // 0 to 1
  batchableShare: number;       // 0 to 1
}