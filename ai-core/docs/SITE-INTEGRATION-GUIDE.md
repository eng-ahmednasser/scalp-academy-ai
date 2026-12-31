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

## Scripts loaded by the current site

The repository's `index.html` already loads the scripts near the end of `<body>` in this order:

```html
<script src="ai-core/knowledge/learning-content.js"></script>
<script src="ai-core/src/knowledge-browser.js"></script>
```

The current site loads these scripts from `index.html` and exposes the **Lesson Tutor / مساعد الدروس** view in the navigation. You can also search in the browser console:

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

## What the site integration does

The local Lesson Tutor view searches the curriculum as the learner types, shows source-cited excerpts and matched terms, and opens the corresponding lesson. It has an explicit no-match state. It uses the existing lesson/quiz progress model and renders search text as escaped text. Search stays in the browser. The current view does not call an LLM or create generated answers. A later model adapter needs a trusted endpoint and clear user action; keep provider credentials out of localStorage and do not send broker/account data.

## Verify after integration

```powershell
node ai-core/scripts/build-knowledge.mjs
node ai-core/scripts/validate-skills.mjs
node --test
```

Then open `index.html` directly or start `node ai-core/scripts/serve-site.mjs` and visit `http://127.0.0.1:8000`. Confirm the Lesson Tutor view opens, Arabic and English searches return citations, and a result opens its lesson. You can also confirm `ScalpAcademyTutor` exists in the browser console. The public deployment pipeline has not been verified, so rebuilding these assets does not by itself publish them.
