/* =========================================================
   Final exam view + VIEWS registry + event wiring + boot
   ========================================================= */

function renderExam() {
  const Q = getExam(); const total = Q.length; const best = state.examBest || 0; const E = ui.exam;
  const head = (title) => '<section class="page-head"><div><span class="pill soft">' + T("🏆 الاختبار النهائي", "🏆 Final Exam") + "</span><h1>" + title + "</h1></div></section>";
  if (!E) {
    return '<section class="page-head"><div><span class="pill soft">' + T("🏆 الاختبار النهائي", "🏆 Final Exam") + "</span><h1>" + T("اختبر نفسك قبل ما تفتح حساب الديمو", "Test yourself before you open a demo account") + "</h1><p>" + T(total + " سؤال على كل ما تعلمته: الأساسيات، الفلتر، الشارت، تدفق الأوامر، إدارة المخاطر، المنصة، والوحدات المتقدمة (مايكروستراكتشر، أنماط، احتمالات، تنفيذ). مش لازم تحفظ — محتاج تفهم.", total + " questions covering everything: basics, filters, charts, order flow, risk management, platform setup and the advanced modules (microstructure, patterns, probability, execution). No memorising — understanding is what counts.") + '</p></div><div class="mini-score"><b>' + best + '%</b><span>' + T("أفضل نتيجة", "Best score") + "</span></div></section>" +
      '<article class="card exam-intro"><div class="exam-badge">🏆</div><h2>' + (best >= 70 ? T("🎉 عندك أفضل نتيجة " + best + "% — تقدر تعيد للتحسين", "🎉 Your best score is " + best + "% — retake to improve") : T("جاهز للتحدي؟", "Ready for the challenge?")) + '</h2><ul class="lesson-list"><li>' + T(total + " سؤال اختيار من متعدد، كل سؤال له شرح للإجابة بعد الاختيار.", total + " multiple-choice questions; every answer comes with an explanation.") + "</li><li>" + T("تحتاج <b>70%</b> عشان تنجح، و<b>90%</b> تفتحلك XP إضافي.", "You need <b>70%</b> to pass, and <b>90%</b> unlocks bonus XP.") + "</li><li>" + T("الأسئلة ثابتة الترتيب، والمحاولات غير محدودة.", "Questions are in a fixed order and attempts are unlimited.") + '</li></ul><button class="btn primary lg" type="button" data-action="exam-start">' + T("ابدأ الاختبار ←", "Start exam →") + "</button></article>";
  }
  if (E.stage === "result") {
    const score = E.answers.reduce((n, a, i) => n + (a === Q[i].a ? 1 : 0), 0); const pct = Math.round((score / total) * 100); const passed = pct >= 70;
    const msg = pct >= 90 ? T("🌟 ممتاز! فهمك قوي جدًا", "🌟 Excellent! Your understanding is strong") : pct >= 70 ? T("🎉 ناجح! محتاج تراجع نقاط بسيطة", "🎉 Passed! A few points to review") : T("📚 محتاج تراجع الدروس وتعيد", "📚 Review the lessons and retake");
    const review = Q.map((q, i) => { const ok = E.answers[i] === q.a; return '<details class="rev-item ' + (ok ? "ok" : "bad") + '"><summary><span>' + (ok ? "✅" : "❌") + "</span><span>" + q.q + '</span></summary><div class="rev-body"><div>' + T("إجابتك: ", "Your answer: ") + q.options[E.answers[i]] + "</div>" + (!ok ? '<div class="right">' + T("الصحيح: ", "Correct: ") + q.options[q.a] + "</div>" : "") + "<p>" + q.why + "</p></div></details>"; }).join("");
    return head(msg) + '<article class="card summary-card"><div class="summary-hero"><div class="score-ring" style="--p:' + pct + '"><div><b>' + pct + '%</b><small>' + score + " / " + total + '</small></div></div><div><h2>' + (passed ? T("🎉 نجحت في الاختبار!", "🎉 You passed the exam!") : T("لسه محتاج مراجعة", "A bit more review needed")) + "</h2><p>" + (passed ? T("أفضل نتيجة ليك: " + (state.examBest || pct) + "%. دلوقتي تقدر تدخل على محاكي الصفقة ومختبر الأداء وتتدرب على القرارات على حساب ورقي.", "Your best score: " + (state.examBest || pct) + "%. Now head to the Trade Simulator and Stats Lab to practise decisions on a paper account.") : T("راجع الدروس اللي غلطت فيها وجرب تاني — المحاولة مش محدودة. الإعادة جزء من التعلم.", "Review the lessons you missed and retry — attempts are unlimited. Retaking is part of learning.")) + '</p></div></div>' +
      '<h3 class="review-title">' + T("📝 مراجعة الإجابات", "📝 Answer review") + '</h3><div class="exam-review">' + review + '</div>' +
      '<div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="exam-restart">' + T("🔁 إعادة الاختبار", "🔁 Retake exam") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="sim">' + T("🎮 محاكي الصفقة", "🎮 Trade Simulator") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="learn">' + T("📚 راجع الدروس", "📚 Review lessons") + "</button></div></article>";
  }
  const i = E.idx; const q = Q[i]; const sel = E.selected;
  return head(T("سؤال", "Question") + " " + (i + 1) + " " + T("من", "of") + " " + total) +
    '<div class="quiz-progress big"><div style="width:' + Math.round((i / total) * 100) + '%"></div></div>' +
    '<article class="card exam-card"><p class="quiz-q">' + q.q + '</p><div class="check-options">' + q.options.map((o, oi) => { let cls = ""; if (sel != null) cls = oi === q.a ? "correct" : (sel === oi ? "wrong" : ""); return '<button class="opt-btn ' + cls + '" type="button" data-action="exam-option" data-idx="' + oi + '"' + (sel != null ? " disabled" : "") + ">" + String.fromCharCode(65 + oi) + ". " + o + "</button>"; }).join("") + "</div>" +
    (sel != null ? '<div class="feedback ' + (sel === q.a ? "ok" : "danger") + '">' + (sel === q.a ? "<b>" + T("✅ صح! ", "✅ Correct! ") + "</b>" : "<b>" + T("❌ للإجابة الصحيحة: ", "❌ Correct answer: ") + "</b>") + q.why + '</div><div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="exam-next">' + (i + 1 < total ? T("السؤال التالي ←", "Next question →") : T("عرض النتيجة 🏁", "Show result 🏁")) + "</button></div>" : "") + "</article>";
}

/* =========================================================
   VIEWS registry
   ========================================================= */
const VIEWS = {
  home: { title: () => T("الرئيسية", "Home"), render: renderHome, init: () => { clockTimer = setInterval(updateClockUI, 20000); } },
  learn: { title: () => T("مسار التعلّم", "Learning Path"), render: renderLearn },
  tutor: { title: () => T("مساعد الدروس", "Lesson Tutor"), render: renderTutor },
  summaries: { title: () => T("دليل الهايبر سكالبينج", "Hyper Scalping Guide"), render: renderSummaries },
  module: { title: () => T("الوحدة", "Module"), render: renderModule },
  videos: { title: () => T("دروس الفيديو", "Video Lessons"), render: renderVideos },
  glossary: { title: () => T("المصطلحات", "Glossary"), render: renderGlossary },
  scanner: { title: () => T("صائد الفرص", "Opportunity Hunter"), render: renderScanner },
  scenarios: { title: () => T("محاكي الشارت", "Chart Scenarios"), render: renderScenarios },
  orderflow: { title: () => T("قراءة الأوامر", "Order Flow"), render: renderOrderFlow },
  risk: { title: () => T("حاسبة المخاطر", "Risk Calculator"), render: renderRisk, init: calcRisk },
  cost: { title: () => T("حاسبة التكاليف والتعادل", "Costs & Break-even"), render: renderCost, init: calcCost },
  scaleout: { title: () => T("مخطط الخروج الجزئي", "Scale-out Planner"), render: renderScaleout, init: calcScaleout },
  analyzer: { title: () => T("محلل الأسهم", "Stock Analyzer"), render: renderAnalyzer },
  opensource: { title: () => T("أدوات مفتوحة المصدر", "Open-source Tools"), render: renderOpenSource },
  lab: { title: () => T("مختبر الأداء", "Stats Lab"), render: renderLab, init: calcLab },
  sim: { title: () => T("محاكي الصفقة", "Trade Simulator"), render: renderSim },
  desk: { title: () => T("مكتب التداول", "Trading Desk"), render: renderDesk, init: termInit },
  setup: { title: () => T("تجهيز المنصة", "Platform Setup"), render: renderSetup, init: updateBracketOutput },
  exam: { title: () => T("الاختبار النهائي", "Final Exam"), render: renderExam },
  faq: { title: () => T("أسئلة المجتمع", "Community FAQ"), render: renderFAQ },
  refs: { title: () => T("المراجع والمصادر", "References"), render: renderRefs }
};

function prepareViewState(view) {
  if (view === "scanner") { const sc = getScanner(); const f = scannerFirstUnsolved(); ui.scanIdx = f === -1 ? sc.length : f; }
  if (view === "orderflow") { const rounds = getTape(); const f = rounds.findIndex((t) => !(state.tape[t.id] && state.tape[t.id].solved)); ui.tapeIdx = f === -1 ? rounds.length : f; ui.tapeWrong = null; }
  if (view === "scenarios") ui.scenario = null;
  if (view === "glossary") { if (!ui.glossary.cat || !glossaryCategories().includes(ui.glossary.cat)) ui.glossary.cat = glossaryAllCat(); }
  if (view === "exam" && ui.exam && ui.exam.stage === "playing") ui.exam = null;
  if (view === "desk" && !ui.desk) ui.desk = termNewDesk();
  if (view === "summaries") {
    const topics = getTopics();
    if (!topics.some((t) => t.id === ui.topic)) ui.topic = topics[0].id;
    const hsL = getHSLayout();
    if (!hsL.panels[ui.layoutPanel]) ui.layoutPanel = "watch";
  }
  if (view === "learn" || view === "home") { /* no state reset */ }
}
function enterView(view) {
  prepareViewState(view);
  if (location.hash === "#" + view) { ui.view = view; render(); } else { location.hash = view; }
}

/* =========================================================
   ACTIONS
   ========================================================= */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]"); if (!el) return;
  const action = el.dataset.action;

  if (action === "overlay-close") { if (e.target === el) closeModal(); return; }
  if (action === "close-modal") { closeModal(); return; }
  if (action === "lang-toggle") { toggleLang(); return; }
  if (action === "nav") { closeModal(false); enterView(el.dataset.view); return; }
  if (action === "open-module") { ui.moduleId = el.dataset.module; ui.view = "module"; closeModal(false); render(); return; }
  if (action === "open-lesson") { openLesson(el.dataset.module, el.dataset.lesson); return; }
  if (action === "go-lesson") { ui.lesson = { moduleId: el.dataset.module, lessonId: el.dataset.lesson, selected: null, correct: false }; openModal(lessonModalHTML(), "modal-lg"); return; }

  /* v3.2: Hyper Scalping guide + interactive layout */
  if (action === "topic-select") {
    ui.topic = el.dataset.topic || "overview"; ui.layoutPanel = "watch"; closeModal(false);
    if (location.hash === "#summaries") { ui.view = "summaries"; render(); if (typeof hsScrollTop === "function") hsScrollTop(); } else { location.hash = "summaries"; }
    return;
  }
  if (action === "topic-prev" || action === "topic-next") {
    const topics = getTopics(); let i = topics.findIndex((t) => t.id === ui.topic); if (i < 0) i = 0;
    i = action === "topic-next" ? (i + 1) % topics.length : (i - 1 + topics.length) % topics.length;
    ui.topic = topics[i].id; ui.layoutPanel = "watch"; render(); if (typeof hsScrollTop === "function") hsScrollTop(); return;
  }
  if (action === "hs-panel") { ui.layoutPanel = el.dataset.panel || "watch"; if (typeof updateLayoutPanel === "function") updateLayoutPanel(); return; }
  if (action === "hs-tick") { const on = el.classList.toggle("on"); el.setAttribute("aria-pressed", on ? "true" : "false"); return; }
  if (action === "print-page") { window.print(); return; }
  if (action === "summary-lesson") { openLesson(el.dataset.module, el.dataset.lesson); ui.view = "summaries"; return; }
  if (action === "check-option") {
    const L = ui.lesson; if (!L) return; const mod = getModule(L.moduleId); const lesson = getLesson(mod, L.lessonId); const idx = +el.dataset.idx;
    if (idx === lesson.check.a) {
      if (!state.lessons[lesson.id]) { state.lessons[lesson.id] = true; persist(); updateTopbarStats(); updateNavBadges(); showToast(T("🎉 أحسنت! أكملت درس: ", "🎉 Well done! Completed lesson: ") + lesson.title); burstConfetti(); }
      L.selected = idx; L.correct = true; refreshLessonModal(true);
    } else { L.selected = idx; L.correct = false; refreshLessonModal(false); }
    return;
  }
  if (action === "lesson-next") {
    const L = ui.lesson; if (!L) return; const mod = getModule(L.moduleId); const idx = mod.lessons.findIndex((l) => l.id === L.lessonId); const next = mod.lessons[idx + 1];
    if (next) { ui.lesson = { moduleId: mod.id, lessonId: next.id, selected: null, correct: false }; refreshModal(lessonModalHTML(), "modal-lg", false); const m = $("#modalRoot .modal"); if (m) m.scrollTop = 0; }
    return;
  }
  if (action === "open-quiz") { ui.quiz = { moduleId: el.dataset.module, idx: 0, selected: null, answers: [], finished: false }; openModal(quizModalHTML(), "modal-md"); return; }
  if (action === "quiz-option") { const Q = ui.quiz; if (!Q || Q.selected != null) return; Q.selected = +el.dataset.idx; Q.answers[Q.idx] = Q.selected; refreshModal(quizModalHTML(), "modal-md", false); return; }
  if (action === "quiz-next") {
    const Q = ui.quiz; if (!Q) return; const mod = getModule(Q.moduleId);
    if (Q.idx + 1 < mod.quiz.length) { Q.idx++; Q.selected = null; refreshModal(quizModalHTML(), "modal-md", false); const m = $("#modalRoot .modal"); if (m) m.scrollTop = 0; }
    else {
      Q.finished = true; const score = Q.answers.reduce((n, a, i) => n + (a === mod.quiz[i].a ? 1 : 0), 0); const prev = state.quizBest[mod.id]; const best = Math.max(prev || 0, score);
      state.quizBest[mod.id] = best; persist(); updateTopbarStats(); updateNavBadges();
      if (score >= passMark(mod) && (!prev || score > prev)) { showToast(T("🎉 نجحت في اختبار: ", "🎉 Passed the quiz: ") + mod.title); burstConfetti(); }
      refreshModal(quizModalHTML(), "modal-md", false); const m = $("#modalRoot .modal"); if (m) m.scrollTop = 0;
    }
    return;
  }
  if (action === "quiz-retry") { const Q = ui.quiz; if (!Q) return; ui.quiz = { moduleId: Q.moduleId, idx: 0, selected: null, answers: [], finished: false }; refreshModal(quizModalHTML(), "modal-md", false); const m = $("#modalRoot .modal"); if (m) m.scrollTop = 0; return; }
  if (action === "video-filter") { ui.videoFilter = el.dataset.filter; render(); return; }
  if (action === "glossary-cat") { ui.glossary.cat = el.dataset.cat; render(); return; }

  /* scanner */
  if (action === "scanner-choice") { const sc = getScanner(); const stock = sc[ui.scanIdx]; if (!stock) return; const choice = el.dataset.choice; state.scanner[stock.ticker] = { choice, correct: choice === stock.verdict }; persist(); updateTopbarStats(); updateNavBadges(); render(); return; }
  if (action === "scanner-next") { const sc = getScanner(); const next = scannerFirstUnsolved(); ui.scanIdx = next === -1 ? sc.length : next; render(); return; }
  if (action === "scanner-restart") { state.scanner = {}; persist(); ui.scanIdx = 0; updateTopbarStats(); updateNavBadges(); render(); return; }

  /* scenarios */
  if (action === "scenario-open") { ui.scenario = { id: el.dataset.id, selected: null, revealed: false }; ui.view = "scenarios"; render(); return; }
  if (action === "scenario-back") { ui.scenario = null; render(); return; }
  if (action === "scenario-option") {
    const S = ui.scenario; if (!S || S.revealed) return; const idx = +el.dataset.idx; const sc = getScenario(S.id); S.selected = idx; S.revealed = true;
    if (sc.options[idx].ok) { const first = !state.scenarios[sc.id]; state.scenarios[sc.id] = true; persist(); updateTopbarStats(); updateNavBadges(); if (first) { showToast(T("🎯 قرار صحيح! ", "🎯 Correct decision! ") + sc.title); burstConfetti(); } }
    render(); return;
  }
  if (action === "scenario-retry") { const S = ui.scenario; if (S) { S.selected = null; S.revealed = false; } render(); return; }
  if (action === "scenario-next") { const list = getScenarios(); const idx = list.findIndex((s) => s.id === el.dataset.id); if (idx + 1 < list.length) ui.scenario = { id: list[idx + 1].id, selected: null, revealed: false }; else ui.scenario = null; render(); return; }

  /* order flow */
  if (action === "tape-choice") {
    const rounds = getTape(); if (ui.tapeIdx >= rounds.length) return; const r = rounds[ui.tapeIdx]; const idx = +el.dataset.idx;
    if (r.options[idx].ok) { state.tape[r.id] = { solved: true, choice: idx }; ui.tapeWrong = null; persist(); updateTopbarStats(); updateNavBadges(); showToast(T("✅ قراءة صحيحة: ", "✅ Correct read: ") + r.title); burstConfetti(); render(); }
    else { ui.tapeWrong = idx; render(); }
    return;
  }
  if (action === "tape-next") { ui.tapeIdx++; ui.tapeWrong = null; render(); return; }
  if (action === "tape-restart") { state.tape = {}; persist(); ui.tapeIdx = 0; ui.tapeWrong = null; updateTopbarStats(); updateNavBadges(); render(); return; }

  /* risk & lab presets */
  if (action === "risk-preset") { const p = riskPresets()[+el.dataset.idx]; if (!p) return; const set = (id, v) => { const inp = $(id); if (inp) inp.value = v; }; set("#rkAcc", p.acc); set("#rkPct", p.pct); set("#rkEntry", p.entry); set("#rkStop", p.stop); set("#rkTarget", p.target); set("#rkDaily", p.daily); calcRisk(); return; }
  if (action === "lab-preset") { const p = labPresets()[+el.dataset.idx]; if (!p) return; const set = (id, v) => { const inp = $(id); if (inp) inp.value = v; }; set("#labWin", p.win); set("#labWinR", p.winR); set("#labLossR", p.lossR); set("#labRisk", p.risk); set("#labN", p.n); set("#labRuin", p.ruin); set("#labAcc", p.acc); calcLab(); return; }

  /* toolkit: costs, scale-out, analyzer, open-source */
  if (action === "cost-preset") { const p = costPresets()[+el.dataset.idx]; if (!p) return; const set = (id, v) => { const inp = $(id); if (inp) inp.value = v; }; set("#costShares", p.shares); set("#costComm", p.comm); set("#costMin", p.min); set("#costSlip", p.slip); set("#costEntry", p.entry); set("#costExit", p.exit); ui.costSide = p.side === "short" ? "short" : "long"; syncCostSide(); calcCost(); return; }
  if (action === "cost-side") { ui.costSide = el.dataset.side === "short" ? "short" : "long"; syncCostSide(); calcCost(); return; }
  if (action === "scale-preset") {
    const p = scalePresets()[+el.dataset.idx]; if (!p) return; const set = (id, v) => { const inp = $(id); if (inp) inp.value = v; };
    set("#soShares", p.shares); set("#soEntry", p.entry); set("#soStop", p.stop); set("#soT3", p.t3); set("#soT1", p.t1); set("#soT1Pct", p.p1); set("#soT2", p.t2); set("#soT2Pct", p.p2);
    ui.scaleBE = !!p.be; calcScaleout(); return;
  }
  if (action === "scale-be") { ui.scaleBE = !ui.scaleBE; calcScaleout(); return; }
  if (action === "analyzer-go" || action === "analyzer-retry") { analyzerGo(); return; }
  if (action === "analyzer-quick") { analyzerQuick(el.dataset.sym); return; }
  if (action === "analyzer-demo") { analyzerDemo(); return; }
  if (action === "analyzer-snap") { analyzerSnapshot(el.dataset.sym); return; }
  if (action === "ai-run") { runAI(); return; }
  if (action === "ai-copy") { aiCopy(); return; }
  if (action === "ai-clear") { aiClear(); return; }
  if (action === "os-filter") { ui.osCat = el.dataset.cat || "all"; render(); return; }

  /* trading desk */
  if (action.indexOf("desk-") === 0) { termAction(action, el); return; }

  /* simulator */
  if (action === "sim-setrisk") { const r = parseFloat(el.dataset.risk); if (!ui.sim) ui.sim = { stage: "intro", risk: r }; else ui.sim.risk = r; render(); return; }
  if (action === "sim-start") { initSim(ui.sim && ui.sim.risk ? ui.sim.risk : 0.5); render(); return; }
  if (action === "sim-restart-intro") { ui.sim = { stage: "intro", risk: (ui.sim && ui.sim.risk) || 0.5 }; render(); return; }
  if (action === "sim-choose") {
    const S = ui.sim; if (!S || S.stage !== "playing") return; const sc = getScenario(S.order[S.idx]); const choice = el.dataset.choice; const trade = simulateTrade(sc, S.risk, S.balance);
    let pnl = 0; if (choice === "enter" && trade.valid) pnl = trade.pnl; S.balance += pnl;
    S.log.push({ id: sc.id, choice, pnl: choice === "enter" && trade.valid ? trade.pnl : 0, ruleOk: choice === "enter" ? !!SIM_GOOD_ENTER[sc.id] : !SIM_GOOD_ENTER[sc.id] });
    S.current = { choice, trade }; S.stage = "feedback"; render(); return;
  }
  if (action === "sim-next") { const S = ui.sim; if (!S) return; if (S.idx + 1 < S.order.length) { S.idx++; S.stage = "playing"; S.current = null; render(); } else { S.stage = "done"; render(); } return; }

  /* exam */
  if (action === "exam-start") { ui.exam = { stage: "playing", idx: 0, answers: [], selected: null }; ui.view = "exam"; render(); return; }
  if (action === "exam-option") { const E = ui.exam; if (!E || E.selected != null) return; E.selected = +el.dataset.idx; E.answers[E.idx] = E.selected; render(); return; }
  if (action === "exam-next") {
    const E = ui.exam; if (!E) return; const Q = getExam();
    if (E.idx + 1 < Q.length) { E.idx++; E.selected = null; render(); }
    else { E.stage = "result"; const score = E.answers.reduce((n, a, i) => n + (a === Q[i].a ? 1 : 0), 0); const pct = Math.round((score / Q.length) * 100); if (pct > (state.examBest || 0)) state.examBest = pct; persist(); updateTopbarStats(); updateNavBadges(); render(); if (pct >= 70) { burstConfetti(); showToast(T("🏆 نتيجة الاختبار: ", "🏆 Exam score: ") + pct + "%"); } }
    return;
  }
  if (action === "exam-restart") { ui.exam = { stage: "playing", idx: 0, answers: [], selected: null }; render(); return; }

  if (action === "reset-progress") {
    const msg = T("هل أنت متأكد إنك عايز تمسح كل تقدمك (الدروس، الاختبارات، التحديات، تجهيز المنصة)؟ الخطوة دي لا يمكن التراجع عنها.", "Are you sure you want to erase all progress (lessons, quizzes, challenges, platform setup)? This cannot be undone.");
    if (confirm(msg)) {
      termStop(); ui.lesson = null; ui.quiz = null; ui.scenario = null; ui.sim = null; ui.exam = null; ui.scanIdx = 0; ui.tapeIdx = 0; ui.tapeWrong = null; ui.desk = null;
      ui.costSide = "long"; ui.scaleBE = true; ui.osCat = "all"; ui.topic = "overview"; ui.layoutPanel = "watch";
      ui.analyzer = { status: "idle", symbol: "", source: "", data: null, error: "", errKind: "", errArg: "", fallback: false, reqId: (ui.analyzer.reqId || 0) + 1, queryInput: "SOUN", ai: { provider: "openrouter", model: "", key: "", base: "", busy: false, output: "", error: "", meta: "" } };
      state = freshState(); persist();
      closeModal(false); updateTopbarStats(); updateNavBadges(); enterView("home"); showToast(T("تم إعادة تعيين التقدم", "Progress reset"));
    }
    return;
  }
});

/* Inputs & changes */
document.addEventListener("input", (e) => {
  const t = e.target; const id = t.id;
  if (id === "glossarySearch") { ui.glossary.q = t.value; updateGlossaryGrid(); return; }
  if (id === "tutorSearch") { ui.tutorQuery = t.value; const results = $("#tutorResults"); if (results) results.innerHTML = tutorResultsHTML(); return; }
  if (["rkAcc", "rkPct", "rkEntry", "rkStop", "rkTarget", "rkDaily"].includes(id)) { calcRisk(); return; }
  if (["labWin", "labWinR", "labLossR", "labRisk", "labN", "labRuin", "labAcc"].includes(id)) { calcLab(); return; }
  if (["boShares", "boEntry", "boStop", "boTarget"].includes(id)) { updateBracketOutput(); return; }
  if (/^cost(Shares|Comm|Min|Slip|Entry|Exit)$/.test(id)) { calcCost(); return; }
  if (/^so(Shares|Entry|Stop|T3|T1|T1Pct|T2|T2Pct)$/.test(id)) { calcScaleout(); return; }
  if (id === "stockInput") { ui.analyzer.queryInput = t.value; return; }
  if (id === "aiModel") { ui.analyzer.ai.model = t.value.trim(); return; }
  if (id === "aiKey") { ui.analyzer.ai.key = t.value; return; }
  if (id === "aiBase") { ui.analyzer.ai.base = t.value.trim(); return; }
  if (typeof termInput === "function" && termInput(id, t.value)) return;
});
document.addEventListener("change", (e) => {
  const t = e.target;
  const cb = t.closest('[data-action="prep-check"]');
  if (cb) { const idx = +cb.dataset.idx; const today = localToday(); if (!state.checklist || state.checklist.date !== today) state.checklist = { date: today, items: {} }; state.checklist.items[idx] = cb.checked; persist(); updateChecklistUI(); return; }
  const sb = t.closest('[data-action="setup-check"]');
  if (sb) { toggleSetup(sb.dataset.id, sb.checked); return; }
  const id = t.id;
  if (["boShares", "boEntry", "boStop", "boTarget"].includes(id)) updateBracketOutput();
  if (["labWin", "labWinR", "labLossR", "labRisk", "labN", "labRuin", "labAcc"].includes(id)) calcLab();
  if (id === "aiProvider") {
    const ai = ui.analyzer.ai; const p = AI_PROVIDERS[t.value] ? t.value : "openrouter";
    ai.provider = p; ai.model = (AI_PROVIDERS[p] && AI_PROVIDERS[p].defaultModel) || ""; ai.key = ""; ai.error = ""; refreshAIPanel();
  }
});

/* Keyboard & sidebar */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { if ($("#modalRoot").innerHTML.trim()) closeModal(); closeSidebar(); return; }
  if (e.key === "Enter" || e.key === " ") {
    const zone = e.target && e.target.closest ? e.target.closest('[data-action="hs-panel"]') : null;
    if (zone) { e.preventDefault(); ui.layoutPanel = zone.dataset.panel || "watch"; if (typeof updateLayoutPanel === "function") updateLayoutPanel(); return; }
  }
  if (e.key === "Enter" && e.target && e.target.id === "stockInput") { e.preventDefault(); analyzerGo(); return; }
  if (typeof termHotkey === "function" && termHotkey(e)) e.preventDefault();
});
$("#menuBtn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
$("#navOverlay").addEventListener("click", () => closeSidebar());

window.addEventListener("hashchange", () => {
  const h = (location.hash || "#home").slice(1); if (VIEWS[h]) ui.view = h; else ui.view = "home";
  prepareViewState(ui.view); render();
  if (h === "summaries" && typeof hsScrollTop === "function") hsScrollTop();
});

/* Boot */
(function boot() {
  ui.glossary.cat = glossaryAllCat();
  applyLangAttrs(); applyStaticI18n(); renderNav();
  const h = (location.hash || "#home").slice(1); ui.view = VIEWS[h] ? h : "home";
  prepareViewState(ui.view); render();
})();
