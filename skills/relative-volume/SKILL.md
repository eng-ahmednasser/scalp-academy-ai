---
name: relative-volume
description: Explain and check relative volume using comparable volume inputs.
---

## Purpose

Explain and check relative volume using comparable volume inputs.

## When to use

Use when the learner asks to calculate or interpret relative volume from comparable volume inputs.

## Inputs

current volume, baseline volume, elapsed session/time bucket, timestamps, optional RVOL.

## Outputs

RVOL formula, calculated ratio, baseline period, comparability warning, and configurable threshold comparison.

## Workflow

1. Check same symbol/units
2. verify comparable time bucket
3. calculate current divided by baseline
4. state the baseline and threshold.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- A high ratio is activity context, not an entry signal; ~5× stays configurable.

## Examples

500K divided by comparable 100K baseline = 5×; state the baseline period.

## References

- data.js#m2l3
- hyperscalp_ar.js (generated lesson ID: m13l2)
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §4)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Reject zero baseline
- disclose partial/full-day mismatch
- no proven-predictor claim.
