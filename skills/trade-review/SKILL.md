---
name: trade-review
description: Review supplied journal records for process and outcome patterns.
---

## Purpose

Review supplied journal records for process and outcome patterns.

## When to use

Use when the learner provides a set of trades and asks for descriptive performance or process statistics.

## Inputs

journal entries, sample size, rule labels, screenshot/context if available.

## Outputs

Sample-scoped descriptive metrics, process/outcome separation, and limitations.

## Workflow

1. Check completeness/units
2. calculate metrics on included trades
3. separate adherence from P&L
4. report sample caveats.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Do not infer edge from small samples; don't cherry-pick; historical results don't guarantee future returns.

## Examples

12 trades profitable but 5 rule violations → report both; no strategy-success verdict.

## References

- advanced_ar.js#m11l4
- data.js#m5l6
- advanced_ar.js#m10l3
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- State sample size
- separate adherence/P&L
- metrics trace to records.
