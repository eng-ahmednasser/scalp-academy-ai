---
name: ema-analysis
description: Explain EMA9, EMA21, and EMA200 in lesson context.
---

## Purpose

Explain EMA9, EMA21, and EMA200 in lesson context.

## When to use

Use when the learner asks to interpret a supplied EMA value or price interaction with an EMA.

## Inputs

price bars, EMA period/timeframe, session policy, or supplied EMA values.

## Outputs

Period/timeframe-specific EMA observation, calculation assumptions, and lagging-indicator caveat.

## Workflow

1. Confirm period/timeframe
2. use supplied data or calculate with disclosed seed
3. describe price relation and limitations.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- EMAs lag; never mix timeframes or claim an EMA break guarantees reversal.

## Examples

Price dips below 1m EMA9 but holds a marked level → report both supplied facts.

## References

- data.js#m3l3
- data.js#m8l4
- hyperscalp_ar.js (generated lesson ID: m13l4)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Period/timeframe explicit
- missing bars disclosed
- no outcome guarantee.
