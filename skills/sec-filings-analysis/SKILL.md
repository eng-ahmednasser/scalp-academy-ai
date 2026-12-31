---
name: sec-filings-analysis
description: Guide an educational review of SEC filings and potential dilution.
---

## Purpose

Guide an educational review of SEC filings and potential dilution.

## When to use

Use when the learner asks what a supplied SEC filing says about a possible offering or dilution.

## Inputs

issuer/CIK, form, accession/date, official EDGAR URL, and filing text or document supplied by the user.

## Outputs

Filing identity, date, linked facts, possible-vs-actual issuance distinction, and open questions.

## Workflow

1. Verify issuer and filing metadata
2. the local SEC client retrieves submission metadata and links only
3. inspect filing language only when actual text/document content is supplied
4. distinguish capacity from actual terms/sales
5. summarize sourced facts and unknowns.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- S-1/S-3/424B labels alone do not prove shares were sold; metadata lookup does not read or interpret filing documents; no legal or price-impact conclusions.

## Examples

A shelf filing is found → state that metadata alone cannot tell whether shares were sold; request the filing text to review actual terms.

## References

- advanced_ar.js#m9l5
- hyperscalp_ar.js (generated lesson ID: m13l2)
- references.js
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Capture issuer/form/date
- distinguish authorization vs issuance
- cite actual supplied filing text for document claims.
