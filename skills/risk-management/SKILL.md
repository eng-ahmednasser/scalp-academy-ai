---
name: risk-management
description: Review user-defined per-trade and daily risk controls.
---

## Purpose

Review user-defined per-trade and daily risk controls.

## When to use

Use when the learner asks to review user-defined trade limits, daily limits, or exposure controls.

## Inputs

user-authored per-trade risk, daily loss limit, maximum trade count, open positions/exposure, planned stop, and demo/live account mode.

## Outputs

Defined/missing per-trade and daily controls with calculated exposure and caveats.

## Workflow

1. List each supplied limit and its current status
2. calculate only from supplied values
3. mark missing/stale controls unknown
4. do not create a default limit
5. advise pausing the checklist when required controls are missing
6. identify gap, cost, and open-risk limitations.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Do not recommend personalized risk percent; initial handover rules prohibit margin, overnight holds, and adding to losing positions; do not average down; daily limits cannot prevent gaps.

## Examples

Per-trade risk exists but no daily stop → identify the missing control and leave its value unset.

## References

- data.js#m5l1
- data.js#m5l2
- data.js#m5l3
- hyperscalp_ar.js (generated lesson ID: m13l11)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- User inputs distinct from defaults
- missing stays unknown
- show arithmetic source
- disclose gaps/costs.
