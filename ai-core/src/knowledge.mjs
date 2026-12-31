import { readFileSync } from "node:fs";

const CONTENT_URL = new URL("../knowledge/learning-content.json", import.meta.url);
const ARABIC_MARKS = /[\u064B-\u065F\u0670]/g;
const SEARCH_PUNCTUATION = /[\p{P}\p{S}]+/gu;
const STOP_WORDS = new Set(["the", "a", "an", "is", "in", "to", "of", "and", "for", "what", "how", "when", "في", "من", "على", "ما", "هو", "عن", "و"]);

function normalizeText(value) {
  return String(value)
    .normalize("NFKC")
    .replace(ARABIC_MARKS, "")
    .replace(/[إأآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .toLocaleLowerCase();
}

function tokenize(value) {
  return normalizeText(value)
    .replace(SEARCH_PUNCTUATION, " ")
    .split(/\s+/)
    .filter((term) => term.length > 1 && !STOP_WORDS.has(term));
}

function checkContent(content) {
  if (!content || content.schemaVersion !== 1 || !Array.isArray(content.lessons)) {
    throw new TypeError("lesson knowledge must use schemaVersion 1 and include a lessons array");
  }
  return content;
}

export function loadKnowledge() {
  return checkContent(JSON.parse(readFileSync(CONTENT_URL, "utf8")));
}

function excerptFor(content, terms, maxLength = 280) {
  let first = -1;
  const rawTokens = /[\p{L}\p{M}\p{N}]+/gu;
  for (const match of content.matchAll(rawTokens)) {
    const normalizedToken = normalizeText(match[0]);
    if (terms.some((term) => normalizedToken.includes(term))) {
      first = match.index;
      break;
    }
  }
  const start = first < 0 ? 0 : Math.max(0, first - 70);
  const end = Math.min(content.length, start + maxLength);
  return `${start > 0 ? "…" : ""}${content.slice(start, end).trim()}${end < content.length ? "…" : ""}`;
}

/** Search existing source lessons using deterministic title/content token overlap. */
export function searchLessons(query, { language, limit = 5, content = loadKnowledge() } = {}) {
  if (typeof query !== "string" || !query.trim()) throw new TypeError("query must be a non-empty string");
  if (language !== "ar" && language !== "en") throw new TypeError('language must be "ar" or "en"');
  if (!Number.isInteger(limit) || limit < 1 || limit > 10) throw new RangeError("limit must be an integer from 1 to 10");
  checkContent(content);

  const queryTerms = [...new Set(tokenize(query))];
  if (!queryTerms.length) return [];
  const results = content.lessons
    .filter((lesson) => lesson.language === language)
    .map((lesson) => {
      const titleTerms = new Set(tokenize(lesson.title));
      const contentTerms = new Set(tokenize(lesson.content));
      const matchedTerms = queryTerms.filter((term) => titleTerms.has(term) || contentTerms.has(term));
      const titleMatches = queryTerms.filter((term) => titleTerms.has(term)).length;
      const score = (titleMatches * 4) + matchedTerms.length;
      return { lesson, matchedTerms, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.lesson.id.localeCompare(b.lesson.id))
    .slice(0, limit);

  return results.map(({ lesson, matchedTerms, score }) => ({
    lessonId: lesson.id,
    moduleId: lesson.moduleId,
    language: lesson.language,
    title: lesson.title,
    sourceFile: lesson.sourceFile,
    sourceReference: `${lesson.sourceFile}#${lesson.id}`,
    provenance: lesson.provenance,
    matchedTerms,
    score,
    excerpt: excerptFor(lesson.content, matchedTerms),
  }));
}

/** Prepare source-grounded context for a tutor model; this function does not call an LLM. */
export function prepareTutorContext({ question, language, limit = 4, content = loadKnowledge() }) {
  if (typeof question !== "string" || !question.trim()) throw new TypeError("question must be a non-empty string");
  const matches = searchLessons(question, { language, limit, content });
  return {
    schemaVersion: 1,
    kind: "educational-tutor-context",
    language,
    question: question.trim(),
    instructions: [
      "Provide education only; do not make a buy/sell recommendation or promise performance.",
      "Use retrieved lesson excerpts as source evidence and cite each sourceReference.",
      "Do not claim transcript provenance; the canonical standalone video transcript is not included in this knowledge set.",
      "Separate existing lesson statements from general context and label uncertainty or missing inputs.",
    ],
    matches,
    noSourceMatch: matches.length === 0,
  };
}

export { tokenize as normalizeSearchTerms };
