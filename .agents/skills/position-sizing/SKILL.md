---
name: position-sizing
description: Calculate whole-share size from user-defined risk, entry, stop, and caps.
---

## Purpose

Translate a user-defined risk budget and stop distance into a whole-share estimate under user-defined caps.

## When to use

Use when the learner provides a risk amount, entry, and stop and asks for a share-size calculation.

## Inputs

user-specified risk budget, entry, stop, long/short side, currency/share unit, and optional user-specified max shares or notional exposure cap.

## Outputs

Whole-share result, stop distance, exposure, modeled risk, and unused risk with units.

## Workflow

1. Require positive risk/entry/stop and consistent units
2. validate the stop is on the loss side for the selected side
3. compute risk/share = absolute(entry − stop)
4. floor risk budget / risk per share to whole shares
5. cap at the smaller of max shares and floor(notional cap / entry) when supplied
6. report zero-share outcomes explicitly
7. return shares, notional exposure, modeled stop risk, unused risk, and the binding cap.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never choose risk, entry, stop, side, or caps; costs/fees/slippage are not included in this sizing result; a gap can exceed modeled risk; short-side arithmetic does not establish borrow or account permission.

## Examples

$1 risk, $5 entry, $4.70 long stop → floor(1 / 0.30) = 3 shares and $0.90 modeled risk before costs; a $10 notional cap at $5/share further caps size at 2 shares.

## References

- data.js#m5l2
- ai-core/src/calculations.mjs
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §8)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Reject wrong-side stop
- require currency/share units
- explain rounding and cap
- zero shares is not rounded up
- modeled risk is not guaranteed max loss.
