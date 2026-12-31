# AI Core: deterministic calculations

Dependency-free JavaScript ESM functions for trading arithmetic. Functions validate their inputs and return raw numeric results without display rounding. Position share count is floored to whole shares.

Run checks from this folder with:

```powershell
node --test
```

## Contracts

- `calculatePositionSize`: `riskAmount`, `entryPrice`, `stopPrice`; optional `side` (`long` default or `short`), `maxShares`, and `maxExposure`. Stop must be on the loss side of entry. Exposure is `shares × entryPrice`.
- `calculateRiskReward`: entry, stop, target, optional side. Returns risk/reward distances and ratio; target must be in the profitable direction.
- `calculateSpread`: bid and ask; returns dollar spread and percentage of midpoint.
- `calculateExposure`: whole or fractional shares and price; returns notional exposure.
- `calculatePnl`: side, entry, exit, whole shares, optional `slippagePerSharePerSide` and total round-trip `fees`. Slippage is charged once per share on entry and once on exit.

These are arithmetic helpers, not recommendations. They do not model market impact, partial fills, borrow costs, taxes, financing, or broker-specific fee schedules. Inputs must use consistent currency/share units.

## Portable skills

Skills live in `skills/<kebab-name>/SKILL.md`. Keep frontmatter to single-line `name` and `description` values (plain scalars, YAML single-quoted strings, or JSON-style double-quoted strings). Use the canonical layout `skills/<kebab-name>/SKILL.md`; each skill folder name must match its `name`. Include these headings exactly once, with content under each: `Purpose`, `When to use`, `Inputs`, `Outputs`, `Workflow`, `Rules`, `Examples`, `References`, and `Validation tests`. This subset is intentionally easy to adapt to multiple LLM clients; client-specific wrappers should reference the same skill rather than fork its rules.

Validate the repository skills with:

```powershell
node ai-core/scripts/validate-skills.mjs
```

Pass a different skills directory as the first argument when needed. The command prints every issue and exits nonzero if it finds invalid skills.

