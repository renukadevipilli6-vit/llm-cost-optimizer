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