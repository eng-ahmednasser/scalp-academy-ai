# Decision Log and Open Questions

## Decisions from Phase 0

- Preserve the existing website as a static, browser-first product; no rebuild is justified by inspection.
- Work against clean `develop`; preserve the annotated `v0.1.0-baseline` tag and never force-push.
- Treat the current repository as source for the website only; its deployment pipeline is not present.
- Prefer a modular monolith and shared contracts over premature microservices.
- Keep broker execution out of scope; no live trading and no unverified cPro API assumption.
- Treat current public market endpoints as unverified for licensing, latency, and production use.

## Historical questions from initial discovery

These questions describe the original audit. Current resolutions and remaining dependencies are recorded below.

1. The supplied canonical Arabic transcript and previous strategy notes were not in the repository or attachment provided. Where are those source files?
2. Should the AI planning workspace be created at `C:\Users\Dell\Desktop\Projects\Scalp-Academy-AI` (currently absent), with its own Git repository, or should planning documents live in the existing website repository?
3. What is the actual Cloudflare deployment source/workflow, and should we inspect a Cloudflare account or only public assets? No account credentials or configuration were inspected.
4. Is the first implementation target the existing website, a local Windows runtime, or a shared calculation library? Which language/toolchain do you prefer, if any?
5. Do you need learner account sign-in and progress synchronization, or should learning remain local-only?
6. What market data subscriptions and cPro demo/API documentation or permissions are available? Confirm before any data/broker integration work.
7. Should the strategy rules be treated as user-authored educational source only, or do you have validation criteria for simulation research? No profitability assumptions are made.

## Current decisions and remaining dependencies

- **Plan location:** Resolved. `docs/ai/` in this website repository is canonical. `C:\Users\Dell\Desktop\Projects\Scalp-Academy-AI` is a convenience mirror, not a second Git repository or source of truth.
- **First implementation target:** Resolved. The existing static website and its local `ai-core/` modules are the target. Node ESM and built-in tests are in use.
- **Tutor:** Local bilingual lesson search is integrated into the site. Model-generated answers are not enabled because no model provider, server endpoint, or credentials have been supplied; credentials must not be put in browser code.
- **Validation:** Current code checks are recorded in `IMPLEMENTATION-ROADMAP.md`; the old “no code tests were run” statement below is part of the dated Phase 0 snapshot, not current status.
- **Production branch:** `develop` is the implementation branch. `main` still points at `v0.1.0-baseline`; the repo contains no deployment workflow, so promotion could affect an unidentified production release path. Do not merge or push `main` until the deployment owner confirms the source branch and release process.

Still blocked on owner-supplied inputs:

- Canonical standalone hyper-scalping transcript/notes, if they are intended as separate source material.
- Market-data provider, subscription entitlements, and terms for the intended display/non-display use.
- cPro API documentation and explicit demo permissions; no broker integration is implemented.
- Production deployment owner/workflow and whether hosted learner accounts/progress sync are required.
- Strategy simulation validation criteria and an authorized historical dataset.

## Historical pending verification at the Phase 0 audit

- Cloudflare Worker source, deployed commit, and release mechanism.
- Browser behavior and accessibility across mobile/desktop beyond README claims.
- Calculation correctness and edge cases; no code tests were run at the time of this audit.
- Provider terms/entitlements and actual cPro/IBKR integration capabilities.
- Dependencies implied by any future runtime or LLM-client skill format.

## Decisions added before first implementation (2026-12-30)

- The current `hyperscalp_ar.js` and `hyperscalp_en.js` are the existing 15-topic educational guide; no separate transcript/notes artifact was present in the inspected project or attachments.
- First code slice will live at `ai-core/` inside the existing website repository on `develop`, preserving the baseline tag and avoiding a parallel untracked implementation.
- Use dependency-free JavaScript ESM and Node's built-in test runner for deterministic arithmetic; no new runtime packages.
- First slice includes sizing, risk/reward, spread, exposure, and net P&L with explicitly defined fee/slippage assumptions. It does not fetch market data, recommend trades, or submit orders.

## First implementation result (2026-12-30)

Implemented the pure calculator module and 10 Node built-in tests under the existing website repository's `ai-core/` folder. All tests pass. Returned values are unrounded; tests compare decimal arithmetic with a tolerance. No UI, provider, broker, build, or deployment behavior was changed.

## Portable skill contract result (2026-12-30)

Added the canonical `skills/<kebab-name>/SKILL.md` format, a zero-dependency validator, and the first hyper-scalping skill. The validator handles frontmatter/section errors, duplicate names, nested discovery, hidden/dependency-folder exclusion, fenced code blocks, and inaccessible paths with actionable errors. Validation covers provenance gaps and educational-only framing. Remaining catalog entries are deferred until their source content is available.

## Work status (2026-12-30)

User asked to complete remaining roadmap tasks. Phase 3 is now the next development slice. Existing lesson packs supply content for a source-indexed educational knowledge layer; the separate canonical hyper-scalping transcript is still missing. Provider integrations, account persistence, and deployment ownership remain gated by verified documentation/entitlements and explicit user context.

## Educational knowledge result (2026-12-30)

Generated an indexed set of 77 Arabic and 77 English lesson records directly from the existing lesson packs. Keyword retrieval returns matching excerpts with lesson/source references. Tutor context is prepared for a future model adapter and does not call an LLM; the standalone video transcript remains absent. Existing quizzes/progression remain the website's responsibility.

## Repository and tutor update (2026-12-30)

- Keep `docs/ai/` in the website repository as the canonical, versioned home for the planning documents. The adjacent `Scalp-Academy-AI` folder is not a Git repository and is no longer needed for development or to run the site; it can remain as a local backup. Keep the separately required `Scalp-Academy-AI-PLAN.md` path as a mirror of the canonical `docs/ai/MASTER-PLAN.md`.
- Add Codex skill setup and local preview instructions to the root `README.md`. The authoritative skills remain in `skills/`; `.agents/skills/` is generated when Codex-specific discovery is wanted.
- Connect the bilingual lesson search to the static site. This is a local search UI over cited excerpts, not a model-backed conversational agent.
- Keep `main` and the `v0.1.0-baseline` tag unchanged until the Worker deployment source and production branch are confirmed. Current verified work is pushed to `develop`; promote through a reviewed PR after deployment ownership is known.
- Approval IDs are consumed before invoking a handler. If a demo action errors or times out, require a new approval before retrying; the external outcome could be ambiguous.
