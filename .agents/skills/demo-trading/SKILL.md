---
name: demo-trading
description: Support safe paper-trading practice without connecting to a live account.
---

## Purpose

Support safe paper-trading practice without connecting to a live account.

## When to use

Use when the learner asks to review a paper-trading workflow or demo ticket before using it.

## Inputs

user-confirmed demo mode, supplied simulated ticket, strategy plan, and stated data-delay/entitlement status.

## Outputs

Demo-mode practice checklist, data delay, proposed ticket validation, and journal fields.

## Workflow

1. Review the user-provided ticket fields without submitting
2. check supplied risk/exit fields
3. state that no broker/feed connection is present
4. return a practice checklist and optional journal fields.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- No live credentials; no automatic execution; demo fills don't prove live quality; never claim to verify remote account mode without a connected trusted broker tool.

## Examples

User tests a hotkey → discuss the demo checklist from supplied details; do not activate it remotely.

## References

- data.js#m6l3
- data.js#m8l8
- data.js#m8l9
- advanced_ar.js#m12l4
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §12)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Identify account mode as user-supplied
- show data delay if given
- skill never submits order.
