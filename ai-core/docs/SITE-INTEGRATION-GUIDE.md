# Using the tutor knowledge from the website

## What exists now

The knowledge package indexes the site's lesson content and returns relevant bilingual excerpts with source IDs. Its Node entry point (`ai-core/src/knowledge.mjs`) uses `node:fs`, so do not import it directly into the browser. The browser adapter is a separate classic script with no Node dependencies.

## Build the local browser assets

From the website repository, run:

```powershell
node ai-core/scripts/build-knowledge.mjs
```

This regenerates two files from the website's Arabic/English lesson packs:

- `ai-core/knowledge/learning-content.json` for Node/local tooling.
- `ai-core/knowledge/learning-content.js` for browser use without `fetch` (including the current `file://` workflow).

The second file contains educational lesson material, not secrets or live market data. Rebuild it after lesson content changes.

## Load it from the site

In `index.html`, add the scripts near the end of `<body>` in this order:

```html
<script src="ai-core/knowledge/learning-content.js"></script>
<script src="ai-core/src/knowledge-browser.js"></script>
```

They are not loaded by the current site yet; this is an additive integration step. The app can then search in the browser console or from a new view:

```js
ScalpAcademyTutor.search("position sizing stop risk", {
  language: document.documentElement.lang === "ar" ? "ar" : "en",
  limit: 4
});
```

To prepare evidence for a later AI tutor adapter:

```js
ScalpAcademyTutor.prepareContext({
  question: "How does a break and retest work?",
  language: "en",
  limit: 4
});
```

This returns a structured context with lesson excerpts, source references, provenance, and safety instructions. It does **not** call an LLM or send data anywhere. A UI should render titles/excerpts with `textContent` (not `innerHTML`) and show each `sourceReference` as a citation label. Values such as `data.js#m2l2` are source IDs, not website routes; make them clickable only after mapping the lesson ID to the site's existing lesson navigation.

## Suggested UI wiring

Add a dedicated tutor view and navigation entry using the existing `VIEWS`/rendering pattern. On submit, call `prepareContext`, show the top matches and a “no source match” state, and link each match to its lesson ID. Keep the existing lesson/quiz progress model. If a later optional model adapter is added, send only the learner's question and selected lesson excerpts after clear user action; keep provider credentials out of localStorage and do not send broker/account data.

## Verify after integration

```powershell
node ai-core/scripts/build-knowledge.mjs
node ai-core/scripts/validate-skills.mjs
node --test
```

Then open `index.html` directly or the hosted site and confirm `ScalpAcademyTutor` exists in the browser console. The public deployment pipeline has not been verified, so rebuilding these assets does not by itself publish them.
