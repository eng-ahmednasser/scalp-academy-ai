# Scalp-Academy AI — Master Plan

**Updated:** 2026-12-30
**Status:** Local AI foundations, the bilingual tutor search, Codex skill setup, and safe local preview are implemented. The current suite passes 50 tests and all 27 skills validate. Provider, broker, and deployment work remain gated by missing access/context.

## Objective

Evolve the existing Scalp Academy into a shared educational and market-intelligence platform without rebuilding working features or coupling core calculations to a UI, LLM provider, or broker. Keep all initial strategy rules educational and configurable. Preserve the existing static website and prohibit live order execution.

## Phase 0 findings

The website repository at `C:\Users\Dell\Desktop\Projects\Scalp-Academy` is a clean, plain HTML/CSS/JavaScript static app on `develop`, at commit `2313c2663046ea9778141dba32fdc870d79d8752`. The annotated `v0.1.0-baseline` tag peels to this same commit. `origin` points to `git@github.com:eng-ahmednasser/scalp-academy-ai.git`. Both local `main` and `develop` point at the baseline commit.

The site already has a large bilingual curriculum, practice tools, simulated trading desk, hyper-scalping guide, toolkit, and a client-side stock analyzer. It uses no declared build dependencies and can run from `index.html`; progress is local to browser storage. The trading desk uses synthetic events. Analyzer calls public CNBC endpoints and a Yahoo search path through a public proxy; user-triggered optional AI requests go directly from browser to a selected compatible API. These are not verified licensed market-data/broker services.

No deployment configuration or CI workflow exists in the website repo. The public Worker URL returned HTTP 200 and an app shell, but the deployed source/commit and release workflow remain unknown. At the original audit, the planned AI workspace and local runtime were absent; planning notes have since been moved into this repo under `docs/ai/`.

## Target direction

Use a modular monolith with shared domain contracts and deterministic calculation/simulation modules, provider-neutral gateway interfaces, portable Markdown skills, policy-checked agent capabilities, and thin website/local/CLI/MCP adapters. Begin with calculations and educational intelligence; verify licensed data and cPro capabilities before integration. Keep execution demo-only and require per-action human approval; live remains disabled.

## Roadmap

1. **Discovery:** completed; deployment ownership, runtime target, account sync, data entitlements, and cPro capabilities remain open.
2. **Architecture:** confirm boundaries, data flows, permissions, source provenance, and local/hosted responsibilities.
3. **Core:** deterministic calculators, configuration, policy interfaces, logs, skill validation, and reproducible tests.
4. **Education:** source-attributed knowledge, tutor and calculator workflows.
5. **Market intelligence:** authorized gateway, scanner/research/technical capabilities, then order-flow only if licensed.
6. **Simulation:** replay, transparent assumptions, journal and analytics.
7. **Integrations and hardening:** local runtime, MCP/CLI, verified cPro demo adapter, security, monitoring, deployment controls.

## Supporting documents

The current supporting documents are versioned beside this file; see the [AI plan index](README.md):

- `PROJECT-AUDIT.md`
- `CURRENT-ARCHITECTURE.md`
- `TARGET-ARCHITECTURE.md`
- `FEATURE-GAP-ANALYSIS.md`
- `AGENT-CATALOG.md`
- `SKILLS-CATALOG.md`
- `MARKET-DATA-ARCHITECTURE.md`
- `BROKER-INTEGRATION-PLAN.md`
- `LOCAL-RUNTIME-ARCHITECTURE.md`
- `SECURITY-AND-PERMISSIONS.md`
- `IMPLEMENTATION-ROADMAP.md`
- `DECISION-LOG.md`

At the end of Phase 0, no website source was edited and no tests were run. The later implementation status below supersedes this dated audit snapshot.

## Current implementation status — 2026-12-30

This status supersedes the earlier development notes below. The active implementation and plan are versioned in this website repository on `develop`, with phased detail in `IMPLEMENTATION-ROADMAP.md`.

- **Implemented and pushed:** deterministic calculations; 27 validated portable skills and client-specific sync tooling; source-indexed bilingual knowledge/search; normalized market-data contracts and configurable screen; read-only SEC filing metadata client; policy/tool-registry scaffold; deterministic bar replay engine; site-use integration guide.
- **Verified:** the current local suite passes 50 Node tests, all 27 skills validate, and the 154-record knowledge bundle rebuilds. The foundation commit `f0fea5b` is already on `origin/develop`; this follow-up adds the local tutor page, Codex setup, plan consolidation, and preview server.
- **Not integrated/deployed:** model-backed tutor answers, market provider or broker adapters, production pipeline, hosted accounts or persistence. A local bilingual lesson-search page is now connected to cited curriculum excerpts.
- **Known boundaries:** canonical transcript absent; market feed entitlements and cPro API/demo support unverified; SEC User-Agent must use the real app/contact identity; replay has no supplied authorized dataset and does not model buying power, borrow, notional caps, or intratrade drawdown; permission context must be authenticated by a trusted host.

The static website search page is connected to local lesson excerpts; no model is called. Deployment remains blocked until its owner/workflow is identified.

## Development update — 2026-12-30

Context check found the existing 15-topic strategy guide in `hyperscalp_ar.js` and `hyperscalp_en.js`; no separate transcript/strategy-notes attachment was available. The project already documents risk, sizing, fees, slippage, and simulated trades, while no shared tested calculation module exists. Phase 2 first slice is now scoped in `docs/IMPLEMENTATION-ROADMAP.md`: dependency-free ESM pure functions and Node built-in tests under `ai-core/` on the existing `develop` branch. This does not alter current website screens or connect to live market/broker services.

First implementation result: `ai-core/src/calculations.mjs` now provides side-aware position sizing, risk/reward, spread, exposure, and net P&L with documented slippage/fee assumptions. `node --test` reports 10 passing tests. The website UI and deployment were not changed.

## Next development slice — portable skills (started)

The next implementation is a provider-neutral Markdown skill contract plus a zero-dependency validator and one sourced `hyper-scalping` example skill. Scope: required metadata/sections, nested directory discovery, actionable validation errors, and automated validator tests. Do not populate the remaining catalog from assumptions; only add more skills when their source material is available.

Portable skill slice complete: `skills/hyper-scalping/SKILL.md`, `ai-core/src/skill-validation.mjs`, `ai-core/scripts/validate-skills.mjs`, and validator tests are in the website repo. The validator checks the documented skill structure and provenance-sensitive example skill. All 16 core and validator tests pass; the real skill CLI validation passes. Remaining skill catalog entries await their sources.

## Remaining work status

The user asked to complete the remaining roadmap. Phase 3 (source-indexed educational knowledge and tutor capability) is now active. Existing lessons and quizzes cover much of the educational material. Provider APIs, licensed feeds, cPro demo permissions, deployment ownership, and the standalone video transcript remain unverified dependencies; implement safe provider-neutral modules while recording these blockers.

Educational knowledge slice: generated 154 bilingual lesson records with source references and provenance, plus deterministic keyword search and tutor-context formatting. Six language/provenance/search tests added (current total 22). Model/UI integration remains deferred until the transcript and caller contract are reviewed.
