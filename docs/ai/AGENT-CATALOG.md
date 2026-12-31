# Agent Catalog (Proposed)

Agents are bounded workflows over shared tools, not separate services by default. Every output includes source/evidence, timestamp, assumptions, and limitations. All arithmetic delegates to deterministic code.

| Capability | Responsibilities | Inputs / outputs | Tools and permission |
|---|---|---|---|
| Tutor and strategy knowledge | Explain lessons; distinguish canonical source rules, general knowledge, system improvements, and hypotheses | Question + learner context → cited educational explanation/quiz | Versioned knowledge; Level 0 |
| Market research and scanner | Filter candidates; summarize catalyst and filing evidence | Normalized quote/reference data → ranked candidates with missing fields | Market gateway and SEC/news adapters when authorized; Levels 1–2 |
| Technical and order-flow analysis | Describe multi-timeframe structure, L2 and tape summaries | Bars/book/trade summaries → evidence-based observations | Deterministic indicators + normalized data; Levels 1–2 |
| Entry/exit review | Check break/retest/hold confirmations, invalidation and scale-out considerations | Setup + market summaries → checklist and uncertainty | Strategy rules; Level 2 |
| Risk and calculator | Size, exposure, risk limits and P&L | User parameters → deterministic result and validation | Calculation engine; Level 0/2 |
| Journal, review and psychology | Record/review decisions and identify rule adherence patterns | User-entered trade/review → structured journal and coaching | Journal store; user authorization for writes |
| Halt analysis | Summarize halt/reopen event context and risks | Halt events + price series → event timeline and checklist | Market gateway; Level 2 |
| Execution proposal | Validate a demo order proposal; request approval | Order draft + account constraints → proposal only | Broker demo adapter; Level 5; Level 6 requires explicit per-action approval |

The 15 roles in the handover are initially grouped into these eight capabilities to reduce orchestration overhead. No capability may place live orders. Logging, validation, timeouts, retries, and refusal/error contracts belong in shared agent runtime.
