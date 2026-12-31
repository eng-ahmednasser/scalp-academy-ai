# Portable Skills Catalog

## Format

Use provider-neutral Markdown `SKILL.md` files, each with purpose, invocation conditions, inputs, outputs, workflow, rules, examples, references, and validation examples. Keep calculations and schemas in shared code where possible; skills instruct the model and do not duplicate executable logic. Add thin adapters for Codex, OpenCode, Claude Code, Cursor, and compatible clients after their actual discovery formats are verified.

## Proposed groups

- **Strategy:** `hyper-scalping`, `breakout-retest-hold`, `entry-confirmation`, `exit-management`, `market-session-awareness`, `halt-analysis`.
- **Scanning/research:** `stock-scanning`, `float-analysis`, `relative-volume`, `catalyst-research`, `sec-filings-analysis`.
- **Analysis:** `technical-analysis`, `vwap-analysis`, `ema-analysis`, `support-resistance`, `level2-reading`, `time-and-sales-reading`, `tape-reading`.
- **Risk/simulation:** `position-sizing`, `risk-management`, `pnl-calculation`, `slippage-calculation`, `backtesting`, `demo-trading`.
- **Learning/operations:** `trading-journal`, `trade-review`, `trading-psychology`.

## Validation

Each skill needs frontmatter/schema checks, required section checks, examples covering missing/stale data, explicit educational framing, and prompt regression cases. Validate that all numeric rules point to configurable engine values and source provenance. Existing curriculum, project handover, and strategy source notes are available and are used by the current catalog. The canonical standalone video transcript and separate prior notes are not available; do not present synthesized content as transcript-derived.

## Implementation status (2026-12-30)

The full initial 27-skill catalog is now authored under the website repository's `skills/<name>/SKILL.md` folders. All skills pass the structural validator. Each one references existing lesson IDs or the project handover; generated m13 lesson IDs are identified as IDs rather than file anchors. The standalone transcript remains unavailable, so no skill claims direct transcript provenance. The source definitions and regeneration helper are in `ai-core/scripts/generate-skill-catalog.mjs`.
