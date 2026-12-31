import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { buildKnowledge } from "../scripts/build-knowledge.mjs";
import { loadKnowledge, normalizeSearchTerms, prepareTutorContext, searchLessons } from "../src/knowledge.mjs";

const repositoryRoot = fileURLToPath(new URL("../../", import.meta.url));

test("knowledge builder indexes every existing lesson in Arabic and English with source references", () => {
  const built = buildKnowledge(repositoryRoot);
  assert.equal(built.schemaVersion, 1);
  assert.equal(built.lessons.filter((lesson) => lesson.language === "ar").length, 77);
  assert.equal(built.lessons.filter((lesson) => lesson.language === "en").length, 77);
  assert.equal(built.lessons.length, 154);
  assert.ok(built.lessons.every((lesson) => lesson.id && lesson.title && lesson.content && lesson.sourceFile));
  const m10 = built.lessons.find((lesson) => lesson.id === "m10l1" && lesson.language === "en");
  assert.equal(m10.sourceFile, "lang_en_adv.js");
  const hyper = built.lessons.find((lesson) => lesson.id === "m13l1" && lesson.language === "en");
  assert.match(hyper.provenance, /not a transcript/);
});

test("checked-in knowledge file loads and preserves source labels", () => {
  const content = loadKnowledge();
  assert.equal(content.lessons.length, 154);
  assert.ok(content.sourceFiles.includes("hyperscalp_ar.js"));
  assert.deepEqual(buildKnowledge(repositoryRoot), content);
});

test("lesson search retrieves relevant English content with citations", () => {
  const results = searchLessons("position sizing stop risk", { language: "en", limit: 3 });
  assert.ok(results.length > 0);
  assert.equal(results[0].lessonId, "m5l2");
  assert.equal(results[0].sourceReference, "lang_en_base.js#m5l2");
  assert.match(results[0].excerpt, /stop|risk/i);
});

test("lesson search normalizes Arabic diacritics and alef variants", () => {
  const terms = normalizeSearchTerms("إدارة المخاطر والتَّداول");
  assert.ok(terms.includes("ادارة"));
  assert.ok(terms.includes("المخاطر"));
  const results = searchLessons("حجم التداول و المخاطر", { language: "ar", limit: 3 });
  assert.ok(results.length > 0);
  const excerptTerms = normalizeSearchTerms(results[0].excerpt);
  assert.ok(results[0].matchedTerms.some((term) => excerptTerms.includes(term)));
});

test("tutor context sets educational boundaries and transcript provenance limits", () => {
  const context = prepareTutorContext({ question: "How does a retest work?", language: "en" });
  assert.equal(context.kind, "educational-tutor-context");
  assert.ok(context.matches.length > 0);
  assert.equal(context.noSourceMatch, false);
  assert.ok(context.instructions.some((line) => /do not make a buy\/sell recommendation/.test(line)));
  assert.ok(context.instructions.some((line) => /transcript provenance/.test(line)));
});

test("tutor context reports no-match questions and rejects invalid requests", () => {
  const context = prepareTutorContext({ question: "quuxblorf", language: "en" });
  assert.equal(context.noSourceMatch, true);
  assert.deepEqual(context.matches, []);
  assert.throws(() => searchLessons("", { language: "en" }), /non-empty/);
  assert.throws(() => searchLessons("risk", { language: "fr" }), /language/);
  assert.throws(() => searchLessons("risk", { language: "en", limit: 0 }), /limit/);
});

test("generated static bundle works with the browser adapter without Node imports", () => {
  const context = vm.createContext({});
  const bundle = readFileSync(new URL("../knowledge/learning-content.js", import.meta.url), "utf8");
  const browserAdapter = readFileSync(new URL("../src/knowledge-browser.js", import.meta.url), "utf8");
  vm.runInContext(bundle, context);
  vm.runInContext(browserAdapter, context);
  assert.equal(JSON.stringify(context.SCALP_ACADEMY_KNOWLEDGE), JSON.stringify(loadKnowledge()));
  const result = context.ScalpAcademyTutor.search("إدارة المخاطر", { language: "ar", limit: 3 });
  assert.ok(result.length > 0);
  assert.equal(result[0].language, "ar");
  assert.ok(result[0].sourceReference.includes("#"));
  const crossLanguage = context.ScalpAcademyTutor.search("إدارة المخاطر", { limit: 10 });
  assert.ok(crossLanguage.some((match) => match.language === "ar"));
  assert.ok(!crossLanguage.some((match) => match.language === "en"));
  assert.equal(typeof context.ScalpAcademyTutor.prepareContext, "function");
  assert.equal(JSON.stringify(result), JSON.stringify(searchLessons("إدارة المخاطر", { language: "ar", limit: 3 })));
  assert.equal(JSON.stringify(context.ScalpAcademyTutor.prepareContext({ question: "position sizing stop risk", language: "en" })), JSON.stringify(prepareTutorContext({ question: "position sizing stop risk", language: "en" })));
});
