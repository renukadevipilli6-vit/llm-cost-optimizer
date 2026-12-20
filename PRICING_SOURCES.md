# LLM Cost Optimizer — Pricing Sources

All prices are in USD per 1 million tokens (MTok), unless otherwise stated.

Research date: 2026-12-20

Prices are based on official provider documentation. Model categories such as flagship, mid-tier and smallest are project classifications, not necessarily official provider categories.

---

# 1. OpenAI

Official pricing: https://developers.openai.com/api/docs/pricing

Official model list: https://developers.openai.com/api/docs/models

Checked: 2026-12-20

Pricing type: Standard API pricing, short context.

## Selected models

### Flagship — GPT-6.3 Astra

- API ID: `gpt-6.3-astra`
- Input: $8.00 / MTok
- Output: $40.00 / MTok

### Mid-tier — GPT-6.2 Sol

- API ID: `gpt-6.2-sol`
- Input: $2.00 / MTok
- Output: $10.00 / MTok

### Efficient — GPT-6.1 Terra

- API ID: `gpt-6.1-terra`
- Input: $1.00 / MTok
- Output: $5.00 / MTok

### Smallest — GPT-6 Luna

- API ID: `gpt-6-luna`
- Input: $0.10 / MTok
- Output: $0.50 / MTok

## Prompt caching

| Model | Cached input | 30-minute write | 12-hour write |
|---|---:|---:|---:|
| GPT-6.3 Astra | $0.40 | $10.00 | $20.00 |
| GPT-6.2 Sol | $0.10 | $2.50 | $5.00 |
| GPT-6.1 Terra | $0.05 | $1.25 | $2.50 |
| GPT-6 Luna | $0.01 | $0.125 | $0.25 |

All prices are per MTok.

## Long-context pricing

For requests above 272,000 input tokens, Long-context rates apply to the entire request.

| Model | Input | Output | Cached input |
|---|---:|---:|---:|
| GPT-6.3 Astra | $16.00 | $60.00 | $0.80 |
| GPT-6.2 Sol | $4.00 | $15.00 | $0.20 |
| GPT-6.1 Terra | $2.00 | $7.50 | $0.10 |
| GPT-6 Luna | $0.20 | $0.75 | $0.02 |

Long-context cache-write prices:

| Model | 30-minute write | 12-hour write |
|---|---:|---:|
| GPT-6.3 Astra | $20.00 | $40.00 |
| GPT-6.2 Sol | $5.00 | $10.00 |
| GPT-6.1 Terra | $2.50 | $5.00 |
| GPT-6 Luna | $0.25 | $0.50 |

## Batch API pricing

| Model | Batch input | Batch output |
|---|---:|---:|
| GPT-6.3 Astra | $4.00 | $20.00 |
| GPT-6.2 Sol | $1.00 | $5.00 |
| GPT-6.1 Terra | $0.50 | $2.50 |
| GPT-6 Luna | $0.05 | $0.25 |

Batch prices are per MTok.

Batch caching prices are also available separately. They should be represented independently in the cost engine.

## Assumptions and limitations

- Selected one flagship, one mid-tier, one efficient and one smallest model.
- Short-context Standard pricing is the default.
- Long-context rates apply above 272,000 input tokens.
- Cache reads and cache writes have separate prices.
- Batch API is for eligible asynchronous workloads.
- Fast and Ultrafast processing modes are excluded from the initial calculator.
- Prices may change and should be rechecked before production use.

---

# 2. Anthropic

Official pricing: https://platform.claude.com/docs/en/about-claude/pricing

Official model list: https://platform.claude.com/docs/en/models/overview

Checked: 2026-12-20

Pricing type: Standard global Claude API pricing.

## Selected models

### Flagship — Claude Fable 5.2

- API ID: `claude-fable-5-2`
- Input: $8.00 / MTok
- Output: $40.00 / MTok

### Mid-tier — Claude Sonnet 5.5

- API ID: `claude-sonnet-5-5`
- Input: $2.00 / MTok
- Output: $10.00 / MTok

### Smallest — Claude Haiku 5.5

- API ID: `claude-haiku-5-5`
- Input: $0.10 / MTok for prompts up to 100,000 tokens
- Output: $0.50 / MTok for prompts up to 100,000 tokens
- For prompts over 100,000 tokens:
  - Input: $0.50 / MTok
  - Output: $2.50 / MTok

### Additional comparison model — Claude Opus 5.5

- API ID: `claude-opus-5-5`
- Input: $4.00 / MTok
- Output: $20.00 / MTok

Opus 5.5 is included as an additional comparison model. Fable 5.2 is the selected flagship because Anthropic lists it above Opus 5.5 for demanding reasoning and long-horizon agentic work.

## Prompt caching

| Model | 5-minute cache write | 1-hour cache write | Cache read |
|---|---:|---:|---:|
| Claude Fable 5.2 | $10.00 | $16.00 | $0.20 |
| Claude Sonnet 5.5 | $2.50 | $4.00 | $0.10 |
| Claude Haiku 5.5 (up to 100K) | $0.125 | $0.20 | $0.01 |
| Claude Haiku 5.5 (over 100K) | $0.625 | $1.00 | $0.05 |
| Claude Opus 5.5 | $5.00 | $8.00 | $0.20 |

All prices are per MTok.

## Batch API pricing

Anthropic offers a 50% discount on eligible input and output tokens through the Message Batches API.

| Model | Batch input | Batch output |
|---|---:|---:|
| Claude Fable 5.2 | $4.00 | $20.00 |
| Claude Sonnet 5.5 | $1.00 | $5.00 |
| Claude Haiku 5.5 (up to 100K) | $0.05 | $0.25 |
| Claude Haiku 5.5 (over 100K) | $0.25 | $1.25 |
| Claude Opus 5.5 | $2.00 | $10.00 |

All prices are per MTok.

## Assumptions and limitations

- Selected one flagship, one mid-tier and one smallest model.
- Claude Opus 5.5 is included as an additional comparison model.
- These categories are project classifications.
- Haiku has different pricing for prompts above 100,000 tokens.
- Cache writes and cache reads have separate prices.
- Batch processing is suitable for eligible asynchronous workloads.
- Anthropic confirms that prompt caching and Batch API discounts can be combined.
- Standard global pricing is used; regional inference premiums are excluded.
- Prices may change and should be rechecked before production use.

---

# Sources and research notes

## Official provider sources

1. OpenAI pricing:
   https://developers.openai.com/api/docs/pricing

2. OpenAI models:
   https://developers.openai.com/api/docs/models

3. OpenAI prompt caching:
   https://developers.openai.com/api/docs/guides/prompt-caching

4. Anthropic pricing:
   https://platform.claude.com/docs/en/about-claude/pricing

5. Anthropic model overview:
   https://platform.claude.com/docs/en/models/overview

## General research rules

- Use official provider pricing pages as the primary source.
- Record exact API model IDs.
- Do not assume that all providers support the same caching features.
- Record unavailable features as "Not offered" rather than inventing prices.
- Keep input and output prices separate.
- Distinguish Standard, cached, cache-write and Batch prices.
- Recheck prices before using them in the cost engine.


## Google Gemini
Official pricing: https://ai.google.dev/gemini-api/docs/pricing
Checked: 2026-12-20 (paid tier, Standard processing)

- Gemini 4 Argon (`gemini-4-argon`): input $4.00 / output $20.00 per MTok from 2026-12-01 (introductory $2.00 / $10.00 ended 2026-11-30). Cache read $0.20 (implicit caching only). Batch $2.00 / $10.00.
- Gemini 3.8 Flash (`gemini-3.8-flash`): input $0.75 / output $3.75 through 2026-12-31; $1.50 / $7.50 from 2027-01-01. Cache read $0.075 (from 2027-01-01: $0.15), storage $0.50 per MTok per hour (from 2027-01-01: $1.00). Batch $0.375 / $1.875.
- Gemini 3.5 Flash-Lite (`gemini-3.5-flash-lite`): input $0.30 / output $2.50. Cache read $0.03, storage $1.00 per MTok per hour. Batch $0.15 / $1.25.

Notes: no cache write fee. Free-tier prices excluded (data used to improve products). Priority, Flex and Contributor tiers excluded.



## 4. Mistral AI

**Official pricing source:** https://docs.mistral.ai/inference/pricing?currency=usd  
**Prompt caching source:** https://docs.mistral.ai/inference/conversations/advanced/prompt-caching  
**Checked:** 2026-12-20  
**Currency:** USD per 1 million tokens  
**Pricing tier:** Standard, global inference

| Role | Model | API model ID | Input | Cached input | Output |
|---|---|---|---:|---:|---:|
| Flagship | Mistral Large 4 | `mistral-large-4-0` | $0.70 | $0.07 | $2.10 |
| Mid-tier | Mistral 5 Flash | `mistral-5-flash` | $0.21 | $0.025 | $0.60 |
| Smallest | Mistral 5 Nano | `mistral-5-nano` | $0.105 | $0.0125 | $0.30 |

**Additional models:**

| Model | Input | Cached input | Output |
|---|---:|---:|---:|
| Mistral Small 4 | $0.15 | Not listed | $0.60 |
| Ministral 3 (3B) | $0.10 | Not listed | $0.10 |

**Pricing notes:**
- Batch API: Official Mistral FAQ confirms a 50% discount on Batch API requests. Individual Batch prices were not independently copied from the pricing tab.
- Cache-write fee: No separate cache-write fee is specified in the prompt-caching documentation.
- Cached input: Use the individual cached-input prices in the Standard pricing table where available.
- For models with no cached-input price listed, do not assume a cached-input discount in the cost engine.
- Regional inference: Adds 10% to standard list pricing; excluded from this comparison.
- Priority tier: Excluded from this comparison.

**Model selection decisions:**
- Mistral Large 4 is selected as flagship based on its position as Mistral's high-capability generalist model.
- Mistral 5 Flash is selected as the mid-tier comparison.
- Mistral 5 Nano is selected as the smallest and lowest-priced comparison.
- These roles are project classifications, not official Mistral pricing categories.

**Official sources:**
- https://docs.mistral.ai/inference/pricing?currency=usd
- https://docs.mistral.ai/inference/conversations/advanced/prompt-caching
- https://docs.mistral.ai/resources/faq
- https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview


## DeepSeek
Official pricing: https://api-docs.deepseek.com/quick_start/pricing
Checked: 2026-12-20 (USD per 1M tokens)

- deepseek-v4-pro (flagship): peak — cache hit $0.044 / cache miss $1.32 / output $3.96; off-peak — $0.022 / $0.66 / $1.98
- deepseek-flash (smallest): peak — cache hit $0.006 / cache miss $0.30 / output $1.20; off-peak — $0.003 / $0.15 / $0.60
- Mid-tier: not offered (DeepSeek lists two models only)
- Batch API: not offered
- Caching: automatic; no cache write fee

Notes: off-peak is half of peak. Peak = 01:00-04:00 and 06:00-10:00 UTC, Mon-Fri, excluding Chinese public holidays. Engine uses peak prices by default.

## Groq (open-weight models)
Official pricing: https://console.groq.com/docs/models
Checked: 2026-12-20

- openai/gpt-oss-120b: input $[ ] / output $[ ] per MTok
- openai/gpt-oss-20b: input $[ ] / output $[ ] per MTok
- Cached input: [confirm from docs]
- Batch API: [confirm discount and stacking from docs]

Notes: groq.com/pricing redirects to the homepage; prices come from the GroqCloud models documentation. Free tier excluded.


## 7. Together AI – Open-Weight Models

**Official serverless pricing:** https://docs.together.ai/docs/serverless-models  
**Official pricing page:** https://www.together.ai/pricing  
**Checked:** 2026-12-20  
**Currency:** USD per 1 million tokens  
**Deployment:** Serverless inference

### Model pricing

| Role | Model | API model ID | Input | Cached input | Output |
|---|---|---|---:|---:|---:|
| Flagship | Muse Spark Open 816B A42B | `meta-models/Muse-Spark-Open-816B-A42B` | $1.25 | $0.15 | $4.25 |
| Mid-tier | Muse Glimmer 30B | `meta-models/Muse-Glimmer-30B` | $0.35 | $0.04 | $1.50 |
| Smallest | GLM-5.3-Flash | `zai-org/GLM-5.3-Flash` | $0.15 | $0.03 | $0.50 |

### Open-weight verification

- Muse Spark Open: Muse Model License. Model weights are available subject to the license and usage policy.
- Muse Glimmer: Apache 2.0 license.
- GLM-5.3-Flash: MIT license.

### Pricing rules

- Cached input: Each selected model has a separately listed cached-input price.
- Cache-write fee: No separate fee listed in the pricing documentation consulted.
- Batch API: Supported by Together AI. The general documentation describes a 50% discount for most serverless models, but individual discounted prices for these three models were not independently verified.
- US-only inference: A 25% surcharge applies to models listed in the geo-specific pricing table. Do not automatically apply this to every model.
- Fast, Spot, and promotional variants are excluded from this comparison.

### Model selection decisions

- Selected Muse Spark Open as the flagship comparison.
- Selected Muse Glimmer as the mid-tier comparison.
- Selected GLM-5.3-Flash as the smallest comparison.
- Selected models from different model families because Together AI hosts models from multiple organizations.
- Verified the open-weight status using the respective model licenses.
- The current serverless chat catalog checked on December 20, 2026, did not list a Llama model.
- Used the official serverless documentation table consistently for all three models.

### Official sources

- https://docs.together.ai/docs/serverless-models
- https://www.together.ai/pricing
- https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B-NVFP4
- https://huggingface.co/meta-models/Muse-Glimmer-30B
- https://huggingface.co/zai-org/GLM-5.3-Flash
- https://docs.together.ai/docs/changelog