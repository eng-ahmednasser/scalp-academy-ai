# Broker Integration Plan

## Evidence and status (2026-12-30)

The website teaches cPro and IBKR setup and its trading desk is synthetic. No broker adapter is connected.

- cPro's official pages describe demo access and data tiers (delayed, Level 1, Level 2) but the official public material reviewed did not expose developer/API documentation. This is not proof that no private interface exists. Obtain written API/automation docs and account permissions from cPro/Mondeum before implementation. [cPro product](https://capitall.pro/) · [official data plans](https://capitall.pro/data-plan/)
- IBKR's official TWS API documents market-depth and tick-by-tick data corresponding to market depth and Time & Sales views. Subscription/data-line limits apply; user account entitlements and the terms for any display/non-display use still need confirmation. [Market depth](https://interactivebrokers.github.io/tws-api/market_depth.html) · [tick-by-tick](https://interactivebrokers.github.io/tws-api/tick_data.html)
- SEC public submissions metadata is available through documented APIs and is not a broker connection. Its CORS/rate-limit requirements are recorded in [Market Data Architecture](MARKET-DATA-ARCHITECTURE.md).

## Stages

1. Request official cPro demo API documentation, supported authentication, order/market-data endpoints, environments, and terms.
2. Define provider-neutral `BrokerAdapter` contracts: account mode, read-only positions/balances, preview/validation, submit/cancel/status, and auditable approval receipt.
3. Implement read-only demo state only if officially supported and separately authorized.
4. Add demo order proposals and deterministic validation. Every demo submission requires explicit human approval per action; no automatic actions.
5. Keep real-account credentials isolated and live order execution disabled in code and policy.
6. Test against a sandbox/demo account only after written capability evidence and user-specific entitlement confirmation.

No broker integration or order action is implemented. The current SEC metadata client is read-only and has no access to broker accounts.
