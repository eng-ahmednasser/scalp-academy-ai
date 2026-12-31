---
name: stock-scanning
description: Screen supplied stock data against configurable educational watchlist filters.
---

## Purpose

Screen supplied stock data against configurable educational watchlist filters.

## When to use

Use when the learner asks to filter a supplied watchlist or compare a stock with configured screen criteria.

## Inputs

price, float, daily/current volume, average volume, spread, catalyst evidence, timestamp, filing metadata, and configurable criteria.

## Outputs

Candidate rows with each configurable filter marked pass/fail/unknown, source time, and missing checks.

## Workflow

1. Verify symbol/session match
2. apply only the configured thresholds
3. report each filter as pass/fail/unknown
4. review supplied S-1/S-3/424B metadata as a follow-up
5. return watchlist candidates, never entries.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- $2–$15 price, 1–3M preferred float, ≥1M daily volume, ~5× RVOL, and ≤$0.05 spread are configurable educational defaults, not validation; filing forms alone do not prove issuance.

## Examples

Price passes but catalyst is missing → mark catalyst unknown and exclude from the fully qualified subset.

## References

- data.js#m2l1
- data.js#m2l2
- data.js#m8l5
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §4)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Missing spread stays unknown
- thresholds appear in output
- a match is not an order.
