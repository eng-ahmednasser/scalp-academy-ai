# Prioritized Implementation Roadmap

**Updated:** 2026-12-31
**Repository:** `Scalp-Academy`, branch `develop`
**Status:** Local foundations and bilingual tutor search are implemented. The current suite passes 51 tests and all 27 skills validate. Provider credentials and deployment context remain blocked on owner-supplied information.

## Phase 0 — Discovery: complete

Inspected the existing bilingual static app, its Git baseline and public response. It has no declared build/deployment pipeline in the repo. The handover's canonical video transcript and separate strategy notes are not present. Findings and evidence are recorded in the project audit and decision log.

## Phase 1 — Architecture: planning complete

The design uses provider-independent domain modules and thin adapters, retains the existing website, and treats all initial trading flows as educational/read-only or simulation. No live order route is permitted. Data rights, account entitlements, deployment ownership, and learner account sync remain unresolved.

## Phase 2 — Core intelligence: implemented

- Pure calculators cover position size, risk/reward, spread, exposure, and net P&L with documented costs.
- The skill validator checks structure, metadata, uniqueness, fenced headings, and source paths.
- Twenty-seven portable skills cover the sourced curriculum and common workflows. They are educational and cite the source lesson IDs.
- A provider sync CLI can copy the common skill files into Codex, OpenCode, Claude, and Cursor folders. It validates sources, rejects out-of-repository destinations and symlinks, and refuses conflicting overwrites. It does not configure any external client.
- A local policy/tool-registry scaffold gates declared actions and consumes approval IDs once per process. It is not an authentication boundary; a trusted host must authenticate identity and construct permission/approval context. Live execution is hard blocked.
- A dependency-free local static server is available as `node ai-core/scripts/serve-site.mjs` for Windows machines without Python; opening `index.html` directly still works.

## Phase 3 — Educational intelligence: local search experience implemented

The builder creates 154 Arabic/English lesson records with source IDs and provenance. Deterministic search and tutor-context preparation are available in Node and through a browser adapter. The bilingual Lesson Tutor view is wired into the site and opens source lessons. No model is called and no query is sent remotely.

## Phase 4 — Market intelligence: read-only foundations implemented; provider adapters blocked

The repo has normalized quote/trade/bar/book/halt/reference contracts, a configurable candidate screen, and a read-only SEC submissions/ticker-directory client for potential offering filing metadata. These are scaffolds: caller-supplied verification flags are not independently validated; market timestamps are not freshness-authorized; SEC form metadata does not establish that shares were issued. Real feed use requires reviewed provider rights and account entitlements. Public SEC use requires the application's real identifying User-Agent/contact and compliance with SEC fair-access requirements.

## Phase 5 — Simulation: replay engine implemented; data and risk model incomplete

An event-driven bar replay uses next-bar-open fills, explicit spread/slippage/fees, stop-first same-bar conflict handling, gap-invalidated entry reporting, and summary metrics. No authorized historical dataset is included. Only optional max-share limits are enforced: buying power, account equity, borrow, notional exposure, partial fills, and intratrade drawdown are not modeled. It is a replay utility, not a validated strategy or broker simulator.

## Phase 6 — Integrations: blocked on access and contracts

The cPro research did not surface a public developer API; private API availability and demo entitlement remain unknown. No broker adapter, MCP server, local runtime, auth/account system, or live connection was implemented. Verify official docs and demo rights before a client-specific integration. Demo actions remain disabled by default and live execution remains forbidden.

## Phase 7 — Production hardening and deployment: blocked

The deployment source, owner, workflow, and release process were not found in the repository. No production files were changed or deployed. Security review, monitoring, CI, and reproducible deployment must follow after the owner provides that context.

## Review closure

- The site tutor now searches both languages regardless of the interface language and displays cited source excerpts. It remains local retrieval; it does not generate model answers.
- SEC research has a ticker-to-company-to-potential-filing helper. Results identify registration/offering forms for review and do not establish that securities were issued.
- Approval IDs are consumed before a handler runs. A failed or timed-out demo action requires a new approval because its external outcome may be ambiguous.
- The current master plan and decision log no longer describe completed tutor integration or checks as pending. The initial audit and feature-gap analysis remain dated snapshots.
- Skill sync validates copying and file conflicts; it does not prove that every external client discovers the copied skills. That depends on client/version and should be checked when adopting a specific client.
- `develop` is pushed. `main` remains at the baseline because the repository does not identify whether `main` drives the public Worker. Merging or pushing it without that release context could change production.

## Remaining work, in dependency order

1. Supply the canonical transcript and source notes if the skills/knowledge should include transcript-derived material.
2. Choose authorized market data and provide entitlement/terms evidence; then implement and test the relevant provider adapter.
3. Confirm cPro API/demo support and account authorization before any broker integration.
4. Supply deployment ownership/workflow and learner account-sync requirements before production or hosted persistence work.

## Supporting documents

See this folder for the audit, current and target architecture, feature gaps, agent/skill catalogs, market-data and broker plans, local runtime design, security model, and decision log. The website integration walkthrough is in [SITE-INTEGRATION-GUIDE.md](../../ai-core/docs/SITE-INTEGRATION-GUIDE.md).
