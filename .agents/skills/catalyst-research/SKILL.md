---
name: catalyst-research
description: Organize verifiable catalyst evidence and distinguish facts from interpretation.
---

## Purpose

Organize verifiable catalyst evidence and distinguish facts from interpretation.

## When to use

Use when the learner asks to verify a news catalyst or distinguish sourced facts from commentary.

## Inputs

ticker, headline, publisher/official URL, publication time, event date, source text.

## Outputs

Source-linked catalyst facts, publication time, category, dilution follow-up, and unresolved claims.

## Workflow

1. Record source/time
2. separate company facts from commentary
3. check ticker and recency
4. flag financing questions for filing review.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never fabricate news; catalyst presence implies no direction; no link/source means unverified.

## Examples

User says only 'FDA news' with no link → ask for source or mark catalyst unverified.

## References

- data.js#m2l4
- hyperscalp_ar.js (generated lesson ID: m13l2)
- references.js
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Every fact has date/source
- facts and inference are separate
- no source is unverified.
