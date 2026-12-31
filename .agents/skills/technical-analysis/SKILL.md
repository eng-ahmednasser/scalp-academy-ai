---
name: technical-analysis
description: Structure multi-timeframe chart observations in the project's lesson context.
---

## Purpose

Structure multi-timeframe chart observations in the project's lesson context.

## When to use

Use when the learner asks to organize supplied chart observations across timeframes.

## Inputs

timestamped OHLCV bars, timeframe/session, VWAP/EMA values, marked levels.

## Outputs

Timeframe-labeled structure, supplied indicator relationships, conflicts, and missing chart evidence.

## Workflow

1. Verify symbol/timezone
2. review 4H context, 15m structure, 1m levels, then 5s/10s timing
3. list conflicts and missing series.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never invent bars/indicators; a chart pattern alone does not establish an edge.

## Examples

Price above 1m VWAP but near 4H resistance → report both observations and the conflict.

## References

- data.js#m3l1
- data.js#m3l2
- data.js#m3l3
- data.js#m3l4
- advanced_ar.js#m10l1
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- State timeframe
- disclose missing indicators
- preserve conflicting context.
