---
name: pnl-calculation
description: Compute gross and net trade P&L with explicit cost assumptions.
---

## Purpose

Compute gross and net trade P&L with explicit cost assumptions.

## When to use

Use when the learner asks to calculate gross or net profit and loss from supplied trade details.

## Inputs

side, entry/exit or mark, whole shares, total fees, per-side slippage.

## Outputs

Gross-to-net P&L bridge with explicit slippage, fees, and realized-vs-mark labels.

## Workflow

1. Confirm fills vs marks
2. call `calculatePnl`
3. show gross-to-net bridge
4. state omitted costs.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never invent fills/fees; don't describe unrealized as realized; P&L doesn't validate a setup.

## Examples

$5 to $5.20 long, 100 shares, $0.01 slippage per side, $1 fees → gross ~$20, costs $3, net ~$17.

## References

- data.js#m5l3
- advanced_ar.js#m11l1
- ai-core/src/calculations.mjs
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Check side/units
- show both sides' slippage
- distinguish gross/net.
