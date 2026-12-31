# Market Data Architecture

## Current state

The website analyzer makes browser requests to CNBC quote/chart endpoints and Yahoo Finance search through the AllOrigins proxy; offline snapshots are included. These are existing code paths, not verified licensed production feeds. The paper desk uses synthetic events. No live Level 2/Time & Sales provider adapter exists.

## Provider research (2026-12-30)

- **SEC:** Official submissions and XBRL APIs expose company filing metadata/data; public data APIs do not require keys, but `data.sec.gov` does not support CORS. SEC fair-access guidance currently limits automated requests to 10 requests/second total across machines. The implementation is server/local-side only, requires a declared User-Agent, and serializes requests at 120 ms per process. It returns filing metadata/links, not an opinion on dilution. See [SEC EDGAR APIs](https://www.sec.gov/search-filings/edgar-application-programming-interfaces), [SEC developer resources](https://www.sec.gov/about/developer-resources), and [accessing EDGAR data](https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data).
- **IBKR:** Official TWS API docs describe market-depth and tick-by-tick requests corresponding to TWS Time & Sales. Request limits and data-line/market-data entitlements apply; this is a plausible future adapter only after the user's account subscriptions and permitted usage are confirmed. See [market depth](https://interactivebrokers.github.io/tws-api/market_depth.html), [tick-by-tick](https://interactivebrokers.github.io/tws-api/tick_data.html), and [market data lines/sharing](https://interactivebrokers.github.io/tws-api/market_data).
- **cPro:** Its official product/data-plan pages advertise delayed, Level 1, and Level 2 demo offerings and platform features. The official public pages reviewed did not surface developer/API documentation. That does not rule out a private or broker-specific interface; ask cPro/Mondeum support for written API documentation and permissions before integration. See [cPro product](https://capitall.pro/) and [cPro data plans](https://capitall.pro/data-plan/).

## Normalized event contracts

`ai-core/src/market-data.mjs` normalizes quotes, trades, OHLCV bars, book snapshots, halt events, and instrument reference values. Every event retains source time, receive time, provider/source, and data mode (`real-time`, `delayed`, `snapshot`, `simulated`, or `unknown`). Trade aggressor defaults to unknown. Book rows are sorted and remain observations, not intent claims. Provider manifests must declare supported data, modes, terms review, display/non-display use, and redistribution.

The scanner applies configurable educational rules to supplied candidates and returns `watchlist-candidate`, `needs-review`, or `not-qualified`. A passing result means only “review this candidate”; it is not an entry signal. Float is a preference/caution field. Filing review state remains separate.

These modules are contract scaffolds, not a feed authorization or validation layer. Manifest terms/permission fields and scanner flags such as verified catalyst/filing review are caller assertions; they are not checked against provider contracts, timestamps, freshness, or source evidence. Do not present candidate output as a verified live screen without adding those checks. SEC User-Agent values must identify the real application and a real contact email; fake values in tests are examples only. Replay explicitly reports its lack of buying-power, borrow, notional-exposure, and intratrade risk modeling.

## Gateway boundary

```mermaid
flowchart LR
  Provider --> Adapter[Provider adapter]
  Adapter --> Normalize[Normalize and validate timestamps/quality]
  Normalize --> Events[In-process normalized events]
  Events --> Calc[Deterministic calculations and screens]
  Calc --> UI[Read-only site/local views]
  Calc --> Summary[Meaningful-event summaries]
  Summary --> AI[Optional tutor/analysis context]
```

Begin with an in-process interface. Do not select a vendor or present quotes as real-time until the provider's API, market-data licensing, non-display rules, redistribution rights, account entitlements, and user permissions are verified. No raw tick stream goes directly to an LLM.

## Next adapter work

SEC metadata retrieval can be used as an optional local/server-side filing lookup after the user supplies a real contact string for SEC User-Agent identification. Streaming quote/book/tape adapters remain blocked on user entitlements and provider authorization. Cache and persistence must honor each provider's terms.
