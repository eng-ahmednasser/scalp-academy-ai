import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const repositoryRoot = fileURLToPath(new URL("../../", import.meta.url));

test("static site loads the local lesson bundle and exposes the tutor view", () => {
  const index = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
  const core = readFileSync(new URL("../../core.js", import.meta.url), "utf8");
  const exam = readFileSync(new URL("../../views_exam.js", import.meta.url), "utf8");
  const study = readFileSync(new URL("../../views_study.js", import.meta.url), "utf8");
  const bundleIndex = index.indexOf('src="ai-core/knowledge/learning-content.js"');
  const adapterIndex = index.indexOf('src="ai-core/src/knowledge-browser.js"');
  const appIndex = index.indexOf('src="core.js"');
  assert.ok(bundleIndex >= 0 && adapterIndex > bundleIndex && appIndex > adapterIndex);
  assert.match(core, /view: "tutor"/);
  assert.match(exam, /tutor: \{ title:.*render: renderTutor/s);
  assert.match(study, /ScalpAcademyTutor\.search\(query/);
  assert.match(study, /data-action="open-lesson"/);
});

test("tutor view returns cited English lesson excerpts and safely escapes rendered text", () => {
  const context = vm.createContext({
    ui: { lang: "en", tutorQuery: "position sizing stop risk" },
    T: (ar, en) => context.ui.lang === "en" ? en : ar,
    esc: (value) => String(value).replace(/[&<>\"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[char])),
  });
  context.window = context;
  vm.runInContext(readFileSync(new URL("../knowledge/learning-content.js", import.meta.url), "utf8"), context);
  vm.runInContext(readFileSync(new URL("../src/knowledge-browser.js", import.meta.url), "utf8"), context);
  vm.runInContext(readFileSync(new URL("../../views_study.js", import.meta.url), "utf8"), context);

  const html = vm.runInContext("renderTutor()", context);
  assert.match(html, /Search the Academy lessons/);
  assert.match(html, /data-lesson="m5l2"/);
  assert.match(html, /lang_en_base\.js#m5l2/);
  assert.match(html, /opens?/i);

  context.ui.lang = "ar";
  context.ui.tutorQuery = "إدارة المخاطر";
  const arabicHtml = vm.runInContext("renderTutor()", context);
  assert.match(arabicHtml, /ابحث في دروس الأكاديمية/);
  assert.match(arabicHtml, /data-lesson=/);
  assert.match(arabicHtml, /data\.js#|hyperscalp_ar\.js#/);

  context.ui.lang = "en";
  context.ui.tutorQuery = "إدارة المخاطر";
  const crossLanguageHtml = vm.runInContext("renderTutor()", context);
  assert.match(crossLanguageHtml, /data\.js#|hyperscalp_ar\.js#/);

  context.window.ScalpAcademyTutor = {
    search: () => [{ lessonId: "m1l1", moduleId: "m1", sourceReference: "<source>", title: "<img src=x>", excerpt: "<script>alert(1)</script>", matchedTerms: ["<risk>"] }],
  };
  context.ui.tutorQuery = "xss test";
  const hostileHtml = vm.runInContext("tutorResultsHTML()", context);
  assert.match(hostileHtml, /&lt;img src=x&gt;/);
  assert.match(hostileHtml, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(hostileHtml, /<script>alert/);
});
