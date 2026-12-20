## Anthropic

Official pricing: https://platform.claude.com/docs/en/about-claude/pricing

Official model list: https://platform.claude.com/docs/en/models/overview

Checked: 2026-12-20

All prices are USD per 1 million tokens (MTok). Standard global pricing is used.

### Selected models

- Flagship: Claude Opus 5.5
  - API ID: `claude-opus-5-5`
  - Input: $4.00 / MTok
  - Output: $20.00 / MTok

- Mid-tier: Claude Sonnet 5.5
  - API ID: `claude-sonnet-5-5`
  - Input: $2.00 / MTok
  - Output: $10.00 / MTok

- Smallest: Claude Haiku 5.5
  - API ID: `claude-haiku-5-5`
  - Input: $0.10 / MTok for prompts up to 100,000 tokens
  - Output: $0.50 / MTok for prompts up to 100,000 tokens
  - For prompts over 100,000 tokens: input $0.50 / MTok and output $2.50 / MTok

### Prompt caching

- Claude Opus 5.5:
  - 5-minute cache write: $5.00 / MTok
  - 1-hour cache write: $8.00 / MTok
  - Cache read: $0.20 / MTok

- Claude Sonnet 5.5:
  - 5-minute cache write: $2.50 / MTok
  - 1-hour cache write: $4.00 / MTok
  - Cache read: $0.10 / MTok

- Claude Haiku 5.5 (prompts up to 100,000 tokens):
  - 5-minute cache write: $0.125 / MTok
  - 1-hour cache write: $0.20 / MTok
  - Cache read: $0.01 / MTok

### Batch API

Anthropic offers a 50% discount on input and output token prices through the Message Batches API.

Standard versus batch prices:

- Claude Opus 5.5:
  - Standard: input $4.00 / output $20.00
  - Batch: input $2.00 / output $10.00

- Claude Sonnet 5.5:
  - Standard: input $2.00 / output $10.00
  - Batch: input $1.00 / output $5.00

- Claude Haiku 5.5 (prompts up to 100,000 tokens):
  - Standard: input $0.10 / output $0.50
  - Batch: input $0.05 / output $0.25

### Assumptions and limitations

- Selected one flagship, one mid-tier and one low-cost model.
- These categories are our classifications, not official Anthropic pricing labels.
- Standard global pricing is used as the default.
- Haiku has different pricing for prompts above 100,000 tokens.
- Cache writes and cache reads are charged at their respective rates, not as ordinary input tokens.
- Batch processing is suitable for eligible asynchronous workloads; it is not the default for real-time requests.
- Prices should be checked again before implementation because provider pricing can change.