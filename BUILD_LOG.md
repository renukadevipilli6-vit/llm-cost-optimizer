# Build Log – LLM Cost Optimizer

## Day 1 – Project Setup

- Created the GitHub repository.
- Set up the Next.js project using TypeScript.
- Configured Tailwind CSS and ESLint.
- Installed the required npm packages.
- Created environment variable files.
- Prepared the project for Neon PostgreSQL integration.

## Next Steps

- Test the Neon database connection.
- Build the initial database integration.
- Start developing application features.

## Database Integration – Day 2

### Work Completed
- Installed and verified Vitest.
- Created a reusable PostgreSQL database helper.
- Configured Neon database connection.
- Created a temporary health check API.
- Tested database connectivity.

### What I Learned
- How to connect Next.js with PostgreSQL.
- How database connection pooling works.
- How to create GET API routes.
- How to execute SQL queries from a backend API.

### Next Steps
- Develop the LLM cost calculation engine.
- Create model pricing data.
- Write unit tests for cost calculations.

## Pricing Research – Day 3

### Work Completed
- Reviewed Google's official Gemini pricing documentation.
- Recorded the current input and output prices for Gemini models.
- Added Gemini model pricing information to `PRICING_SOURCES.md`.
- Recorded cached input pricing where published.
- Checked the availability status of Gemini 4 Argon.

### Pricing Research Notes
- Used the published pricing effective on December 20, 2026.
- Avoided using outdated introductory prices.
- Recorded the official Google pricing documentation as the source.

### Next Steps
- Complete pricing research for the remaining LLM providers.
- Create and organize model quality tiers in `MODEL_TIERS.md`.
- Begin implementing the LLM cost calculation engine.
- Write and run unit tests for cost calculations.


## Mistral Pricing Research – Day 3

### Work Completed
- Reviewed Mistral's official API pricing documentation.
- Compared Standard input, cached-input, and output prices.
- Recorded Mistral Large 4, Mistral 5 Flash, and Mistral 5 Nano.
- Reviewed Mistral's prompt-caching documentation.
- Verified the official 50% Batch API discount.

### Decisions
- Selected Large 4 as the flagship model.
- Selected 5 Flash as the mid-tier model.
- Selected 5 Nano as the smallest model.
- Used official published Standard prices.
- Recorded cached-input prices individually instead of applying one common multiplier.
- Excluded regional inference and Priority pricing from the comparison.
- Marked unavailable cached-input prices as not listed instead of assuming a discount.

### Next Steps
- Research DeepSeek API pricing.
- Complete the remaining provider pricing comparisons.
- Organize model quality tiers in MODEL_TIERS.md.
- Continue developing the cost calculation engine.


## DeepSeek Pricing Research – Day 3

### Work Completed
- Reviewed DeepSeek's official API pricing documentation.
- Recorded peak and off-peak input and output prices.
- Recorded separate cache-hit and cache-miss prices.
- Reviewed the official context-caching documentation.
- Checked the model context length and API model names.
- Added DeepSeek pricing research to PRICING_SOURCES.md.

### Decisions
- Recorded the two models listed by DeepSeek.
- Did not invent a mid-tier model because no separate mid-tier is listed.
- Selected peak pricing as the conservative default for cost estimates.
- Recorded off-peak pricing separately because it is 50% cheaper.
- Documented the V4 Pro routing notice and the discrepancy with its displayed pricing table.
- Used separate cache-hit and cache-miss token counts for cost calculations.
- Did not assume a batch discount because batch pricing was not listed in the documentation consulted.

### Next Steps
- Research hosted open-weight model pricing through Groq or Together AI.
- Complete the remaining provider pricing comparisons.
- Create model quality tiers in MODEL_TIERS.md.
- Continue developing and testing the cost calculation engine.

## Groq Pricing Research – Day 3

### Work Completed
- Reviewed Groq's official model documentation.
- Verified GPT-OSS 120B and GPT-OSS 20B prices.
- Recorded input, cached-input, and output prices.
- Checked the official Batch API documentation.
- Reviewed prompt-caching rules.
- Recorded the 50% Batch API discount.
- Confirmed that Batch and caching discounts do not stack.

### Decisions
- Selected GPT-OSS 120B as the flagship comparison.
- Selected GPT-OSS 20B as the smallest comparison.
- Did not invent a separate mid-tier model.
- Used official Groq model-page prices instead of older third-party prices.
- Recorded cached-input pricing separately.
- Excluded the free tier from production pricing comparisons.
- Used Groq's rule that Batch and caching discounts cannot be combined.



### Next Steps
- Complete MODEL_TIERS.md with model quality classifications.
- Organize provider pricing in src/lib/models.ts.
- Develop the cost calculation engine.
- Write unit tests for cost calculations and recommendations.



## Together AI Pricing Research – Day 3

### Work Completed
- Reviewed Together AI's official serverless model catalog.
- Verified input, cached-input, and output prices for three open-weight models.
- Checked Muse Spark Open, Muse Glimmer, and GLM-5.3-Flash model licenses.
- Checked Batch API and caching documentation.
- Checked the current serverless catalog for Llama models.
- Added Together AI pricing information to PRICING_SOURCES.md.

### Decisions
- Selected Muse Spark Open as flagship.
- Selected Muse Glimmer as mid-tier.
- Selected GLM-5.3-Flash as the smallest model.
- Used models from different model families because Together AI provides a multi-provider catalog.
- Did not claim that Together AI currently offers Llama through its serverless chat catalog.
- Recorded Batch discounts as not independently verified for the selected models.
- Used individual cached-input prices rather than assuming one common discount.

### Next Steps
- Complete model quality classifications in MODEL_TIERS.md.
- Organize model pricing and capabilities in src/lib/models.ts.
- Implement the cost calculation engine.
- Write unit tests for cost calculations and model recommendations.


## Model Tier Research – Day 3

### Work Completed
- Created `MODEL_TIERS.md` to document model quality tiers.
- Defined three quality levels: Frontier, Strong and Adequate.
- Identified six task categories: chat, classification and extraction, summarisation, code generation, RAG and agentic tasks.
- Listed public benchmark sources for evaluating model performance.
- Prepared a draft model placement table for further verification.

### Research and Verification
- Model rankings and benchmark scores still need to be verified against reliable sources.
- Models without sufficient evidence will not be assigned a tier.
- Task-specific performance will be considered rather than relying on one overall score.

### Next Steps
- Verify benchmark evidence and complete `MODEL_TIERS.md`.
- Finalise model placements based on verified evidence.
- Create `src/lib/models.ts` with model IDs, pricing and quality-tier information.
- Begin developing and testing the cost calculation engine.



## Cost Engine Development

### Work Completed
- Created the cost engine in `src/lib/engine/index.ts`.
- Implemented the monthly cost calculation.
- Added model downgrade, caching, batch processing and routing logic.
- Added Meterline's 20% discount as an assignment assumption.
- Created unit tests for cost calculations and optimisation logic.

### Assumptions
- Cache hit rate: 90%.
- Hours per month: 730.
- Meterline discount: 20%.
- Routing share for good-enough quality: 30%.
- Routing share for cheapest quality: 50%.
- Routing share for frontier quality: 0%.

### Verification
- Tests: [record actual result]
- TypeScript: [record actual result]
- ESLint: [record actual result]