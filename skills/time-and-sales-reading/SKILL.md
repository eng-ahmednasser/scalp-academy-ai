---
name: time-and-sales-reading
description: Explain prints and tape pace using supplied transaction data.
---

## Purpose

Explain prints and tape pace using supplied transaction data.

## When to use

Use when the learner provides timestamped prints and asks what the tape shows.

## Inputs

timestamped trades, price, size, venue/conditions, aggressor-classification source.

## Outputs

Time-windowed print/price/size summary, aggressor-source note, and data-completeness caveat.

## Workflow

1. Check completeness/aggregation
2. summarize print sizes and price progression
3. use aggressor labels only if provider-supplied or disclosed
4. compare price/book if present.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Large prints do not prove intent; hidden-seller interpretations are hypotheses; delayed data is not live confirmation.

## Examples

Repeated prints at ask while price advances → report observed prints/pace, not guaranteed continuation.

## References

- data.js#m4l2
- data.js#m4l3
- hyperscalp_ar.js (generated lesson ID: m13l6)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- State time window
- separate observations from inference
- flag feed gaps.
