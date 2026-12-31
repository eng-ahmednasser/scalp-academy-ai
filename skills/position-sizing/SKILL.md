---
name: position-sizing
description: Calculate whole-share size from user-defined risk, entry, stop, and caps.
---

## Purpose

Calculate whole-share size from user-defined risk, entry, stop, and caps.

## When to use

Use when the learner provides a risk amount, entry, and stop and asks for a share-size calculation.

## Inputs

risk amount, entry, stop, side, optional share/exposure limits, consistent units.

## Outputs

Whole-share result, stop distance, exposure, modeled risk, and unused risk with units.

## Workflow

1. Validate stop side
2. call `calculatePositionSize`
3. show formula, shares, exposure, modeled risk and assumptions.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Never choose a user's risk amount or stop; no leverage assumptions; disclose gap/slippage limits.

## Examples

$10 risk, $5 entry, $4.90 long stop → 100 shares before costs.

## References

- data.js#m5l2
- ai-core/src/calculations.mjs
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §8)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Reject wrong-side stop
- state units
- modeled risk is not guaranteed max loss.
