(function (global) {
  "use strict";
  const data = global.SCALP_ACADEMY_KNOWLEDGE;
  if (!data || data.schemaVersion !== 1 || !Array.isArray(data.lessons)) {
    throw new Error("Scalp Academy lesson bundle is missing or has an unsupported schema");
  }
  const marks = /[\u064B-\u065F\u0670]/g;
  const punctuation = /[\p{P}\p{S}]+/gu;
  const stop = new Set(["the", "a", "an", "is", "in", "to", "of", "and", "for", "what", "how", "when", "في", "من", "على", "ما", "هو", "عن", "و"]);
  function normalize(value) {
    return String(value).normalize("NFKC").replace(marks, "").replace(/[إأآٱ]/g, "ا").replace(/ى/g, "ي").toLocaleLowerCase();
  }
  function tokenize(value) {
    return normalize(value).replace(punctuation, " ").split(/\s+/).filter((term) => term.length > 1 && !stop.has(term));
  }
  function excerptFor(content, terms) {
    let first = -1;
    for (const match of content.matchAll(/[\p{L}\p{M}\p{N}]+/gu)) {
      if (terms.some((term) => normalize(match[0]).includes(term))) { first = match.index; break; }
    }
    const start = first < 0 ? 0 : Math.max(0, first - 70);
    const end = Math.min(content.length, start + 280);
    return `${start > 0 ? "…" : ""}${content.slice(start, end).trim()}${end < content.length ? "…" : ""}`;
  }
  function search(query, { language, limit = 5 } = {}) {
    if (typeof query !== "string" || !query.trim()) throw new TypeError("query must be a non-empty string");
    if (language != null && language !== "ar" && language !== "en") throw new TypeError('language must be "ar" or "en" when provided');
    if (!Number.isInteger(limit) || limit < 1 || limit > 10) throw new RangeError("limit must be an integer from 1 to 10");
    const terms = [...new Set(tokenize(query))];
    if (!terms.length) return [];
    return data.lessons.filter((lesson) => language == null || lesson.language === language).map((lesson) => {
      const titleTerms = new Set(tokenize(lesson.title));
      const contentTerms = new Set(tokenize(lesson.content));
      const matchedTerms = terms.filter((term) => titleTerms.has(term) || contentTerms.has(term));
      const titleMatches = terms.filter((term) => titleTerms.has(term)).length;
      return { lesson, matchedTerms, score: titleMatches * 4 + matchedTerms.length };
    }).filter((row) => row.score > 0).sort((a, b) => b.score - a.score || a.lesson.id.localeCompare(b.lesson.id)).slice(0, limit).map(({ lesson, matchedTerms, score }) => ({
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
  function prepareContext({ question, language, limit = 4 } = {}) {
    if (typeof question !== "string" || !question.trim()) throw new TypeError("question must be a non-empty string");
    const matches = search(question, { language, limit });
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
  global.ScalpAcademyTutor = Object.freeze({ search, prepareContext });
})(typeof window !== "undefined" ? window : globalThis);
