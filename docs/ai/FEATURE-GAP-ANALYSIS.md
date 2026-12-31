# Feature and Gap Analysis

> **Phase 0 baseline snapshot (2026-12-30):** The gaps below describe the initial audit, not the current implementation state. For current status and completed work, see [IMPLEMENTATION-ROADMAP.md](IMPLEMENTATION-ROADMAP.md).

| Area | Existing evidence | Gap against target |
|---|---|---|
| Learning | 13 units, 77 lessons, quizzes, Arabic/English content, glossary, FAQ, videos | No server-backed user identity, synchronized progress, or authoring/content validation pipeline found |
| Hyper-scalping | 15-topic guide and m13 path; educational rules and examples | Canonical transcript and prior notes were not present among supplied files/repo, so rule provenance cannot yet be audited |
| Practice | Challenges, simulated chart/order flow, risk and performance labs, paper trading desk | Synthetic data only; no replay from authorized historical feed; no test suite found |
| Calculations | Risk, costs, partial exit, P&L simulations in browser code | No shared deterministic calculation package/API contract; accuracy and edge-case tests not checked in |
| Market research | Analyzer, CNBC data, snapshot fallback, optional AI analysis | No verified licensed gateway, SEC ingestion workflow, provider contracts, or catalyst evidence store |
| Scanner | Educational scanner with scenarios/criteria | No verified real-time scanning service or licensed float/RVOL/catalyst feed |
| L2 / tape | Learning content and synthetic DOM/tape in practice desk | No provider feed connection or replay contract |
| Journal/analytics | Simulated session summary and browser-local state | No durable journal, export/sync, screenshot store, or cross-session analytics backend found |
| AI | Optional direct browser calls to compatible chat APIs | No universal orchestrator, agent contracts, tool registry, policy/permission service, provider adapters, or audit trail |
| Skills | Content and code are organized by app concern | No portable provider-neutral `SKILL.md` library or CLI adapters found |
| Broker | cPro/IBKR setup education and synthetic paper desk | No documented cPro API evidence, broker abstraction, demo order proposal flow, or human approval service found |
| Local runtime | Website opens locally in browser | No Windows runtime, CLI/MCP/browser/desktop integration, secure credential storage, or local config found |
| Security | Client-only app; educational disclaimers; optional key held in memory | No backend auth, role/permission model, secure audit log, secrets vault, rate limiting, or demo/live separation service |
| Operations | Public Worker endpoint responds; git remote/tag exist | No reproducible build/deploy pipeline, monitoring, app tests, or deployed commit trace found |

Prioritize a modular shared core and reproducible local checks before connecting market or broker services. Keep all provider assumptions marked unverified until documented by official provider capabilities and user entitlements.
