# Project Audit

**Audit date:** 2026-12-30
**Scope:** Repository source and Git metadata; public deployment response. No production changes were made.

> This file is a Phase 0 baseline snapshot. The AI core and its tests were added afterward. For current implementation and test status, see [IMPLEMENTATION-ROADMAP.md](IMPLEMENTATION-ROADMAP.md).

## Repository structure

The existing project is a root-level static web app: `index.html`, `styles.css`, and plain JavaScript files for data packs, core state/navigation, views, practice labs, trading desk, toolkit, and stock analysis. `assets/` contains locally hosted fonts and video thumbnails. There is no `src/`, build output, package manifest, lockfile, test directory, CI workflow, or deployment configuration in the repository. `.gitignore` excludes environment files, node modules, build outputs, coverage, and logs.

## Stack and operation

HTML, CSS, and vanilla browser JavaScript; no runtime/build dependencies declared. `index.html` loads classic scripts in explicit dependency order. The README says the site can be opened as `file://`; network access is optional for live market lookup and optional user-key AI calls. Learning progress and language preference use browser `localStorage`.

## Features found

See [FEATURE-GAP-ANALYSIS.md](FEATURE-GAP-ANALYSIS.md) for the inventory and gaps. README describes 13 learning units, 77 lessons and 13 quizzes, 16 videos, 26 practice challenges, scanner and chart/order-flow exercises, risk calculator, performance lab, paper trade simulator, setup checklist, trading desk with simulated quotes/DOM/tape and bracket ticket, hyper-scalping guide, toolkit, and stock analyzer with live CNBC requests, offline snapshots and optional AI providers. Arabic/English UI and RTL/LTR are supported. These are repository-described capabilities; no independent end-to-end feature run was performed.

## Deployment

No deployment config or workflow exists in the website repository. The public Cloudflare Workers URL returned HTTP 200 on 2026-12-30 and served an HTML entry point matching the repository's static app shell. This confirms reachability only; it does not identify the deployment pipeline, deployed commit, Worker source, account ownership, cache behavior for every asset, or release process. The plan's Worker URL is external deployment evidence, not proof that this repository deploys it.

## Git and baseline

- Repository: `C:\Users\Dell\Desktop\Projects\Scalp-Academy`
- Branch: `develop`, clean at inspection; tracks `origin/develop`.
- HEAD: `2313c2663046ea9778141dba32fdc870d79d8752`, `chore: initial Scalp Academy baseline`.
- `v0.1.0-baseline` is an annotated tag whose peeled commit is HEAD; it is not overwritten.
- `main` and `develop` point at the same commit; `origin/main` and `origin/develop` were present locally.
- `origin` fetch/push URL is `git@github.com:eng-ahmednasser/scalp-academy-ai.git`.

## Dependencies and integrations

There are no declared package dependencies. Browser integrations found in code/docs include CNBC quote and chart endpoints, Yahoo Finance search through the public AllOrigins CORS proxy, optional OpenAI/OpenRouter/Groq-compatible chat completion endpoints using a user-entered key held in page memory, YouTube links/thumbnails, and external education/provider references including IBKR and cPro. Market quotes, broker integration, or licensed Level 2/T&S feeds are not evidenced as connected. Trading desk data is generated locally for simulation. Details and constraints are in [MARKET-DATA-ARCHITECTURE.md](MARKET-DATA-ARCHITECTURE.md) and [BROKER-INTEGRATION-PLAN.md](BROKER-INTEGRATION-PLAN.md).

## Strengths

- Rich bilingual educational content and interactive learning path already exist.
- Static, dependency-light app runs locally and can work offline for most educational features.
- Local simulated trading and saved practice progress give a sound base for learning workflows.
- Existing disclaimers distinguish education from financial advice; optional AI key is not persisted according to README.
- Git baseline and `develop` branch are clean and explicitly tagged.

## Weaknesses / constraints

- No app-level automated test suite, dependency manifest, build, CI, or deployment workflow was found. README mentions historical manual/headless checks, which are not reproducible from checked-in tooling.
- `localStorage` is per browser/device, has no account sync, and is not a suitable store for sensitive credentials or authoritative trading records.
- One global browser app and script namespace couple UI, state, calculations, and content; no stable service contracts exist.
- Public data endpoints/CORS proxy are not a durable market-data contract; feed timing, rights, entitlements, and reliability are unverified.
- No backend authentication/authorization, server-side audit trail, secrets vault, policy engine, or live/demo environment boundary exists in the current repository.
- The deployment source and release path are unknown.

## Unknowns

See [DECISION-LOG.md](DECISION-LOG.md) for questions that need confirmation. Most important: transcript/notes source files, exact ownership and deployment workflow, local runtime expectations, account/data entitlements, and whether user progression needs cross-device sync.

## Development since audit

At the time of this first implementation note, the first isolated core module had just been added under `ai-core/`: dependency-free ESM calculations plus Node `node:test` coverage, with 10 tests passing. It was not yet imported by website screens at that point. This is a dated milestone; see the current roadmap for the later integration and test status.
