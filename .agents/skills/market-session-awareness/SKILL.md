---
name: market-session-awareness
description: Classify supplied timestamps using New York session context.
---

## Purpose

Classify supplied timestamps using New York session context.

## When to use

Use when the learner asks which market session applies to a supplied timezone-aware timestamp.

## Inputs

timezone-aware timestamp/date, session calendar if available, configurable time windows.

## Outputs

New York session label, timezone conversion, configured window, and calendar uncertainty.

## Workflow

1. Convert with America/New_York
2. label premarket/regular/after-hours/closed
3. apply configured windows
4. flag unknown holidays/early closes.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Use the handover's 8:00–10:30 ET preferred window and skip the first 2–3 minutes after the open only as configurable defaults; beginners are advised to avoid premarket before 7:00 ET; never use fixed Cairo offset across DST.

## Examples

09:31 with no timezone → ask for timezone or label uncertain.

## References

- data.js#m1l2
- hyperscalp_ar.js (generated lesson ID: m13l3)
- ai-core/docs/STRATEGY-SOURCE-NOTES.md (handover §4)
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Handle DST
- don't guess holiday schedule
- preserve configurable windows.
