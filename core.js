/* =========================================================
   Scalp Academy / سكالب أكاديمي — Core (bilingual AR/EN)
   State, data merging, stats, i18n helpers, chart engine, nav.
   ========================================================= */

/* ---------------- Tiny helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const fmt = (n, d = 2) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const fmt0 = (n) => Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const localToday = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const prettyDate = (iso) => { const [y, m, d] = iso.split("-").map(Number); return ui.lang === "en" ? (EN_MONTHS[m - 1] + " " + d + ", " + y) : (d + " " + AR_MONTHS[m - 1] + " " + y); };

/* ---------------- State ---------------- */
const STORAGE_KEY = "scalplab_state_v1";
const LANG_KEY = "scalplab_lang";
const DEFAULT_STATE = { lessons: {}, quizBest: {}, scanner: {}, scenarios: {}, tape: {}, examBest: 0, checklist: { date: "", items: {} }, setup: {}, desk: { sessions: 0, bestPnl: 0, clean: false } };
function freshState() { return JSON.parse(JSON.stringify(DEFAULT_STATE)); }
function loadState() {
  try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) { const p = JSON.parse(raw); if (p && typeof p === "object") return Object.assign(freshState(), p); } } catch (e) { /* ignore */ }
  return freshState();
}
let state = loadState();
function persist() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

const ui = {
  lang: (function () { try { return localStorage.getItem(LANG_KEY) === "en" ? "en" : "ar"; } catch (e) { return "ar"; } })(),
  view: "home", moduleId: null, lesson: null, quiz: null,
  glossary: { q: "", cat: "" },
  tutorQuery: "",
  videoFilter: "all",
  scanIdx: 0,
  scenario: null,
  tapeIdx: 0, tapeWrong: null,
  sim: null, exam: null,
  videoChoice: null,
  topic: "overview", layoutPanel: "watch",
  costSide: "long", scaleBE: true, osCat: "all",
  analyzer: {
    status: "idle", symbol: "", source: "", data: null, error: "", errKind: "", errArg: "", fallback: false, reqId: 0, queryInput: "SOUN",
    ai: { provider: "openrouter", model: "", key: "", base: "", busy: false, output: "", error: "", meta: "" }
  }
};
const T = (ar, en) => (ui.lang === "en" ? en : ar);
const isEn = () => ui.lang === "en";
let clockTimer = null;
let toastTimer = null;

/* ---------------- Data getters (per language, cached) ---------------- */
const DATA_CACHE = {};

function buildModules(lang) {
  let mods;
  if (lang !== "en") mods = MODULES.concat(ADV_MODULES_AR);
  else {
    const enAll = Object.assign({}, BASE_EN.modules, ADV_EN.modules);
    mods = MODULES.concat(ADV_MODULES_AR).map((m) => {
      const e = enAll[m.id];
      if (!e) return m;
      return Object.assign({}, m, {
        title: e.title, desc: e.desc,
        lessons: m.lessons.map((l) => { const el = e.lessons[l.id] || {}; return Object.assign({}, l, { title: el.title || l.title, sections: el.sections || l.sections, check: el.check || l.check }); }),
        quiz: e.quiz || m.quiz
      });
    });
  }
  /* v3.2: Hyper Scalping module (m13) auto-built from the guide topic data */
  if (typeof hsBuildModule === "function" && typeof HS_TOPICS_AR !== "undefined" && typeof HS_TOPICS_EN !== "undefined") mods = mods.concat([hsBuildModule(lang)]);
  return mods;
}
function buildGlossary(lang) {
  const base = GLOSSARY.map((g, i) => {
    if (lang !== "en") return g;
    return { ar: g.en, en: g.ar, def: GLOSSARY_EN_DEFS[i] || g.def, cat: EN_CAT[g.cat] || g.cat };
  });
  const adv = ADV_GLOSSARY_AR.map((g, i) => {
    if (lang !== "en") return g;
    return { ar: g.en, en: g.ar, def: ADV_GLOSSARY_EN_DEFS[i] || g.def, cat: EN_CAT[g.cat] || g.cat };
  });
  let hs = [];
  if (typeof HS_GLOSSARY_AR !== "undefined") {
    if (lang !== "en") hs = HS_GLOSSARY_AR;
    else hs = HS_GLOSSARY_AR.map((g, i) => ({ ar: g.en, en: g.ar, def: (typeof HS_GLOSSARY_EN_DEFS !== "undefined" && HS_GLOSSARY_EN_DEFS[i]) || g.def, cat: (typeof HS_GLOSSARY_CAT_EN !== "undefined" && HS_GLOSSARY_CAT_EN) || "Hyper Scalping" }));
  }
  return base.concat(adv, hs);
}

const SCEN_LABELS_EN = {
  "break-retest": { levels: [{ price: 5.00, label: "Resistance 5.00", color: "#f5c451" }], zones: [{ from: 21, to: 24, label: "Retest" }], annotations: [{ i: 15, text: "Break on volume", pos: "above" }, { i: 23, text: "Retest", pos: "below" }] },
  "false-break": { levels: [{ price: 3.30, label: "Resistance 3.30", color: "#f5c451" }], zones: [{ from: 17, to: 20, label: "Failed break" }], annotations: [{ i: 18, text: "Break high", pos: "above" }] },
  "vwap-bounce": { levels: [], zones: [{ from: 21, to: 24, label: "Testing VWAP & EMA 9" }], annotations: [{ i: 24, text: "Bounce candle", pos: "above" }] },
  "fomo-run": { levels: [{ price: 6.85, label: "HOD 6.85", color: "#ff7a90" }], zones: [{ from: 20, to: 27, label: "Vertical extension" }], annotations: [{ i: 27, text: "+115% from 3.10", pos: "above" }] },
  "ema-pullback": { levels: [], zones: [{ from: 21, to: 24, label: "Pullback to EMA 9" }], annotations: [{ i: 24, text: "Confirmation candle", pos: "above" }] },
  "hod-break": { levels: [{ price: 6.40, label: "HOD 6.40", color: "#f5c451" }], zones: [{ from: 20, to: 24, label: "Base under HOD" }], annotations: [{ i: 13, text: "First HOD 6.40", pos: "above" }, { i: 25, text: "Break on volume", pos: "above" }] },
  "offering": { levels: [{ price: 5.10, label: "Offering price 5.10", color: "#f5c451" }, { price: 6.15, label: "Pre-news high 6.15", color: "#8d9bb5" }], zones: [{ from: 26, to: 26, label: "Open after offering" }], annotations: [{ i: 26, text: "424B5: offering at 5.10", pos: "below" }] },
  "vwap-loss": { levels: [{ price: 4.38, label: "High 4.38", color: "#8d9bb5" }], zones: [{ from: 20, to: 24, label: "VWAP loss" }], annotations: [{ i: 24, text: "Close below VWAP", pos: "below" }] }
};

function buildScenarios(lang) {
  const all = SCENARIOS.concat(ADV_SCENARIOS_AR);
  if (lang !== "en") return all;
  return all.map((s) => {
    const e = CHALLENGES_EN.scenarios[s.id] || {};
    const lbl = SCEN_LABELS_EN[s.id] || {};
    return Object.assign({}, s, {
      title: e.title || s.title, tag: e.tag || s.tag, context: e.context || s.context, question: e.question || s.question, outcome: e.outcome || s.outcome, why: e.why || s.why,
      levels: lbl.levels || s.levels, zones: lbl.zones || s.zones, annotations: lbl.annotations || s.annotations,
      options: s.options.map((o, i) => Object.assign({}, o, { text: (e.options && e.options[i] && e.options[i].text) || o.text, fb: (e.options && e.options[i] && e.options[i].fb) || o.fb }))
    });
  });
}
function buildScanner(lang) {
  const all = SCANNER_STOCKS.concat(ADV_SCANNER_AR);
  if (lang !== "en") return all;
  return all.map((s) => { const e = CHALLENGES_EN.scanner[s.ticker] || {}; return Object.assign({}, s, { name: e.name || s.name, catalyst: e.catalyst || s.catalyst, reason: e.reason || s.reason }); });
}
function buildTape(lang) {
  const all = TAPE_ROUNDS.concat(ADV_TAPE_AR);
  if (lang !== "en") return all;
  return all.map((r) => {
    const e = CHALLENGES_EN.tape[r.id] || {};
    return Object.assign({}, r, { title: e.title || r.title, level: e.level || r.level, context: e.context || r.context, question: e.question || r.question, why: e.why || r.why, reveal: e.reveal || r.reveal,
      options: r.options.map((o, i) => Object.assign({}, o, { text: (e.options && e.options[i] && e.options[i].text) || o.text, fb: (e.options && e.options[i] && e.options[i].fb) || o.fb })) });
  });
}
function buildFigures(lang) {
  if (lang === "en") return FIGS_EN;
  return Object.assign({}, FIGS, ADV_FIGS_AR);
}
function buildVideos(lang) {
  if (lang !== "en") return VIDEOS;
  return VIDEOS.map((v) => Object.assign({}, v, VIDEOS_EN[v.id] || {}));
}
function buildSetup(lang) {
  if (lang !== "en") return SETUP_GROUPS;
  return SETUP_GROUPS.map((g, i) => ({ title: SETUP_EN.groups[i] || g.title, icon: g.icon, items: g.items.map((it) => ({ id: it.id, text: SETUP_EN.items[it.id] || it.text })) }));
}
function buildResources(lang) {
  if (lang !== "en") return RESOURCES;
  const en = [
    ["Ahmed's educational playlist", "Start here — the foundation"],
    ["Calm Capital on Whop", "Discord + scanner + daily live ($45/mo at time of writing)"],
    ["IBKR registration step by step", "Community walkthrough file"],
    ["IBKR setup and running TWS", "YouTube video"],
    ["Opening a CPRO account and funding", "YouTube video"],
    ["Joystick setup instead of Stream Deck", "YouTube video"],
    ["CPRO — account from Egypt", "Calm Capital Stock Match page"],
    ["Official cPro platform page — Windows/Mac/web", "Hotkeys, Level 2 and smart routing"],
    ["Mondeum / cPro FAQ", "Onboarding, 14-day demo, leverage, funding and fees"],
    ["cPro data plans and free demo", "14-day demo with free delayed data"],
    ["Active Accounts policy (CPro / DAS)", "Balance thresholds, leverage and margin rules"]
  ];
  return RESOURCES.map((r, i) => Object.assign({}, r, { title: en[i] ? en[i][0] : r.title, desc: en[i] ? en[i][1] : r.desc }));
}

function data(kind) {
  const lang = ui.lang;
  DATA_CACHE[kind] = DATA_CACHE[kind] || {};
  if (DATA_CACHE[kind][lang] !== undefined) return DATA_CACHE[kind][lang];
  let v;
  switch (kind) {
    case "modules": v = buildModules(lang); break;
    case "glossary": v = buildGlossary(lang); break;
    case "faq": v = lang === "en" ? FAQ_EN : FAQ_ITEMS; break;
    case "exam": v = lang === "en" ? EXAM_EN.concat(ADV_EXAM_EN) : EXAM_QUESTIONS.concat(ADV_EXAM_AR); break;
    case "tips": v = lang === "en" ? TIPS_EN.concat(ADV_TIPS_EN) : TIPS.concat(ADV_TIPS_AR); break;
    case "prep": v = lang === "en" ? PREP_EN : PREP_CHECKLIST; break;
    case "setup": v = buildSetup(lang); break;
    case "videos": v = buildVideos(lang); break;
    case "figures": v = buildFigures(lang); break;
    case "scanner": v = buildScanner(lang); break;
    case "scenarios": v = buildScenarios(lang); break;
    case "tape": v = buildTape(lang); break;
    case "resources": v = buildResources(lang); break;
    case "topics": v = lang === "en" ? HS_TOPICS_EN : HS_TOPICS_AR; break;
    case "hsMeta": v = lang === "en" ? HS_META_EN : HS_META_AR; break;
    case "hsLayout": v = lang === "en" ? HS_LAYOUT_EN : HS_LAYOUT_AR; break;
    default: v = [];
  }
  DATA_CACHE[kind][lang] = v;
  return v;
}
function clearDataCache() { for (const k in DATA_CACHE) delete DATA_CACHE[k]; }

const getModules = () => data("modules");
const getModule = (id) => getModules().find((m) => m.id === id);
const getLesson = (mod, id) => mod.lessons.find((l) => l.id === id);
const getGlossary = () => data("glossary");
const getFaq = () => data("faq");
const getExam = () => data("exam");
const getTips = () => data("tips");
const getPrep = () => data("prep");
const getSetupGroups = () => data("setup");
const getVideos = () => data("videos");
const getScanner = () => data("scanner");
const getScenarios = () => data("scenarios");
const getScenario = (id) => getScenarios().find((s) => s.id === id);
const getTape = () => data("tape");
const getResources = () => data("resources");
const getFigure = (key) => data("figures")[key];
const getFigureKey = (lessonId) => Object.assign({}, LESSON_FIGURES, ADV_LESSON_FIGURES)[lessonId];
const getRefs = () => REFERENCES;
const getTopics = () => data("topics");
const getHSMeta = () => data("hsMeta");
const getHSLayout = () => data("hsLayout");

/* ---------------- Levels & stats ---------------- */
const LEVELS = [
  { min: 0, ar: "مبتدئ", en: "Beginner", icon: "🌱" },
  { min: 250, ar: "متعلّم", en: "Learner", icon: "📚" },
  { min: 600, ar: "متمكّن", en: "Skilled", icon: "🎯" },
  { min: 950, ar: "محترف", en: "Advanced", icon: "📈" },
  { min: 1200, ar: "جاهز للديمو", en: "Demo-Ready", icon: "🚀" }
];
const levelName = (lv) => T(lv.ar, lv.en);

function computeStats() {
  const mods = getModules();
  const totalLessons = mods.reduce((n, m) => n + m.lessons.length, 0);
  const doneLessons = mods.reduce((n, m) => n + m.lessons.filter((l) => state.lessons[l.id]).length, 0);
  const totalQuizzes = mods.length;
  let passedQuizzes = 0, quizScoreSum = 0, quizAttempted = 0;
  mods.forEach((m) => {
    const best = state.quizBest[m.id];
    if (typeof best === "number") { quizAttempted++; quizScoreSum += Math.round((best / m.quiz.length) * 100); if (best >= Math.ceil(m.quiz.length * 0.7)) passedQuizzes++; }
  });
  const sc = getScanner(); const scannerCorrect = sc.filter((s) => state.scanner[s.ticker] && state.scanner[s.ticker].correct).length;
  const scannerDone = sc.filter((s) => state.scanner[s.ticker]).length;
  const scenariosAll = getScenarios(); const scenariosDone = scenariosAll.filter((s) => state.scenarios[s.id]).length;
  const tapeAll = getTape(); const tapeDone = tapeAll.filter((t) => state.tape[t.id] && state.tape[t.id].solved).length;
  const challengesDone = scannerCorrect + scenariosDone + tapeDone;
  const challengesTotal = sc.length + scenariosAll.length + tapeAll.length;
  const examPct = state.examBest || 0;
  const setupAll = getSetupGroups(); const setupTotal = setupAll.reduce((n, g) => n + g.items.length, 0);
  const setupDone = setupAll.reduce((n, g) => n + g.items.filter((it) => state.setup && state.setup[it.id]).length, 0);
  const setupComplete = setupTotal > 0 && setupDone === setupTotal;
  const xp = doneLessons * 10 + passedQuizzes * 25 + scannerCorrect * 10 + scenariosDone * 15 + tapeDone * 15 + (examPct >= 70 ? 60 : 0) + (examPct >= 90 ? 40 : 0) + (setupComplete ? 20 : 0) + (state.desk && state.desk.clean ? 25 : 0);
  let li = 0; for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) li = i;
  const level = LEVELS[li]; const next = LEVELS[li + 1] || null;
  const levelProgress = next ? clamp(((xp - level.min) / (next.min - level.min)) * 100, 0, 100) : 100;
  return { totalLessons, doneLessons, totalQuizzes, passedQuizzes, quizAttempted, quizAvg: quizAttempted ? Math.round(quizScoreSum / quizAttempted) : 0, scannerCorrect, scannerDone, scenariosDone: scenariosDone, scenariosTotal: scenariosAll.length, tapeDone, tapeTotal: tapeAll.length, scannerTotal: sc.length, challengesDone, challengesTotal, examPct, setupDone, setupTotal, setupComplete, xp, level, next, levelProgress };
}
function updateTopbarStats() {
  const s = computeStats(); const chip = $("#levelChip"), label = $("#xpLabel"), fill = $("#xpFill"); if (!chip) return;
  chip.textContent = s.level.icon + " " + levelName(s.level);
  label.textContent = s.xp + " XP";
  fill.style.width = s.levelProgress + "%";
  const box = $("#xpBox");
  if (box) box.title = s.next ? T("باقي " + Math.max(0, s.next.min - s.xp) + " XP للمستوى «" + levelName(s.next) + "»", Math.max(0, s.next.min - s.xp) + " XP to reach " + levelName(s.next)) : T("وصلت لأعلى مستوى!", "Top level reached!");
}

/* ---------------- Toast & confetti ---------------- */
function showToast(msg) {
  const root = $("#toastRoot"); if (!root) return;
  root.innerHTML = '<div class="toast">' + msg + "</div>";
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { root.innerHTML = ""; }, 2800);
}
function burstConfetti() {
  const root = $("#confettiRoot"); if (!root) return;
  const colors = ["#22e3a5", "#5aa9ff", "#f5c451", "#ff7a90", "#b98cff", "#4fd1c5"];
  let html = "";
  for (let i = 0; i < 48; i++) html += '<span style="left:' + (Math.random() * 100) + "%;background:" + colors[i % colors.length] + ";animation-delay:" + (Math.random() * 0.35) + "s;animation-duration:" + (1.6 + Math.random() * 1.2) + "s;transform:rotate(" + (Math.random() * 360) + 'deg)"></span>';
  root.innerHTML = html; setTimeout(() => { root.innerHTML = ""; }, 3200);
}

/* =========================================================
   CHART ENGINE (SVG candlesticks, language-aware labels)
   ========================================================= */
function mulberry(seed) {
  let a = seed >>> 0;
  return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function buildCandles(sc) {
  const rnd = mulberry(sc.seed || 1); const closes = sc.closes; let prev = closes[0] * 0.997;
  return closes.map((c, i) => {
    const o = i === 0 ? closes[0] * 0.997 : prev; const hi = Math.max(o, c), lo = Math.min(o, c);
    const base = Math.max(hi - lo, c * 0.004); const uw = base * (0.12 + rnd() * 0.5), lw = base * (0.12 + rnd() * 0.5);
    const v = 40 + Math.abs(c - o) / c * 900 + rnd() * 22 + (i === 0 ? 0 : 12); prev = c;
    return { o, h: hi + uw, l: lo - lw, c, v: Math.round(v) };
  });
}
function emaSeries(vals, period) { const k = 2 / (period + 1); const out = []; let prev = vals[0]; vals.forEach((v, i) => { prev = i === 0 ? v : v * k + prev * (1 - k); out.push(prev); }); return out; }
function interpAnchors(anchors, n) {
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    if (i <= anchors[0][0]) { out[i] = anchors[0][1]; continue; }
    if (i >= anchors[anchors.length - 1][0]) { out[i] = anchors[anchors.length - 1][1]; continue; }
    for (let j = 0; j < anchors.length - 1; j++) { const a = anchors[j], b = anchors[j + 1]; if (i >= a[0] && i <= b[0]) { out[i] = a[1] + (b[1] - a[1]) * ((i - a[0]) / Math.max(1, b[0] - a[0])); break; } }
  }
  return out;
}

function chartSVG(sc, visibleCount, opts = {}) {
  const compact = !!opts.compact; const rtl = !isEn();
  const candles = buildCandles(sc); const n = candles.length;
  const vis = clamp(visibleCount == null ? n : visibleCount, 2, n);
  const W = compact ? 400 : 760, H = compact ? 150 : 360;
  const padL = compact ? 6 : 14, padR = compact ? 6 : 62;
  const priceTop = compact ? 8 : 32, priceBottom = compact ? H - 8 : H - 120;
  const volTop = priceBottom + 14, volBottom = H - 24; const plotW = W - padL - padR;
  const step = plotW / n; const bw = Math.max(2, step * 0.62); const cx = (i) => padL + (i + 0.5) * step;
  const vc = candles.slice(0, vis);
  let lo = Math.min.apply(null, vc.map((c) => c.l)), hi = Math.max.apply(null, vc.map((c) => c.h));
  if (!compact) (sc.levels || []).forEach((lv) => { lo = Math.min(lo, lv.price); hi = Math.max(hi, lv.price); });
  if (opts.decisionIndex != null) { lo = Math.min(lo, candles[opts.decisionIndex].l); hi = Math.max(hi, candles[opts.decisionIndex].h); }
  const span = Math.max(hi - lo, 0.05); lo -= span * 0.07; hi += span * 0.07;
  const y = (p) => priceTop + ((hi - p) / (hi - lo)) * (priceBottom - priceTop);
  const fmtP = (p) => fmt(p, p >= 100 ? 1 : 2);
  let out = '<svg class="chart-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + T("شارت شموع تدريبي", "Practice candlestick chart") + '">';

  if (!compact) {
    for (let t = 0; t <= 4; t++) {
      const p = lo + ((hi - lo) * t) / 4; const yy = y(p);
      out += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" stroke="rgba(255,255,255,.07)" stroke-width="1"/>';
      out += '<text x="' + (W - padR + 6) + '" y="' + (yy + 3.5).toFixed(1) + '" fill="#7f8da6" font-size="10.5" direction="ltr" text-anchor="start">' + fmtP(p) + "</text>";
    }
  }
  if (!compact) {
    (sc.zones || []).forEach((z) => {
      if (z.from > vis - 1) return; const upto = Math.min(z.to, vis - 1);
      const x1 = cx(z.from) - step / 2, x2 = cx(upto) + step / 2;
      out += '<rect x="' + x1.toFixed(1) + '" y="' + priceTop + '" width="' + Math.max(4, x2 - x1).toFixed(1) + '" height="' + (priceBottom - priceTop) + '" fill="rgba(90,169,255,.075)" stroke="rgba(90,169,255,.28)" stroke-dasharray="3 3" rx="4"/>';
      const lx = clamp((x1 + x2) / 2, padL + 55, W - padR - 55);
      out += '<text x="' + lx.toFixed(1) + '" y="' + (priceTop + 14) + '" text-anchor="middle" direction="' + (rtl ? "rtl" : "ltr") + '" fill="#8ec4ff" font-size="10.5" font-weight="700">' + z.label + "</text>";
    });
  }
  if (!compact) {
    (sc.levels || []).forEach((lv) => {
      const yy = y(lv.price); const col = lv.color || "#f5c451";
      out += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" stroke="' + col + '" stroke-width="1.3" stroke-dasharray="6 5" opacity=".85"/>';
      const ly = yy < priceTop + 26 ? yy + 16 : yy - 5;
      out += '<text x="' + (padL + 6) + '" y="' + ly.toFixed(1) + '" fill="' + col + '" font-size="11" font-weight="700" direction="' + (rtl ? "rtl" : "ltr") + '" text-anchor="' + (rtl ? "end" : "start") + '">' + lv.label + "</text>";
    });
  }
  if (!compact) {
    const maxV = Math.max.apply(null, vc.map((c) => c.v)) || 1;
    vc.forEach((c, i) => {
      const h = Math.max(1.5, (c.v / maxV) * (volBottom - volTop));
      out += '<rect x="' + (cx(i) - bw / 2).toFixed(1) + '" y="' + (volBottom - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="1" fill="' + (c.c >= c.o ? "rgba(34,227,165,.42)" : "rgba(255,92,122,.42)") + '"/>';
    });
    out += '<line x1="' + padL + '" y1="' + (volBottom + 1) + '" x2="' + (W - padR) + '" y2="' + (volBottom + 1) + '" stroke="rgba(255,255,255,.08)"/>';
  }
  for (let i = 0; i < vis; i++) {
    const c = candles[i]; const x = cx(i); const col = c.c >= c.o ? "#22e3a5" : "#ff5c7a";
    out += '<line x1="' + x.toFixed(1) + '" y1="' + y(c.h).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + y(c.l).toFixed(1) + '" stroke="' + col + '" stroke-width="1.3" stroke-linecap="round"/>';
    const yt = y(Math.max(c.o, c.c)), yb = y(Math.min(c.o, c.c));
    out += '<rect x="' + (x - bw / 2).toFixed(1) + '" y="' + yt.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1.4, yb - yt).toFixed(1) + '" rx="1.2" fill="' + col + '"/>';
  }
  const ema = emaSeries(sc.closes, 9); let ep = "";
  for (let i = 6; i < vis; i++) ep += (ep ? " L" : "M") + cx(i).toFixed(1) + " " + y(ema[i]).toFixed(1);
  if (ep) out += '<path d="' + ep + '" fill="none" stroke="#5aa9ff" stroke-width="' + (compact ? 1.5 : 2) + '" stroke-linejoin="round" opacity=".95"/>';
  if (sc.vwapAnchors) {
    const vw = interpAnchors(sc.vwapAnchors, n); let vp = "";
    for (let i = 0; i < vis; i++) vp += (vp ? " L" : "M") + cx(i).toFixed(1) + " " + y(vw[i]).toFixed(1);
    out += '<path d="' + vp + '" fill="none" stroke="#f5c451" stroke-width="' + (compact ? 1.6 : 2.2) + '" stroke-linejoin="round" opacity=".95"/>';
  }
  if (!compact && opts.decisionIndex != null) {
    const dec = opts.decisionIndex;
    if (dec < vis) {
      const x = cx(dec);
      out += '<line x1="' + x.toFixed(1) + '" y1="' + priceTop + '" x2="' + x.toFixed(1) + '" y2="' + volBottom + '" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-dasharray="4 4"/>';
      const lbl = opts.revealed ? T("شمعة القرار", "Decision candle") : T("قرارك هنا", "Your decision");
      const bwid = lbl.length * 7 + 24; const bx = clamp(x - bwid / 2, padL, W - padR - bwid);
      out += '<rect x="' + bx.toFixed(1) + '" y="4" width="' + bwid + '" height="20" rx="10" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.3)"/>';
      out += '<text x="' + (bx + bwid / 2).toFixed(1) + '" y="18" text-anchor="middle" direction="' + (rtl ? "rtl" : "ltr") + '" fill="#eaf1ff" font-size="11" font-weight="700">' + lbl + "</text>";
      if (opts.revealed && dec < vis - 1) {
        const xm = cx(dec) + step / 2;
        out += '<line x1="' + xm.toFixed(1) + '" y1="' + priceTop + '" x2="' + xm.toFixed(1) + '" y2="' + volBottom + '" stroke="rgba(34,227,165,.45)" stroke-width="1.2" stroke-dasharray="3 4"/>';
        out += '<text x="' + (W - padR - 4) + '" y="' + (H - 8) + '" fill="#22e3a5" font-size="10.5" font-weight="700" direction="' + (rtl ? "rtl" : "ltr") + '" text-anchor="end">' + T("بعد القرار", "After decision") + "</text>";
      }
    }
  }
  if (!compact) {
    (sc.annotations || []).forEach((an) => {
      if (an.i >= vis) return; const c = candles[an.i]; const x = cx(an.i);
      let py = an.pos === "below" ? y(c.l) + 34 : y(c.h) - 30; py = clamp(py, 28, priceBottom - 8);
      const bwid = an.text.length * 6.6 + 20; const bx = clamp(x - bwid / 2, padL + 2, W - padR - bwid - 2);
      const ly = an.pos === "below" ? y(c.l) + 4 : y(c.h) - 4;
      out += '<line x1="' + x.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (an.pos === "below" ? py - 1 : py + 21).toFixed(1) + '" stroke="rgba(180,205,255,.6)" stroke-width="1"/>';
      out += '<rect x="' + bx.toFixed(1) + '" y="' + (py - 15).toFixed(1) + '" width="' + bwid.toFixed(1) + '" height="21" rx="7" fill="rgba(31,74,125,.94)" stroke="rgba(120,180,255,.5)"/>';
      out += '<text x="' + (bx + bwid / 2).toFixed(1) + '" y="' + (py).toFixed(1) + '" text-anchor="middle" direction="' + (rtl ? "rtl" : "ltr") + '" fill="#eaf4ff" font-size="10.5" font-weight="700">' + an.text + "</text>";
    });
  }
  out += "</svg>";
  return out;
}
function chartLegendHTML(sc) {
  let chips = '<span class="lg-chip"><i style="background:#5aa9ff"></i>EMA 9</span>';
  if (sc.vwapAnchors) chips += '<span class="lg-chip"><i style="background:#f5c451"></i>VWAP</span>';
  (sc.levels || []).forEach((lv) => { chips += '<span class="lg-chip"><i class="dash" style="background:' + (lv.color || "#f5c451") + '"></i>' + lv.label + "</span>"; });
  return '<div class="chart-legend">' + chips + "</div>";
}
const MOCK_BY_ID = { vwap: "vwap-bounce", breakretest: "break-retest", falsebreak: "false-break", fomo: "fomo-run", offering: "offering", "hod-break": "hod-break" };
function mountMockCharts(root) {
  $$("[data-mock]", root).forEach((el) => {
    const id = MOCK_BY_ID[el.dataset.mock]; const sc = id ? getScenario(id) : null; if (!sc) return;
    el.innerHTML = chartLegendHTML(sc) + '<div class="chart-wrap">' + chartSVG(sc, sc.closes.length, {}) + "</div>";
  });
}

/* =========================================================
   MARKET STATUS
   ========================================================= */
function marketStatus() {
  const now = new Date(); const parts = {};
  new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).forEach((p) => { parts[p.type] = p.value; });
  const hour = parseInt(parts.hour, 10) % 24, minute = parseInt(parts.minute, 10), mins = hour * 60 + minute, day = parts.weekday;
  let sess = "closed";
  if (!["Sat", "Sun"].includes(day)) { if (mins >= 240 && mins < 570) sess = "pre"; else if (mins >= 570 && mins < 960) sess = "regular"; else if (mins >= 960 && mins < 1200) sess = "after"; }
  const nyTime = String(hour).padStart(2, "0") + ":" + String(minute).padStart(2, "0");
  const cairoTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now);
  const map = {
    pre: { label: T("ما قبل الافتتاح Pre-Market", "Pre-Market"), cls: "pre", note: T("الجلسة الرسمية تبدأ 9:30 ص نيويورك (4:30 م القاهرة شتاءً).", "The regular session opens 9:30 am NY (4:30 pm Cairo in winter).") },
    regular: { label: T("الجلسة الرسمية مفتوحة 🟢", "Regular session open 🟢"), cls: "regular", note: T("9:30 ص – 4:00 م نيويورك (4:30 م – 11:00 م القاهرة شتاءً).", "9:30 am – 4:00 pm NY (4:30 pm – 11:00 pm Cairo in winter).") },
    after: { label: T("بعد الإغلاق After-Hours", "After-Hours"), cls: "after", note: T("السيولة عادة أقل والمخاطر أعلى. الجلسة الرسمية انتهت.", "Liquidity is usually thinner and risk higher. The regular session has ended.") },
    closed: { label: T("السوق مغلق الآن", "Market closed"), cls: "closed", note: T("السوق الأمريكي يفتح من الاثنين للجمعة. في العطلات الرسمية يكون مغلقًا.", "The US market is open Monday–Friday and closed on US holidays.") }
  };
  return { sess: map[sess], nyTime, cairoTime };
}

/* =========================================================
   NAVIGATION
   ========================================================= */
const NAV = [
  { groupAr: "تعلّم", groupEn: "Learn", items: [
    { view: "home", ar: "الرئيسية", en: "Home", icon: "🏠" },
    { view: "learn", ar: "مسار التعلّم", en: "Learning Path", icon: "📚" },
    { view: "summaries", ar: "دليل الهايبر", en: "Hyper Guide", icon: "⚡" },
    { view: "tutor", ar: "مساعد الدروس", en: "Lesson Tutor", icon: "🧠" },
    { view: "videos", ar: "دروس الفيديو", en: "Video Lessons", icon: "🎬" },
    { view: "glossary", ar: "المصطلحات", en: "Glossary", icon: "📖" }
  ]},
  { groupAr: "تدرّب", groupEn: "Practice", items: [
    { view: "scanner", ar: "صائد الفرص", en: "Opportunity Hunter", icon: "🔎" },
    { view: "scenarios", ar: "محاكي الشارت", en: "Chart Scenarios", icon: "📈" },
    { view: "orderflow", ar: "قراءة الأوامر", en: "Order Flow", icon: "📊" },
    { view: "lab", ar: "مختبر الأداء", en: "Stats Lab", icon: "🧪" },
    { view: "sim", ar: "محاكي الصفقة", en: "Trade Simulator", icon: "🎮" },
    { view: "desk", ar: "مكتب التداول", en: "Trading Desk", icon: "💹" },
    { view: "setup", ar: "تجهيز المنصة", en: "Platform Setup", icon: "🖥️" }
  ]},
  { groupAr: "الأدوات", groupEn: "Toolkit", items: [
    { view: "risk", ar: "حاسبة المخاطر", en: "Risk Calculator", icon: "🧮" },
    { view: "cost", ar: "حاسبة التكاليف والتعادل", en: "Costs & Break-even", icon: "🧾" },
    { view: "scaleout", ar: "مخطط الخروج الجزئي", en: "Scale-out Planner", icon: "🪜" },
    { view: "analyzer", ar: "محلل الأسهم", en: "Stock Analyzer", icon: "🔬" },
    { view: "opensource", ar: "أدوات مفتوحة المصدر", en: "Open-source Tools", icon: "🧰" }
  ]},
  { groupAr: "اختبر نفسك", groupEn: "Test Yourself", items: [
    { view: "exam", ar: "الاختبار النهائي", en: "Final Exam", icon: "🏆" },
    { view: "faq", ar: "أسئلة المجتمع", en: "Community FAQ", icon: "💬" },
    { view: "refs", ar: "المراجع والمصادر", en: "References", icon: "📚" }
  ]}
];
function renderNav() {
  const w = $("#navRoot");
  w.innerHTML = NAV.map((g) =>
    '<div class="nav-group"><div class="nav-group-title">' + T(g.groupAr, g.groupEn) + "</div>" +
    g.items.map((it) => '<button class="nav-item" type="button" data-action="nav" data-view="' + it.view + '"><span class="ni-icon">' + it.icon + '</span><span class="ni-label">' + T(it.ar, it.en) + '</span><span class="ni-badge" data-badge="' + it.view + '"></span></button>').join("") +
    "</div>"
  ).join("");
  updateNavBadges();
  const toggle = $("#langToggle"); if (toggle) { toggle.textContent = T("English", "العربية"); toggle.title = T("Switch to English", "التبديل للعربية"); toggle.setAttribute("aria-label", toggle.title); }
}
function toggleLang() {
  ui.lang = ui.lang === "en" ? "ar" : "en";
  try { localStorage.setItem(LANG_KEY, ui.lang); } catch (e) { /* ignore */ }
  ui.glossary = { q: "", cat: T("الكل", "All") };
  ui.tutorQuery = "";
  ui.videoFilter = "all";
  $("#modalRoot").innerHTML = ""; document.body.classList.remove("modal-open");
  applyLangAttrs(); applyStaticI18n(); renderNav(); render();
  showToast(T("تم التبديل إلى العربية", "Switched to English"));
}
function updateNavBadges() {
  const s = computeStats();
  const set = (view, txt) => { const el = $('[data-badge="' + view + '"]'); if (el) el.textContent = txt || ""; };
  set("learn", s.doneLessons + "/" + s.totalLessons);
  set("scanner", s.scannerDone + "/" + s.scannerTotal);
  set("scenarios", s.scenariosDone + "/" + s.scenariosTotal);
  set("orderflow", s.tapeDone + "/" + s.tapeTotal);
  set("desk", state.desk && state.desk.clean ? "✓" : "");
  set("setup", s.setupDone ? s.setupDone + "/" + s.setupTotal : "");
  set("exam", s.examPct ? s.examPct + "%" : "");
}

function navigate(view) { if (location.hash === "#" + view) render(); else location.hash = view; }
function closeSidebar() { document.body.classList.remove("nav-open"); }

function applyLangAttrs() {
  document.documentElement.lang = ui.lang;
  document.documentElement.dir = ui.lang === "en" ? "ltr" : "rtl";
  document.title = T("سكالب أكاديمي | تعلّم السكالبينج بالممارسة", "Scalp Academy | Learn Scalping by Doing");
}
function applyStaticI18n() {
  const set = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
  set("#brandName", T("سكالب أكاديمي", "Scalp Academy"));
  set("#brandTag", T("تعلّم بالممارسة", "Learn by doing"));
  set("#discTitle", T("⚠️ تنبيه", "⚠️ Disclaimer"));
  set("#discBody", T("محتوى تعليمي فقط — ليس نصيحة مالية ولا توصية شراء أو بيع. التداول ينطوي على مخاطر عالية.", "Educational content only — not financial advice or a buy/sell recommendation. Trading carries high risk."));
  set("#resetBtn", T("↺ إعادة تعيين التقدم", "↺ Reset progress"));
  set("#footNote", T("سكالب أكاديمي · محتوى تعليمي مستوحى من أسئلة مجتمع Calm Capital ومصادر عامة — الروابط والمحتوى ملك أصحابها. النسخة 3.3 — عربي / English.", "Scalp Academy · Educational content inspired by the Calm Capital community FAQ and public sources — links and original content belong to their owners. v3.3 — Arabic / English."));
  const mb = $("#menuBtn"); if (mb) mb.setAttribute("aria-label", T("القائمة", "Menu"));
}

function render() {
  clearInterval(clockTimer); clockTimer = null;
  if (typeof termStop === "function") termStop();
  const view = VIEWS[ui.view] ? ui.view : "home"; ui.view = view;
  const def = VIEWS[view];
  $$(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.view === (view === "module" ? "learn" : view)));
  $("#viewTitle").textContent = def.title();
  const viewEl = $("#view"); viewEl.innerHTML = def.render(); window.scrollTo({ top: 0, behavior: "auto" });
  if (def.init) def.init();
  updateTopbarStats(); updateNavBadges(); closeSidebar();
}

/* ---------------- Modal helpers ---------------- */
function modalShell(inner, size) { return '<div class="modal-overlay" data-action="overlay-close"><div class="modal ' + (size || "modal-md") + '" role="dialog" aria-modal="true">' + inner + "</div></div>"; }
function openModal(inner, size) { $("#modalRoot").innerHTML = modalShell(inner, size); document.body.classList.add("modal-open"); mountMockCharts($("#modalRoot")); }
function closeModal(rerender) { $("#modalRoot").innerHTML = ""; document.body.classList.remove("modal-open"); if (rerender !== false) render(); }
function refreshModal(inner, size, scrollToBottom) {
  const prev = $("#modalRoot .modal"); const sc = prev ? prev.scrollTop : 0;
  $("#modalRoot").innerHTML = modalShell(inner, size);
  const m = $("#modalRoot .modal"); if (m) m.scrollTop = scrollToBottom ? m.scrollHeight : sc;
  mountMockCharts($("#modalRoot"));
}
