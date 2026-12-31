---
name: risk-management
description: Review user-defined per-trade and daily risk controls.
---

## Purpose

Review user-defined per-trade and daily risk controls.

## When to use

Use when the learner asks to review user-defined trade limits, daily limits, or exposure controls.

## Inputs

user-authored risk/trade/daily limits, open exposure, stop plan, account mode.

## Outputs

Defined/missing per-trade and daily controls with calculated exposure and caveats.

## Workflow

1. Record limits
2. check entry/stop/size defined before paper setup
3. use deterministic arithmetic
4. identify missing daily stop/trade cap.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Do not recommend personalized risk percent; initial handover rules prohibit margin, overnight holds, and adding to losing positions; do not average down; daily limits cannot prevent gaps.

## Examples

Per-trade risk exists but no daily stop → identify the missing control without inventing a value.

## References

- data.js#m5l1
- data.js#m5l2
- data.js#m5l3
- hyperscalp_ar.js (generated lesson ID: m13l11)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- User inputs distinct from defaults
- arithmetic from code
- disclose gaps/costs.
