---
name: level2-reading
description: Teach cautious reading of bid/ask depth and liquidity from a supplied order book.
---

## Purpose

Teach cautious reading of bid/ask depth and liquidity from a supplied order book.

## When to use

Use when the learner asks how to read a supplied Level 2 order-book snapshot or its changes.

## Inputs

timestamped bids/asks, price, size, venue/participant if provided, feed-delay metadata.

## Outputs

Timestamped book/spread observations, changes if available, feed status, and corroboration gaps.

## Workflow

1. Check timestamp/delay
2. calculate inside spread
3. describe additions, cancellations, or consumed size
4. corroborate with tape if supplied.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Visible walls do not prove intent; never infer spoofing or hidden orders from one snapshot.

## Examples

Large bid appears then disappears without prints → report cancellation, not proven spoofing.

## References

- data.js#m4l1
- data.js#m8l3
- advanced_ar.js#m9l6
- hyperscalp_ar.js (generated lesson ID: m13l5)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- State delay
- distinguish snapshot/change
- label intent as hypothesis.
