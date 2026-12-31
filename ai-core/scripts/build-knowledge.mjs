import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const SCRIPT_FILES = [
  "data.js",
  "advanced_ar.js",
  "lang_en_base.js",
  "lang_en_adv.js",
  "hyperscalp_ar.js",
  "hyperscalp_en.js",
];

function loadLegacyContent(repositoryRoot) {
  const context = vm.createContext({});
  const source = SCRIPT_FILES.map((file) => `// ${file}\n${readFileSync(join(repositoryRoot, file), "utf8")}`).join("\n");
  const exportSource = `${source}\n;globalThis.__knowledgeSources = { MODULES, ADV_MODULES_AR, BASE_EN, ADV_EN, HS_TOPICS_AR, HS_TOPICS_EN, hsBuildModule };`;
  vm.runInContext(exportSource, context, { timeout: 5000, filename: "legacy-learning-content.js" });
  return context.__knowledgeSources;
}

function collectText(value, lines = []) {
  if (typeof value === "string") {
    const text = value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    if (text) lines.push(text);
  } else if (typeof value === "number") {
    lines.push(String(value));
  } else if (Array.isArray(value)) {
    for (const item of value) collectText(item, lines);
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (["icon", "svg", "html", "image", "img", "tone", "color", "t", "ic"].includes(key)) continue;
      collectText(item, lines);
    }
  }
  return lines;
}

function sourceFor(id, language) {
  if (id.startsWith("m13")) return language === "ar" ? "hyperscalp_ar.js" : "hyperscalp_en.js";
  if (/^m(?:[1-8])(?:l|$)/.test(id)) return language === "ar" ? "data.js" : "lang_en_base.js";
  return language === "ar" ? "advanced_ar.js" : "lang_en_adv.js";
}

function normalizeLessons(modules, language) {
  return modules.flatMap((module) => (module.lessons ?? []).map((lesson) => ({
    id: lesson.id,
    moduleId: module.id,
    language,
    title: lesson.title,
    minutes: lesson.minutes ?? null,
    content: collectText(lesson.sections).join("\n"),
    sourceFile: sourceFor(lesson.id, language),
    provenance: lesson.id.startsWith("m13")
      ? "Existing standalone written hyper-scalping guide; not a transcript."
      : "Existing educational curriculum in the website source.",
  })));
}

export function buildKnowledge(repositoryRoot) {
  const root = resolve(repositoryRoot);
  const sources = loadLegacyContent(root);
  const arabicModules = [...sources.MODULES, ...sources.ADV_MODULES_AR, sources.hsBuildModule("ar")];
  const englishModulesById = { ...sources.BASE_EN.modules, ...sources.ADV_EN.modules };
  const englishModules = arabicModules.map((module) => {
    if (module.id === "m13") return sources.hsBuildModule("en");
    const translated = englishModulesById[module.id];
    if (!translated) throw new Error(`English content pack is missing module ${module.id}`);
    return {
      ...module,
      title: translated.title,
      lessons: module.lessons.map((lesson) => {
        const translatedLesson = translated.lessons?.[lesson.id];
        if (!translatedLesson) throw new Error(`English content pack is missing lesson ${lesson.id}`);
        return { ...lesson, ...translatedLesson, id: lesson.id, minutes: lesson.minutes };
      }),
    };
  });

  const lessons = [
    ...normalizeLessons(arabicModules, "ar"),
    ...normalizeLessons(englishModules, "en"),
  ].sort((a, b) => a.id.localeCompare(b.id) || a.language.localeCompare(b.language));

  return {
    schemaVersion: 1,
    sourceFiles: SCRIPT_FILES,
    provenanceNote: "Generated from existing repository lesson packs. The standalone canonical video transcript was not available and is not represented as a source.",
    lessons,
  };
}

export function writeKnowledge(repositoryRoot, outputFile) {
  const content = buildKnowledge(repositoryRoot);
  const json = JSON.stringify(content, null, 2);
  writeFileSync(outputFile, `${json}\n`, "utf8");
  const browserFile = outputFile.replace(/\.json$/i, ".js");
  writeFileSync(browserFile, `globalThis.SCALP_ACADEMY_KNOWLEDGE = ${json};\n`, "utf8");
  return content.lessons.length;
}

const thisFile = fileURLToPath(import.meta.url);
const scriptDirectory = dirname(thisFile);
const repositoryRoot = resolve(scriptDirectory, "../..");
const outputFile = resolve(scriptDirectory, "../knowledge/learning-content.json");
if (process.argv[1] && resolve(process.argv[1]) === thisFile) {
  try {
    const count = writeKnowledge(repositoryRoot, outputFile);
    console.log(`Generated ${count} lesson records at ${outputFile}`);
  } catch (error) {
    console.error(`Knowledge build failed: ${error.message}`);
    process.exitCode = 1;
  }
}
