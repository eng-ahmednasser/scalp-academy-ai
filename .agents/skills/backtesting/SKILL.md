---
name: backtesting
description: Define reproducible educational backtests and interpret results with limits.
---

## Purpose

Define reproducible educational backtests and interpret results with limits.

## When to use

Use when the learner asks to specify or interpret a reproducible historical strategy replay.

## Inputs

versioned rules/parameters, authorized historical OHLCV data, timestamps/timezone, time range, sample size, and fill/cost assumptions.

## Outputs

Reproducible test specification, assumptions, metrics/sample size, and out-of-sample caveats.

## Workflow

1. Freeze rules before the test
2. document source/coverage/timezone/adjustments
3. use lookahead-safe signal timestamps
4. define costs/fills/halts
5. separate in-sample tuning, validation, and out-of-sample periods
6. report sample size and metrics.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Backtests don't guarantee future results; identify survivorship/liquidity limits; disclose tuning/overfit; current replay omits account sizing, borrow availability, partial fills, and intratrade drawdown.

## Examples

Parameters chosen on the test period → label in-sample and require a separate validation sample.

## References

- advanced_ar.js#m11l4
- README.md — performance lab
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §9)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Document data and assumptions
- separate in/out sample
- include costs and drawdown.
