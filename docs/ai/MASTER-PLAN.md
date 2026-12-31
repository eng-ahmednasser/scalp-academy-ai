# Scalp-Academy AI — Master Plan

**Updated:** 2026-12-31
**Repository:** `Scalp-Academy`, branch `develop`
**Status:** Local educational and AI foundations are implemented and pushed to `origin/develop`. Provider, broker, model-backed tutor, and production deployment work still need owner-supplied access or release context.

## Objective

Extend the existing bilingual Scalp Academy website with reusable educational and market-intelligence capabilities. Preserve the static site and its existing workflows. Keep AI outputs source-grounded and educational, market integrations read-only until their terms and entitlements are verified, and live order execution disabled.

## Current implementation

- Dependency-free JavaScript modules provide position sizing, risk/reward, spread, exposure, P&L, market-data normalization, a configurable educational screen, SEC filing metadata lookup, policy-gated local tool scaffolding, and bar replay.
- Twenty-seven portable curriculum skills have structural validation and a sync utility for Codex, OpenCode, Claude Code, and Cursor. Sync copies shared skill files; client discovery behavior has not been verified for every client/version.
- A generated bilingual index contains 154 sourced lesson records. The website has a local tutor search view that returns lesson excerpts and source references, searches Arabic or English regardless of the interface language, and opens the source lesson. It does not generate model answers or send queries remotely.
- A local preview server is available with Node.js. The root README documents local site use and Codex skill setup.
- The current verified suite has 51 Node tests; all 27 skills validate. The knowledge bundle is generated from the existing lesson sources.

See [IMPLEMENTATION-ROADMAP.md](IMPLEMENTATION-ROADMAP.md) for phase status, constraints, and review closure.

## Dependencies before external integrations

1. Provide the canonical standalone hyper-scalping transcript/notes if that material should be separately represented. Existing curriculum and handover-derived source notes are already available.
2. Select a market-data provider and provide entitlement/terms evidence for the intended display and non-display use.
3. Confirm cPro API documentation and demo permissions before broker integration. No broker adapter or order submission exists.
4. Choose a model provider and trusted server endpoint before enabling generated tutor answers. Do not place provider credentials in browser code.
5. Identify the production deployment owner, source branch, and release workflow before promoting `develop` to `main` or changing deployed files. The repository has no checked-in deployment workflow; `main` remains at the `v0.1.0-baseline` commit.
6. Confirm whether learner sign-in and cross-device progress sync are required. Progress currently remains browser-local.
7. Supply an authorized historical dataset and simulation acceptance criteria before treating replay results as strategy evidence.

## Architecture direction

Keep a modular shared core with explicit data contracts, provenance, configurable rules, and thin website/local/provider adapters. Treat client-side policy helpers as scaffolding, not an authentication boundary. A trusted host must authenticate identity and construct approval context. Consume one-use approvals before execution and require a new approval after a failed or ambiguous attempt. Live execution remains blocked.

## Repository and planning source of truth

The website and AI code, including this plan, live in the `Scalp-Academy` Git repository. `docs/ai/` is the canonical plan directory. `C:\Users\Dell\Desktop\Projects\Scalp-Academy-AI` and `C:\Users\Dell\Desktop\Projects\Scalp-Academy-AI-PLAN.md` are convenience copies, not separate sources of truth.

See the [AI plan index](README.md) for the audit, architecture, skills, data, broker, runtime, security, and decision documents.
