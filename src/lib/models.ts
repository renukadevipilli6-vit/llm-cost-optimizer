import type { ModelRecord } from "./types";

const CHECKED = "2026-12-20";

const URL = {
  openai: "https://developers.openai.com/api/docs/pricing",
  anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  google: "https://ai.google.dev/gemini-api/docs/pricing",
  mistral: "https://docs.mistral.ai/inference/pricing",
  deepseek: "https://api-docs.deepseek.com/quick_start/pricing",
  together: "https://docs.together.ai/docs/serverless-models",
};

type Tiers = ModelRecord["tiers"];
const ALL_1: Tiers = { chat: 1, classification: 1, summarisation: 1, code: 1, rag: 1, agentic: 1 };
const ALL_2: Tiers = { chat: 2, classification: 2, summarisation: 2, code: 2, rag: 2, agentic: 2 };
const NO_EVIDENCE: Tiers = {}; // TODO: add tiers once sources are found

export const MODELS: ModelRecord[] = [
  // ---------- Anthropic ----------
  {
    id: "claude-fable-5-2", apiId: "claude-fable-5-2", provider: "Anthropic",
    name: "Claude Fable 5.2", role: "flagship", inputPerM: 8, outputPerM: 40,
    cache: { readPerM: 0.2, writePerM: 10 },
    batch: { inputPerM: 4, outputPerM: 20, stacksWithCache: true },
    tiers: ALL_1, priceUrl: URL.anthropic, checkedOn: CHECKED,
  },
  {
    id: "claude-opus-5-5", apiId: "claude-opus-5-5", provider: "Anthropic",
    name: "Claude Opus 5.5", role: "flagship", inputPerM: 4, outputPerM: 20,
    cache: { readPerM: 0.2, writePerM: 5 },
    batch: { inputPerM: 2, outputPerM: 10, stacksWithCache: true },
    tiers: ALL_1, priceUrl: URL.anthropic, checkedOn: CHECKED,
  },
  {
    id: "claude-sonnet-5-5", apiId: "claude-sonnet-5-5", provider: "Anthropic",
    name: "Claude Sonnet 5.5", role: "mid", inputPerM: 2, outputPerM: 10,
    cache: { readPerM: 0.1, writePerM: 2.5 },
    batch: { inputPerM: 1, outputPerM: 5, stacksWithCache: true },
    tiers: ALL_2, priceUrl: URL.anthropic, checkedOn: CHECKED,
  },
  {
    id: "claude-haiku-5-5", apiId: "claude-haiku-5-5", provider: "Anthropic",
    name: "Claude Haiku 5.5", role: "small", inputPerM: 0.1, outputPerM: 0.5,
    cache: { readPerM: 0.01, writePerM: 0.125 },
    batch: { inputPerM: 0.05, outputPerM: 0.25, stacksWithCache: true },
    tiers: { chat: 3, classification: 3, summarisation: 3, rag: 3 },
    priceUrl: URL.anthropic, checkedOn: CHECKED,
    notes: "Short-prompt rates (up to 100K tokens). Above 100K: $0.50 in / $2.50 out.",
  },

  // ---------- OpenAI ----------
  {
    id: "gpt-6.3-astra", apiId: "gpt-6.3-astra", provider: "OpenAI",
    name: "GPT-6.3 Astra", role: "flagship", inputPerM: 8, outputPerM: 40,
    cache: { readPerM: 0.4, writePerM: 10 },
    batch: { inputPerM: 4, outputPerM: 20, stacksWithCache: true },
    tiers: ALL_1, priceUrl: URL.openai, checkedOn: CHECKED,
    notes: "Short-context rates (up to 272K input tokens).",
  },
  {
    id: "gpt-6.2-sol", apiId: "gpt-6.2-sol", provider: "OpenAI",
    name: "GPT-6.2 Sol", role: "mid", inputPerM: 2, outputPerM: 10,
    cache: { readPerM: 0.1, writePerM: 2.5 },
    batch: { inputPerM: 1, outputPerM: 5, stacksWithCache: true },
    tiers: NO_EVIDENCE, priceUrl: URL.openai, checkedOn: CHECKED,
  },
  {
    id: "gpt-6.1-terra", apiId: "gpt-6.1-terra", provider: "OpenAI",
    name: "GPT-6.1 Terra", role: "mid", inputPerM: 1, outputPerM: 5,
    cache: { readPerM: 0.05, writePerM: 1.25 },
    batch: { inputPerM: 0.5, outputPerM: 2.5, stacksWithCache: true },
    tiers: NO_EVIDENCE, priceUrl: URL.openai, checkedOn: CHECKED,
  },
  {
    id: "gpt-6-luna", apiId: "gpt-6-luna", provider: "OpenAI",
    name: "GPT-6 Luna", role: "small", inputPerM: 0.1, outputPerM: 0.5,
    cache: { readPerM: 0.01, writePerM: 0.125 },
    batch: { inputPerM: 0.05, outputPerM: 0.25, stacksWithCache: true },
    tiers: { chat: 3, classification: 3, summarisation: 3 },
    priceUrl: URL.openai, checkedOn: CHECKED,
  },

  // ---------- Google ----------
  {
    id: "gemini-4-argon", apiId: "gemini-4-argon", provider: "Google",
    name: "Gemini 4 Argon", role: "flagship", inputPerM: 4, outputPerM: 20,
    cache: { readPerM: 0.2 }, // implicit caching only, no storage fee listed
    batch: { inputPerM: 2, outputPerM: 10, stacksWithCache: true },
    tiers: ALL_1, priceUrl: URL.google, checkedOn: CHECKED,
    notes: "Introductory $2/$10 ended 2026-11-30.",
  },
  {
    id: "gemini-3.8-flash", apiId: "gemini-3.8-flash", provider: "Google",
    name: "Gemini 3.8 Flash", role: "mid", inputPerM: 0.75, outputPerM: 3.75,
    cache: { readPerM: 0.075, storagePerMPerHour: 0.5 },
    batch: { inputPerM: 0.375, outputPerM: 1.875, stacksWithCache: true },
    tiers: { chat: 2, classification: 2, summarisation: 2, code: 2, rag: 2 },
    priceUrl: URL.google, checkedOn: CHECKED,
    notes: "Prices double on 2027-01-01 ($1.50 / $7.50).",
  },
  {
    id: "gemini-3.5-flash-lite", apiId: "gemini-3.5-flash-lite", provider: "Google",
    name: "Gemini 3.5 Flash-Lite", role: "small", inputPerM: 0.3, outputPerM: 2.5,
    cache: { readPerM: 0.03, storagePerMPerHour: 1 },
    batch: { inputPerM: 0.15, outputPerM: 1.25, stacksWithCache: true },
    tiers: NO_EVIDENCE, priceUrl: URL.google, checkedOn: CHECKED,
  },

  // ---------- Mistral ----------
  {
    id: "mistral-large-4", apiId: "mistral-large-4", provider: "Mistral",
    name: "Mistral Large 4", role: "flagship", inputPerM: 0.7, outputPerM: 2.1,
    cache: { readPerM: 0.07 },
    tiers: { chat: 3, classification: 3, summarisation: 3, rag: 3 },
    priceUrl: URL.mistral, checkedOn: CHECKED,
    notes: "TODO: check Batch tab and cache write fee.",
  },
  {
    id: "mistral-5-flash", apiId: "mistral-5-flash", provider: "Mistral",
    name: "Mistral 5 Flash", role: "mid", inputPerM: 0.21, outputPerM: 0.6,
    cache: { readPerM: 0.025 },
    tiers: NO_EVIDENCE, priceUrl: URL.mistral, checkedOn: CHECKED,
  },
  {
    id: "mistral-5-nano", apiId: "mistral-5-nano", provider: "Mistral",
    name: "Mistral 5 Nano", role: "small", inputPerM: 0.105, outputPerM: 0.3,
    cache: { readPerM: 0.0125 },
    tiers: NO_EVIDENCE, priceUrl: URL.mistral, checkedOn: CHECKED,
  },

  // ---------- DeepSeek (peak prices; no batch) ----------
  {
    id: "deepseek-v4-pro", apiId: "deepseek-v4-pro", provider: "DeepSeek",
    name: "DeepSeek V4 Pro", role: "flagship", inputPerM: 1.32, outputPerM: 3.96,
    cache: { readPerM: 0.044 },
    tiers: { chat: 3, classification: 3, summarisation: 3, code: 2, rag: 3 },
    priceUrl: URL.deepseek, checkedOn: CHECKED,
    notes: "Peak price. Off-peak is half. No mid-tier model exists.",
  },
  {
    id: "deepseek-flash", apiId: "deepseek-flash", provider: "DeepSeek",
    name: "DeepSeek Flash", role: "small", inputPerM: 0.3, outputPerM: 1.2,
    cache: { readPerM: 0.006 },
    tiers: { chat: 3, classification: 3, summarisation: 3 },
    priceUrl: URL.deepseek, checkedOn: CHECKED,
    notes: "Peak price. Off-peak is half.",
  },

  // ---------- Together (open-weight models) ----------
  {
    id: "muse-spark-open-816b", apiId: "meta-models/Muse-Spark-Open-816B-A42B", provider: "Together",
    name: "Muse Spark Open 816B", role: "flagship", inputPerM: 1.25, outputPerM: 4.25,
    cache: { readPerM: 0.15 },
    tiers: NO_EVIDENCE, priceUrl: URL.together, checkedOn: CHECKED,
    notes: "TODO: confirm open-weight license.",
  },
  {
    id: "muse-glimmer-30b", apiId: "meta-models/Muse-Glimmer-30B", provider: "Together",
    name: "Muse Glimmer 30B", role: "mid", inputPerM: 0.35, outputPerM: 1.5,
    cache: { readPerM: 0.04 },
    tiers: NO_EVIDENCE, priceUrl: URL.together, checkedOn: CHECKED,
  },
  {
    id: "glm-5.3-flash", apiId: "zai-org/GLM-5.3-Flash", provider: "Together",
    name: "GLM-5.3 Flash", role: "small", inputPerM: 0.15, outputPerM: 0.5,
    cache: { readPerM: 0.03 },
    tiers: { chat: 3, classification: 3, summarisation: 3 },
    priceUrl: URL.together, checkedOn: CHECKED,
  },
];

export const getModel = (id: string): ModelRecord | undefined =>
  MODELS.find((m) => m.id === id);