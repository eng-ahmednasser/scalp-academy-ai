---
name: breakout-retest-hold
description: Review the break, retest, and hold sequence around a supplied level.
---

## Purpose

Review the break, retest, and hold sequence around a supplied level.

## When to use

Use when the learner asks whether supplied price action has completed a break, retest, and hold sequence.

## Inputs

marked level, timestamped bars/timeframe, volume, optional book/tape evidence.

## Outputs

Break/retest/hold stage checklist with observed, missing, failed, and invalidation details.

## Workflow

1. Confirm level
2. check break
3. check return/retest
4. check whether bars held or failed
5. list missing stages and invalidation.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Do not assume the pattern when stages are absent; this is a checklist, not an order.

## Examples

Price breaks 5.00 but no retest occurs → report breakout observed, sequence incomplete.

## References

- data.js#m3l5
- data.js#m3l6
- hyperscalp_ar.js (generated lesson ID: m13l8)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Assess break/retest/hold independently
- missing stage stays missing
- no trade command.
