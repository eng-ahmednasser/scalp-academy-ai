# Strategy source notes

These are a compact, reviewable record of strategy-specific defaults from the user-provided `SCALP-ACADEMY — FULL PROJECT HANDOVER & IMPLEMENTATION MASTER PLAN`, sections 4, 8, and 12 (attachment `Pasted text.txt`, supplied 2026-12-30). They are educational source constraints, not independently validated trading rules. Related lesson material is also cited directly by file and lesson ID in each skill. The separate canonical video transcript was not supplied.

## Section 4 — Initial hyper-scalping defaults

- Stock screen: price $2–$15; float 1–3 million preferred; daily volume at least 1 million; relative volume around 5×; spread at most $0.05 (1–3 cents preferred); check catalyst and S-1/S-3/424B filings.
- Time: 8:00–10:30 ET preferred; skip the first 2–3 minutes after the open; beginners avoid premarket before 7:00 ET.
- Setup context: break, retest, and hold; read chart, order book, tape, and volume as separate evidence. These conditions do not establish an edge or assure an outcome.
- Risk discipline includes no margin, no overnight holds, no averaging down, and pausing at the stated daily loss/trade limits. The handover requires demo practice before live trading, but does not state a universal no-shorting rule.
- Treat every threshold as a configurable handover preference. A filing form indicates a filing, not proof shares were issued or sold.

## Section 8 — Calculation expectations

The requested calculation layer includes position size from user-defined risk/entry/stop, risk-reward, exposure, spread, gross/net P&L, and explicit fees/slippage. Calculations must show assumptions and are not trade recommendations. The implemented pure functions document their supported inputs and omissions in `ai-core/README.md`.

## Section 12 — Broker integration constraints

The handover calls for demo-only broker integration with explicit user approval and forbids live order execution. cPro API and demo entitlement must be verified before an adapter is built. Current policy code is a local scaffold; a trusted host must authenticate identity and construct permission/approval context.

## Provenance

This file preserves the relevant handover constraints so skill references remain readable within a checkout. It is not a transcript, a market-data source, or evidence that these strategy defaults are effective.
