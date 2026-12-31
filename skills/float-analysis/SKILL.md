---
name: float-analysis
description: Explain float data, source freshness, and its educational implications.
---

## Purpose

Explain float data, source freshness, and its educational implications.

## When to use

Use when the learner asks what a reported float means or provides float data to interpret.

## Inputs

ticker, float, units, source/date, and optionally shares outstanding or filings.

## Outputs

Float value with units, source/as-of date, comparison to the lesson range, and a liquidity/volatility caveat.

## Workflow

1. Confirm float vs shares outstanding
2. normalize units
3. check source/as-of date
4. explain the guide's size caution without selecting size.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Low float is a volatility/liquidity risk marker, not a bullish signal; 1–3M is a configurable lesson preference.

## Examples

An undated 0.8M value → label unverified and explain that lower float calls for smaller size in the lesson.

## References

- data.js#m2l3
- hyperscalp_ar.js (generated lesson ID: m13l2)
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §4)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Preserve units
- never infer float from market cap
- never infer price direction.
