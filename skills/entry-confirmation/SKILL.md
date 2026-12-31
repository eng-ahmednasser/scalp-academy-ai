---
name: entry-confirmation
description: Apply chart, Level 2, and Time & Sales as a three-source educational checklist.
---

## Purpose

Apply chart, Level 2, and Time & Sales as a three-source educational checklist.

## When to use

Use when the learner asks to review a setup checklist against supplied chart, book, and tape data.

## Inputs

marked setup, chart/volume evidence, timestamped book, tape observations.

## Outputs

Chart, Level 2, and tape/volume checklist marked present/missing/stale/conflicting.

## Workflow

1. Review chart/level
2. review visible liquidity/spread
3. review prints/volume
4. mark each present, missing, stale, or conflicting.

## Rules

- Educational only; do not make a buy/sell recommendation.
- Use supplied/cited data and report missing, stale, or conflicting evidence.
- Do not claim the method or threshold is independently validated.
- Use a deterministic helper only when the caller exposes it; otherwise show the formula and inputs transparently without claiming a tool was invoked.
- Never provide entry permission or execute; confirmation is not proof; do not fabricate a source; no feed or broker tool is wired, so never claim to observe live state or submit an entry.

## Examples

Break/retest is visible but Level 2 is delayed and tape unavailable → mark checklist incomplete.

## References

- hyperscalp_ar.js (generated lesson ID: m13l7)
- hyperscalp_ar.js (generated lesson ID: m13l8)
- data.js#m4l4
- The standalone video transcript was unavailable; do not invent transcript provenance.

## Validation tests

- Report all three sources
- stale data not confirmation
- no buy/sell output.
