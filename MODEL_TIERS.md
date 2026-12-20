# Model Tiers

Checked: 2026-12-20

## Method

Each model gets a tier (1, 2 or 3) for each of six task types.

- **Tier 1 (frontier):** at or near the top of public leaderboards.
- **Tier 2 (strong):** near-frontier on most tasks at a much lower price.
- **Tier 3 (adequate):** good for simple, well-defined tasks; clearly behind on hard ones.

The cost engine uses these rules:

| User quality requirement | Eligible tiers |
|---|---|
| Must stay frontier | Tier 1 |
| Good enough is fine | Tier 1 and 2 |
| Cheapest that works | Tier 1, 2 and 3 |

A model with no tier for a task type is never recommended for that task.

## Sources

- Arena text leaderboard: https://arena.ai/leaderboard/chat/text
- Artificial Analysis Intelligence Index: https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence
- Artificial Analysis Coding Agent Index: https://artificialanalysis.ai/agents/coding-agents
- SWE-bench Verified (Vals.ai): https://vals.ai/benchmarks/swebench
- Terminal-Bench 4.0 (Snorkel): https://snorkel.ai/leaderboard/swe-bench-cli/
- Anthropic model positioning: https://platform.claude.com/docs/en/about-claude/pricing

## Placements

| Model | Chat | Classification | Summarisation | Code | RAG | Agentic | Evidence |
|---|---|---|---|---|---|---|---|
| GPT-6.3 Astra | 1 | 1 | 1 | 1 | 1 | 1 | TODO: confirm Arena rank and Intelligence Index score |
| Claude Fable 5.2 | 1 | 1 | 1 | 1 | 1 | 1 | TODO: confirm |
| Gemini 4 Argon | 1 | 1 | 1 | 1 | 1 | 1 | TODO: confirm Arena rank |
| Claude Opus 5.5 | 1 | 1 | 1 | 1 | 1 | 1 | TODO: confirm |
| Claude Sonnet 5.5 | 2 | 2 | 2 | 2 | 2 | 2 | TODO: confirm Intelligence Index score |
| Gemini 3.8 Flash | 2 | 2 | 2 | 2 | 2 | - | TODO: confirm Arena rank and DeepSWE result |
| DeepSeek V4 Pro | 3 | 3 | 3 | 2 | 3 | - | TODO: confirm SWE-bench Verified score |
| Claude Haiku 5.5 | 3 | 3 | 3 | - | 3 | - | TODO: confirm Terminal-Bench result |
| GPT-6 Luna | 3 | 3 | 3 | - | - | - | TODO: confirm |
| GLM-5.3 Flash | 3 | 3 | 3 | - | - | - | TODO: confirm |

`-` means not eligible for that task type (not enough evidence or clearly too weak).

## Judgment calls

- TODO: Where benchmarks disagreed (for example Gemini 3.8 Flash), explain what you decided and why.
- TODO: Explain why code and agentic tasks never allow Tier 3.

## Known limitations

- Artificial Analysis released Intelligence Index v5 on Oct 27, 2026, so scores from before and after that date are not directly comparable.
- Prices and rankings change often; recheck before relying on them.
- The engine uses list prices and does not model extra reasoning-token usage.

## Models not yet placed (no evidence found)

GPT-6.2 Sol, GPT-6.1 Terra, Gemini 3.5 Flash-Lite, Mistral 5 Flash, Mistral 5 Nano, Muse Spark Open 816B, Muse Glimmer 30B.