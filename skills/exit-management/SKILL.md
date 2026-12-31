---
name: exit-management
description: Review preplanned exits and thesis invalidation from supplied trade context.
---

## Purpose

Review preplanned exits and thesis invalidation from supplied trade context.

## When to use

Use when the learner asks to compare a preplanned exit or invalidation rule with supplied trade evidence.

## Inputs

side, entry/stop/target/scale plan, position size, chart levels and supplied momentum/book/tape changes.

## Outputs

Plan-vs-evidence review and deterministic risk/P&L results when inputs are supplied.

## Workflow

1. Restate plan
2. validate numbers with deterministic calculator
3. compare evidence with stated invalidation
4. return checklist and journal prompt.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Do not widen stops or average down; do not decide or execute live actions.

## Examples

Paper long has a defined 1m low stop and price closes below it → say stated invalidation condition is met; don't send an order.

## References

- data.js#m5l4
- advanced_ar.js#m10l3
- hyperscalp_ar.js (generated lesson ID: m13l9)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Plan references match user inputs
- scale quantities don't exceed shares
- no external action.
