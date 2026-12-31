---
name: tape-reading
description: Combine supplied Level 2, Time & Sales, and volume observations.
---

## Purpose

Combine supplied Level 2, Time & Sales, and volume observations.

## When to use

Use when the learner asks to combine supplied order-book, print, and volume observations.

## Inputs

timestamped book changes, prints, volume, price movement, feed quality.

## Outputs

Separate L2, prints, and volume evidence, aligned/conflicting signals, and labeled hypotheses.

## Workflow

1. Summarize book
2. summarize executed prints
3. assess price progress/stall
4. label absorption/hidden seller as hypothesis with alternatives.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Book intent and executed trades differ; a static snapshot cannot confirm absorption; three signals do not guarantee outcome.

## Examples

Ask replenishes while prints hit ask and price stalls → describe possible absorption, not certainty.

## References

- data.js#m4l3
- data.js#m4l4
- hyperscalp_ar.js (generated lesson ID: m13l5)
- hyperscalp_ar.js (generated lesson ID: m13l6)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Report L2/prints/volume separately
- surface conflicting evidence
- label hypotheses.
