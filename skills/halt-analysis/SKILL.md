---
name: halt-analysis
description: Build a factual timeline for a supplied halt and reopening.
---

## Purpose

Build a factual timeline for a supplied halt and reopening.

## When to use

Use when the learner asks to organize official halt and reopening information into a timeline.

## Inputs

official status/reason, halt price/time, resume time, quotes/trades, source/timezone.

## Outputs

Sourced halt/reopen timeline, observed post-halt data, gaps, and execution-risk checklist.

## Workflow

1. Verify source/time
2. separate last pre-halt trade from indicative/reopen price
3. summarize supplied reopen action
4. list gaps and risks.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never auto-enter after reopen; stops may gap; never guess halt reason/time.

## Examples

No official resume time → mark timeline incomplete and avoid current-status claims.

## References

- advanced_ar.js#m9l4
- hyperscalp_ar.js (generated lesson ID: m13l10)
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §4)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Source halt/resume timestamps
- disclose gap risk
- no entry instruction.
