---
name: trading-journal
description: Structure a user-provided paper-trade record for review.
---

## Purpose

Structure a user-provided paper-trade record for review.

## When to use

Use when the learner asks to structure notes about a planned, simulated, or completed trade.

## Inputs

session/date, symbol, setup, entry/exit/fills, size, planned risk, notes/screenshots.

## Outputs

Structured proposed journal record with plan, fills, evidence, adherence, and missing fields.

## Workflow

1. Separate plan from outcome
2. capture sources/timestamps
3. calculate deterministic metrics
4. confirm before durable save.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never fabricate fills/screenshots; don't store credentials; profit doesn't prove rule adherence.

## Examples

Entry/exit are known but stop absent → preserve stop as missing; don't infer it from P&L.

## References

- data.js#m5l6
- advanced_ar.js#m10l3
- README.md — Trading Desk
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Planned and actual are separate
- missing stays missing
- writes need approved store.
