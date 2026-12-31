# Current Architecture

## System context

```mermaid
flowchart LR
  User --> Browser[Browser: index.html]
  Browser --> Static[Local static assets]
  Browser --> Storage[localStorage: language and learning/practice state]
  Browser -. optional quote/chart requests .-> CNBC[CNBC public endpoints]
  Browser -. optional symbol search via proxy .-> Yahoo[Yahoo Finance / AllOrigins]
  Browser -. user-triggered AI, key in page memory .-> LLM[OpenAI-compatible provider]
  Browser --> Links[External video, education and broker reference links]
```

## Components

`index.html` defines the shell and load order. `core.js` owns app state, language packs, rendering/navigation, local persistence, mock charts, and session clock. Content is split among Arabic and English JavaScript packs. `views_study.js`, `views_topics.js`, `views_lab.js`, `views_exam.js`, `terminal.js`, `tools.js`, and `analyzer.js` implement screens and interaction. CSS is in `styles.css` and `assets/fonts.css`; fonts and thumbnails are local.

The app is a client-side monolith with no API server or database. Data packs are loaded as global scripts. A browser hash selects views; progress is stored in browser `localStorage`. Analyzer network calls are direct from the client. The trading desk generates synthetic market events locally and simulates orders; it is not connected to a broker.

## Trust and data boundaries

- Local browser state is user-controlled and can be cleared or edited.
- CNBC/Yahoo/proxy responses are external, may be unavailable or delayed, and are not documented as licensed for redistribution or automated decision-making.
- AI is optional and user-initiated; requests go to a selected provider. User keys are described as in-memory only.
- The public Worker serves the app shell, but repository does not show how it is built or published.

## Evidence limits

This diagram describes code and README evidence, not a live runtime trace or Cloudflare configuration. No credentials, market entitlements, broker API, or server behavior were inspected.
