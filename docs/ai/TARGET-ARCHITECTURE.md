# Target Architecture (Proposal)

Start as a modular monolith so the existing static site remains intact while a shared intelligence core is introduced. Both browser UI and local Windows runtime should call the same versioned contracts and deterministic engines. Extract services only when real scale or isolation needs justify it.

```mermaid
flowchart TB
  Web[Existing website / future UI] --> API[Local or hosted API boundary]
  Win[Windows runtime / CLI / MCP adapters] --> API
  API --> Orch[Universal orchestrator]
  Orch --> Policy[Policy and permission engine]
  Orch --> Skills[Portable skill loader]
  Orch --> Agents[Specialist capabilities]
  Agents --> Calc[Deterministic calculation engine]
  Agents --> Sim[Replay and simulation engine]
  Agents --> Gateway[Market data gateway]
  Gateway --> Providers[Authorized provider adapters]
  Orch --> Knowledge[Versioned strategy knowledge]
  API --> Store[(SQLite initially; interface permits later DB)]
  API --> Audit[Structured audit and observability]
  Policy --> Human[Explicit approval for demo actions]
  Human --> Broker[Demo broker adapter, only when verified]
```

## Initial module boundaries

1. `knowledge`: source excerpts, provenance labels, versioned educational rules.
2. `calculations`: pure functions for risk, sizing, P&L, spread, slippage and sessions.
3. `simulation`: deterministic event replay, fills and configurable cost assumptions.
4. `market_data`: normalized event contracts plus provider adapter interface; no provider assumed.
5. `skills`: provider-neutral Markdown and schema validation.
6. `agents`: initially combine adjacent analytical roles into small capabilities: tutor/knowledge, market research/scanner, technical/order-flow interpretation, risk/calculator, journal/review, halt analysis, execution proposal. Split only if separate permissions or lifecycle are required.
7. `orchestrator`: intent, task graph, context, tool routing, result aggregation and policy checks; models never perform arithmetic.
8. `adapters`: website API, Windows CLI/MCP, and LLM provider adapters.
9. `security`: identity, least privilege, secret references, audit events, demo/live separation.

## Design constraints

- Core domain must not depend on UI, LLM provider, or broker provider.
- Treat every numeric threshold as configurable and every strategy rule as educational unless validated separately.
- Process ticks deterministically; invoke models on summarized meaningful events, not every tick.
- No live execution. Demo order execution remains disabled until provider support and controls are verified; proposals require human approval.
- Use SQLite for the first local runtime only if durable local records become necessary; do not introduce DB/backend before a concrete feature needs them.
