---
name: slippage-calculation
description: Model stated execution slippage transparently for a scenario.
---

## Purpose

Model stated execution slippage transparently for a scenario.

## When to use

Use when the learner asks to compare reference prices with actual or assumed fills and fees.

## Inputs

reference price, actual/assumed fills, shares, fill sides, known fees.

## Outputs

Observed or assumed per-side slippage and total modeled cost by scenario.

## Workflow

1. Define reference
2. label assumption vs observed fill
3. compute per-side difference
4. compare scenarios.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Simulation is not a forecast of broker fills; don't omit supplied spread/fees; no unverified routing claims.

## Examples

100 shares × $0.01 per side → $2 modeled round-trip slippage.

## References

- advanced_ar.js#m12l1
- ai-core/src/calculations.mjs
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §8)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Label assumed vs observed
- count sides
- use consistent units.
