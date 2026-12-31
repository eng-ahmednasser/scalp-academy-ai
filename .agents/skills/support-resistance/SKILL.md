---
name: support-resistance
description: Organize supplied support, resistance, and nearby liquidity levels.
---

## Purpose

Organize supplied support, resistance, and nearby liquidity levels.

## When to use

Use when the learner asks to organize chart levels or compare them with supplied order-book liquidity.

## Inputs

bars, timeframe, prior high/low, premarket levels, round numbers, optional book snapshot.

## Outputs

Level list with origin/timeframe, chart-vs-book type, proximity, and evidence caveats.

## Workflow

1. List each level with origin/timeframe
2. separate chart levels from book liquidity
3. check supplied tests/rejections
4. note conflicts.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Levels are areas, not guaranteed barriers; book walls can change; do not invent levels.

## Examples

Prior high 5.00 and ask liquidity 4.98 → report them separately; note book can change.

## References

- data.js#m3l4
- hyperscalp_ar.js (generated lesson ID: m13l4)
- hyperscalp_ar.js (generated lesson ID: m13l8)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Every level has source/timeframe
- chart vs book distinct
- no bounce guarantee.
