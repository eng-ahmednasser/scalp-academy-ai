# Local Runtime Architecture

## Recommendation

Keep the current website independent. When needed, create a Windows 11 local modular runtime with a small API/CLI process and SQLite for local durable state. Choose implementation language after confirming desired ecosystem and packaging; Python/FastAPI is a reasonable candidate, not an adopted decision. Expose MCP/LLM-client adapters as thin interfaces over the same contracts.

```mermaid
flowchart LR
  CLI[CLI / MCP client] --> Runtime[Local runtime]
  Browser[Browser UI] --> Runtime
  Runtime --> Core[Shared domain modules]
  Runtime --> Vault[Windows credential storage]
  Runtime --> DB[(SQLite, optional)]
  Runtime --> Logs[Local structured audit logs]
  Runtime --> BrowserUI[Browser integration: future, approval gated]
```

Start only after a concrete cross-session or integration requirement is agreed. Store secrets in Windows Credential Manager or another OS-backed vault; never in config files, browser localStorage, logs, or repository. Browser/desktop interaction must be read-only by default and approval-gated for interaction. No autonomous order execution.
