# Security and Permissions

## Current state

The existing app runs in the browser, stores learning state in `localStorage`, and makes optional requests directly to market/data and user-selected AI endpoints. README says an AI key remains in page memory. There is no backend identity, authorization, server audit log, or credential vault in this repository. Do not treat browser state as secure storage.

## Proposed levels

| Level | Allowed operation | Boundary |
|---|---|---|
| 0 | Educational information | No market or account access |
| 1 | Read market data | Authorized, entitled feed only |
| 2 | Analyze market data | Read-only deterministic/AI analysis |
| 3 | Read browser/application state | Explicit scope and local disclosure |
| 4 | Interact with browser/desktop | Per-operation approval |
| 5 | Prepare demo order proposals | Validation only; no submission |
| 6 | Execute demo orders | Explicit approval for each action; disabled until verified |

Live order execution remains disabled. Enforce least privilege, input validation, rate limits, secure transport, credential isolation, secret redaction, structured audit events, separate demo/live configuration, and policy checks at tool boundary (not only in prompts). Record user, action, scope, provider, approval, outcome, and timestamps. Do not store broker credentials in logs or project files.

## Open implementation decisions

Identity model, local-vs-hosted trust boundary, Windows secret store, retention, encryption/key management, and audit export require a concrete runtime and user requirements.

## Current local policy scaffold

`ai-core/src/policy.mjs` provides declared action levels and a tool registry. Approval IDs are consumed once per process before the handler runs; live execution is denied. A failed or timed-out handler still consumes its approval, so the host must inspect the outcome and obtain a fresh human approval before retrying. This fail-closed behavior avoids replaying an action whose external result may be ambiguous. This is only an in-process policy helper. A caller that can invoke it can fabricate permission and approval objects, so the trusted host must authenticate the user, issue approvals, and supply context. One-time consumption is not durable across process restarts and does not replace an authenticated audit system. Demo execution remains disabled by default.
