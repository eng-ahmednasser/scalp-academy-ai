---
name: vwap-analysis
description: Explain VWAP and review its supplied/calculated relationship to price.
---

## Purpose

Explain VWAP and review its supplied/calculated relationship to price.

## When to use

Use when the learner asks how price relates to a supplied or calculated session VWAP.

## Inputs

timestamped bars or VWAP values, volume, session anchor, timezone.

## Outputs

Session anchor, source/calculation method, price relationship, and VWAP limitations.

## Workflow

1. Confirm session anchor
2. if calculating, disclose bar-based typical-price×volume method
3. describe price interaction
4. note VWAP can fail.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never treat VWAP as an automatic order; do not blend premarket/regular values without labeling.

## Examples

One cross above VWAP → describe the cross and ask whether it held; don't call it confirmed support.

## References

- data.js#m3l2
- data.js#m8l4
- hyperscalp_ar.js (generated lesson ID: m13l4)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- State session
- distinguish calculated vs supplied value
- no guarantee wording.
