/* =========================================================
   Study views: lessons & quizzes, home, learning path, module,
   videos, glossary, community FAQ, references.
   ========================================================= */

/* ---------------- Sections renderer ---------------- */
function renderSections(sections) {
  return (sections || []).map((s) => {
    if (s.t === "p") return "<p>" + s.x + "</p>";
    if (s.t === "h") return "<h4>" + s.x + "</h4>";
    if (s.t === "ul") return '<ul class="lesson-list">' + s.items.map((i) => "<li>" + i + "</li>").join("") + "</ul>";
    if (s.t === "kv") return '<div class="kv-grid">' + s.items.map((i) => '<div class="kv"><b>' + i.k + "</b><span>" + i.v + "</span></div>").join("") + "</div>";
    if (s.t === "steps") return '<ol class="steps-list">' + s.items.map((i) => "<li><b>" + i.title + ":</b> " + i.x + "</li>").join("") + "</ol>";
    if (s.t === "table") return '<div class="table-wrap"><table class="tbl"><thead><tr>' + s.head.map((h) => "<th>" + h + "</th>").join("") + "</tr></thead><tbody>" + s.rows.map((r) => "<tr>" + r.map((c) => "<td>" + c + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
    if (s.t === "call") { const ic = s.tone === "warn" ? "⚠️" : s.tone === "ok" ? "✅" : "💡"; return '<div class="callout ' + (s.tone || "info") + '"><div class="callout-title">' + ic + " " + s.title + '</div><p>' + s.x + "</p></div>"; }
    return "";
  }).join("");
}

/* ---------------- Lesson & quiz modals ---------------- */
const passMark = (mod) => Math.ceil(mod.quiz.length * 0.7);

function lessonFigureHTML(lesson) {
  const key = getFigureKey(lesson.id); const fig = key ? getFigure(key) : null;
  if (!fig) return "";
  return '<div class="fig-card"><div class="fig-head"><span>💡</span> ' + fig.title + "</div>" + fig.html + "</div>";
}

function lessonModalHTML() {
  const L = ui.lesson; const mod = getModule(L.moduleId); const lesson = getLesson(mod, L.lessonId);
  const idx = mod.lessons.findIndex((l) => l.id === L.lessonId);
  const isDone = !!state.lessons[lesson.id] || L.correct; const next = mod.lessons[idx + 1] || null; const sel = L.selected; const chk = lesson.check;
  let checkHTML = "";
  if (isDone) {
    checkHTML = '<div class="check-box done"><div class="check-head">' + T("✅ إجابة صحيحة", "✅ Correct answer") + "</div>" +
      '<p class="check-q">' + chk.q + "</p>" +
      '<div class="check-options">' + chk.options.map((o, i) => '<button class="opt-btn ' + (i === chk.a ? "correct" : (sel === i ? "wrong" : "")) + '" disabled>' + String.fromCharCode(65 + i) + ". " + o + "</button>").join("") + "</div>" +
      '<div class="feedback ok"><b>' + T("ليه؟", "Why:") + "</b> " + chk.why + "</div>" +
      '<div class="lesson-complete">' + T("🎉 درس مكتمل — محسوب ضمن تقدمك (+10 XP)", "🎉 Lesson complete — counted in your progress (+10 XP)") + "</div>" +
      '<div class="lesson-nav-btns">' + (next ? '<button class="btn primary" type="button" data-action="lesson-next">' + T("الدرس التالي ←", "Next lesson →") + "</button>" : '<button class="btn primary" type="button" data-action="open-quiz" data-module="' + mod.id + '">' + T("اختبار الوحدة ←", "Module quiz →") + "</button>") +
      '<button class="btn ghost" type="button" data-action="close-modal">' + T("العودة", "Back") + "</button></div></div>";
  } else {
    checkHTML = '<div class="check-box"><div class="check-head">' + T("🧩 تحقق سريع", "🧩 Quick check") + "</div>" +
      '<p class="check-q">' + chk.q + "</p>" +
      '<div class="check-options">' + chk.options.map((o, i) => '<button class="opt-btn ' + (sel === i ? "wrong" : "") + '" type="button" data-action="check-option" data-idx="' + i + '">' + String.fromCharCode(65 + i) + ". " + o + "</button>").join("") + "</div>" +
      (sel != null ? '<div class="feedback danger">' + T("❌ مش الاختيار الأفضل. راجع الدرس وجرب تاني.", "❌ Not the best answer. Review the lesson and try again.") + "</div>" : "") + "</div>";
  }
  return '<div class="lesson-modal"><div class="modal-head"><div class="mh-text"><span class="pill" style="--c:' + mod.color + '">' + mod.icon + " " + mod.title + '</span><h2>' + lesson.title + '</h2><div class="lesson-meta">⏱ ' + lesson.minutes + " " + T("دقائق", "min") + " · " + T("درس", "Lesson") + " " + (idx + 1) + " " + T("من", "of") + " " + mod.lessons.length + '</div></div><button class="icon-btn" type="button" data-action="close-modal" aria-label="' + T("إغلاق", "Close") + '">✕</button></div>' +
    '<div class="lesson-body">' + lessonFigureHTML(lesson) + renderSections(lesson.sections) + checkHTML + "</div></div>";
}
function openLesson(moduleId, lessonId) {
  ui.view = "module"; ui.moduleId = moduleId;
  ui.lesson = { moduleId, lessonId, selected: null, correct: false };
  openModal(lessonModalHTML(), "modal-lg");
}
function refreshLessonModal(scrollBottom) { refreshModal(lessonModalHTML(), "modal-lg", scrollBottom); }

function quizModalHTML() {
  const Q = ui.quiz; const mod = getModule(Q.moduleId); const total = mod.quiz.length;
  if (Q.finished) {
    const score = Q.answers.reduce((n, a, i) => n + (a === mod.quiz[i].a ? 1 : 0), 0); const pct = Math.round((score / total) * 100);
    const passed = score >= passMark(mod); const best = state.quizBest[mod.id] || 0;
    return '<div class="quiz-modal"><div class="modal-head"><div class="mh-text"><span class="pill" style="--c:' + mod.color + '">' + mod.icon + " " + T("اختبار الوحدة", "Module quiz") + '</span><h2>' + mod.title + '</h2></div><button class="icon-btn" type="button" data-action="close-modal">✕</button></div>' +
      '<div class="quiz-result ' + (passed ? "pass" : "fail") + '"><div class="score-ring" style="--p:' + pct + '"><div><b>' + pct + '%</b><small>' + score + " / " + total + "</small></div></div>" +
      "<h3>" + (passed ? T("🎉 ممتاز! نجحت في الاختبار", "🎉 Great! You passed the quiz") : T("محتاج مراجعة بسيطة", "A little review needed")) + "</h3>" +
      "<p>" + (passed ? T("اجتزت اختبار الوحدة. تقدر تنتقل للوحدة التالية أو تجرب تحسن نتيجتك.", "You passed. Move on to the next module or retry to improve your score.") : T("راجع دروس الوحدة تاني وجرب الاختبار من جديد — المحاولة مش محدودة.", "Review the module lessons and retry — attempts are unlimited.")) + "</p>" +
      '<small class="best-line">' + T("أفضل نتيجة: ", "Best score: ") + Math.round((best / total) * 100) + "%</small></div>" +
      '<div class="quiz-review">' + mod.quiz.map((q, i) => { const ok = Q.answers[i] === q.a; return '<div class="rev-item ' + (ok ? "ok" : "bad") + '"><div class="rev-q"><span>' + (ok ? "✅" : "❌") + "</span> " + q.q + '</div><div class="rev-a">' + T("إجابتك: ", "Your answer: ") + q.options[Q.answers[i]] + "</div>" + (!ok ? '<div class="rev-a right">' + T("الصحيح: ", "Correct: ") + q.options[q.a] + "</div>" : "") + '<div class="rev-why">' + q.why + "</div></div>"; }).join("") + "</div>" +
      '<div class="quiz-actions"><button class="btn primary" type="button" data-action="quiz-retry">' + T("🔁 إعادة الاختبار", "🔁 Retry quiz") + '</button><button class="btn ghost" type="button" data-action="close-modal">' + T("إغلاق", "Close") + "</button></div></div>";
  }
  const q = mod.quiz[Q.idx]; const sel = Q.selected;
  return '<div class="quiz-modal"><div class="modal-head"><div class="mh-text"><span class="pill" style="--c:' + mod.color + '">' + mod.icon + " " + T("اختبار الوحدة", "Module quiz") + '</span><h2>' + mod.title + '</h2><div class="lesson-meta">' + T("سؤال", "Question") + " " + (Q.idx + 1) + " " + T("من", "of") + " " + total + '</div></div><button class="icon-btn" type="button" data-action="close-modal">✕</button></div>' +
    '<div class="quiz-progress"><div style="width:' + Math.round((Q.idx / total) * 100) + '%"></div></div>' +
    '<div class="quiz-body"><p class="quiz-q">' + q.q + '</p><div class="check-options">' + q.options.map((o, i) => { let cls = ""; if (sel != null) cls = i === q.a ? "correct" : (sel === i ? "wrong" : ""); return '<button class="opt-btn ' + cls + '" type="button" data-action="quiz-option" data-idx="' + i + '"' + (sel != null ? " disabled" : "") + ">" + String.fromCharCode(65 + i) + ". " + o + "</button>"; }).join("") + "</div>" +
    (sel != null ? '<div class="feedback ' + (sel === q.a ? "ok" : "danger") + '">' + (sel === q.a ? "<b>" + T("✅ صح! ", "✅ Correct! ") + "</b>" : "<b>" + T("❌ للإجابة الصحيحة: ", "❌ Correct answer: ") + "</b>") + q.why + '</div><div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="quiz-next">' + (Q.idx + 1 < total ? T("السؤال التالي ←", "Next question →") : T("عرض النتيجة ←", "Show result →")) + "</button></div>" : "") + "</div></div>";
}
function openQuiz(moduleId) { ui.quiz = { moduleId, idx: 0, selected: null, answers: [], finished: false }; openModal(quizModalHTML(), "modal-md"); }

/* =========================================================
   HOME
   ========================================================= */
function checklistCardHTML() {
  const today = localToday();
  if (!state.checklist || state.checklist.date !== today) { state.checklist = { date: today, items: {} }; persist(); }
  const items = state.checklist.items || {}; const prep = getPrep(); const total = prep.length;
  const done = prep.filter((_, i) => items[i]).length; const pct = Math.round((done / total) * 100);
  return '<div class="card-head"><h3>' + T("📋 خطة ما قبل الجلسة", "📋 Pre-session checklist") + '</h3><span class="card-sub" id="prepCount">' + done + " / " + total + "</span></div>" +
    '<div class="prep-list">' + prep.map((t, i) => '<label class="prep-item ' + (items[i] ? "on" : "") + '"><input type="checkbox" data-action="prep-check" data-idx="' + i + '"' + (items[i] ? " checked" : "") + '><span class="prep-box"></span><span class="prep-text">' + t + "</span></label>").join("") + "</div>" +
    '<div class="prep-progress"><div class="xp-track"><div class="xp-fill" id="prepProgressFill" style="width:' + pct + '%"></div></div><span class="prep-hint" id="prepHint">' + (pct === 100 ? T("✅ جاهز للجلسة — التزم بالخطة!", "✅ Ready for the session — stick to the plan!") : T("كمّل التشيك ليست قبل ما تفتح الشارت", "Finish the checklist before you open the chart")) + "</span></div>";
}
function updateChecklistUI() {
  const items = state.checklist.items || {}; const prep = getPrep();
  const done = prep.filter((_, i) => items[i]).length; const pct = Math.round((done / prep.length) * 100);
  const fill = $("#prepProgressFill"), hint = $("#prepHint"), cnt = $("#prepCount");
  if (fill) fill.style.width = pct + "%"; if (cnt) cnt.textContent = done + " / " + prep.length;
  if (hint) hint.textContent = pct === 100 ? T("✅ جاهز للجلسة — التزم بالخطة!", "✅ Ready for the session — stick to the plan!") : T("كمّل التشيك ليست قبل ما تفتح الشارت", "Finish the checklist before you open the chart");
  $$('[data-action="prep-check"]').forEach((cb) => { const i = +cb.dataset.idx; cb.checked = !!items[i]; const lab = cb.closest(".prep-item"); if (lab) lab.classList.toggle("on", !!items[i]); });
}
function nextLessonInfo() {
  for (const m of getModules()) for (const l of m.lessons) if (!state.lessons[l.id]) return { mod: m, lesson: l };
  return null;
}
function renderHome() {
  const s = computeStats(); const next = nextLessonInfo();
  const tips = getTips(); const tip = tips[Math.floor(Date.now() / 86400000) % tips.length];
  const ms = marketStatus(); const d = new Date();
  const greeting = d.getHours() < 12 ? T("صباح الخير", "Good morning") : d.getHours() < 18 ? T("مساء الخير", "Good afternoon") : T("مساء الفل", "Good evening");

  const hero = '<section class="hero"><div class="hero-text">' +
    '<span class="pill soft">' + T("🎓 تعلّم بالممارسة — مش مجرد قراءة", "🎓 Learn by doing — not just reading") + "</span>" +
    "<h1>" + T('اتعلم <span class="grad-text">السكالبينج</span> على الأسهم الصغيرة…<br>خطوة بخطوة', 'Learn <span class="grad-text">scalping</span> on small-cap stocks…<br>step by step') + "</h1>" +
    "<p>" + T("من الصفر لفهم الاستراتيجية: اختيار السهم، قراءة الشارت، تدفق الأوامر، وإدارة المخاطر — دروس مُبصّرة برسوم، تحديات قرار، ومحاكي صفقات على حساب ورقي.", "From zero to understanding the strategy: stock selection, chart reading, order flow and risk management — visual lessons, decision challenges and a paper-account trade simulator.") + "</p>" +
    '<div class="hero-actions"><button class="btn primary lg" type="button" data-action="nav" data-view="learn">' + (s.doneLessons ? T("كمّل مسار التعلّم ←", "Continue the learning path →") : T("ابدأ مسار التعلّم ←", "Start the learning path →")) + '</button><button class="btn gold lg" type="button" data-action="nav" data-view="desk">' + T("💹 افتح مكتب التداول", "💹 Open the Trading Desk") + '</button><button class="btn ghost lg" type="button" data-action="nav" data-view="sim">' + T("🎮 جرّب محاكي الصفقة", "🎮 Try the Trade Simulator") + "</button></div>" +
    '<div class="hero-note">' + T("⚠️ تعليمي فقط وليس نصيحة مالية · ابدأ دائمًا على الحساب التجريبي", "⚠️ Educational only, not financial advice · always start on a demo account") + "</div></div>" +
    '<div class="hero-art" aria-hidden="true"><svg viewBox="0 0 340 240" class="hero-svg"><defs><linearGradient id="hg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#22e3a5" stop-opacity=".05"/><stop offset="1" stop-color="#22e3a5" stop-opacity=".32"/></linearGradient></defs>' +
    '<path d="M10 200 C60 190 70 160 110 150 S170 140 200 105 S260 80 330 34 L330 228 L10 228 Z" fill="url(#hg)"/><path d="M10 200 C60 190 70 160 110 150 S170 140 200 105 S260 80 330 34" fill="none" stroke="#22e3a5" stroke-width="3" stroke-linecap="round"/>' +
    '<line x1="70" y1="120" x2="70" y2="192" stroke="#22e3a5" stroke-width="2.5"/><rect x="61" y="140" width="18" height="34" rx="3" fill="#22e3a5"/><line x1="122" y1="122" x2="122" y2="182" stroke="#ff5c7a" stroke-width="2.5"/><rect x="113" y="136" width="18" height="28" rx="3" fill="#ff5c7a"/><line x1="176" y1="84" x2="176" y2="162" stroke="#22e3a5" stroke-width="2.5"/><rect x="167" y="102" width="18" height="40" rx="3" fill="#22e3a5"/><line x1="234" y1="58" x2="234" y2="134" stroke="#22e3a5" stroke-width="2.5"/><rect x="225" y="78" width="18" height="36" rx="3" fill="#22e3a5"/><line x1="288" y1="40" x2="288" y2="112" stroke="#f5c451" stroke-width="2.5"/><rect x="279" y="56" width="18" height="38" rx="3" fill="#f5c451"/><circle cx="330" cy="34" r="5" fill="#22e3a5"/><circle cx="330" cy="34" r="11" fill="none" stroke="#22e3a5" stroke-opacity=".4"/></svg></div></section>';

  const stats = '<section class="stats-grid">' +
    '<div class="stat-card"><span class="stat-ic">📚</span><div><b>' + s.doneLessons + ' <small>/ ' + s.totalLessons + "</small></b><span>" + T("درس مكتمل", "lessons completed") + "</span></div></div>" +
    '<div class="stat-card"><span class="stat-ic">🧪</span><div><b>' + s.passedQuizzes + ' <small>/ ' + s.totalQuizzes + "</small></b><span>" + T("اختبار وحدة ناجح", "module quizzes passed") + "</span></div></div>" +
    '<div class="stat-card"><span class="stat-ic">⚡</span><div><b>' + s.challengesDone + ' <small>/ ' + s.challengesTotal + "</small></b><span>" + T("تحدي عملي", "hands-on challenges") + "</span></div></div>" +
    '<div class="stat-card gold"><span class="stat-ic">' + s.level.icon + '</span><div><b>' + s.xp + ' <small>XP</small></b><span>' + levelName(s.level) + (s.next ? " · " + T("باقي " + Math.max(0, s.next.min - s.xp), Math.max(0, s.next.min - s.xp) + " to go") : " · " + T("أعلى مستوى", "top level")) + "</span></div></div></section>";

  const nextCard = '<div class="card next-card"><div class="card-head"><h3>' + (next ? T("▶️ كمّل من حيث وقفت", "▶️ Continue where you left off") : T("🎓 خلصت كل الدروس!", "🎓 All lessons complete!")) + "</h3></div>" +
    (next ? '<div class="next-body"><div class="next-ic" style="--c:' + next.mod.color + '">' + next.mod.icon + '</div><div class="next-info"><small>' + next.mod.title + "</small><h4>" + next.lesson.title + "</h4><span>⏱ " + next.lesson.minutes + " " + T("دقائق", "min") + " · " + T("درس", "Lesson") + " " + (next.mod.lessons.indexOf(next.lesson) + 1) + " " + T("من", "of") + " " + next.mod.lessons.length + '</span></div></div><button class="btn primary full" type="button" data-action="open-lesson" data-module="' + next.mod.id + '" data-lesson="' + next.lesson.id + '">' + T("افتح الدرس ←", "Open lesson →") + "</button>"
      : '<p class="muted">' + T("رائع! خلصت كل الدروس. دلوقتي وقت التحديات والاختبار النهائي.", "Awesome! You finished all lessons. Now it is time for challenges and the final exam.") + '</p><div class="row gap"><button class="btn primary" type="button" data-action="nav" data-view="exam">' + T("🏆 الاختبار النهائي", "🏆 Final Exam") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="lab">' + T("🧪 مختبر الأداء", "🧪 Stats Lab") + "</button></div>") + "</div>";

  const clockCard = '<div class="card clock-card"><div class="card-head"><h3>' + T("🕒 حالة السوق الآن", "🕒 Market status now") + '</h3><span class="session-badge ' + ms.sess.cls + '" id="sessBadge">' + ms.sess.label + "</span></div>" +
    '<div class="clock-row"><div class="clock-box"><small>' + T("نيويورك 🇺🇸", "New York 🇺🇸") + '</small><b id="clockNY">' + ms.nyTime + '</b></div><div class="clock-box"><small>' + T("القاهرة 🇪🇬", "Cairo 🇪🇬") + '</small><b id="clockCairo">' + ms.cairoTime + "</b></div></div>" +
    '<p class="muted small" id="sessNote">' + ms.sess.note + "</p>" +
    '<div class="clock-sessions"><span class="cs pre">Pre 11:00am–4:30pm</span><span class="cs regular">Regular 4:30pm–11:00pm</span><span class="cs after">After 11:00pm–3:00am</span></div>' +
    '<p class="muted tiny">' + T("بتوقيت القاهرة شتاءً · التوقيت الصيفي يغيّر الفرق ساعة (الجلسة الرسمية تبدأ 5:30 م)", "Cairo winter time · summer shifts one hour (regular open 5:30 pm Cairo)") + "</p></div>";

  const tipCard = '<div class="card tip-card"><div class="card-head"><h3>' + T("💡 نصيحة اليوم", "💡 Tip of the day") + '</h3></div><div class="tip-quote">«' + tip + '»</div><button class="btn ghost full" type="button" data-action="nav" data-view="lab">' + T("🧪 جرّب مختبر الأداء", "🧪 Try the Stats Lab") + "</button></div>";

  const roadmap = '<section class="card road-card"><div class="card-head"><h3>' + T("🗺️ خريطة الطريق في مجتمع Calm Capital", "🗺️ The Calm Capital community roadmap") + '</h3><a class="mini-link" target="_blank" rel="noopener" href="' + CHANNEL.playlistUrl + '">' + T("بلاي ليست أحمد التعليمية ↗", "Ahmed's educational playlist ↗") + "</a></div>" +
    '<div class="road-grid">' +
      '<div class="road-step"><b>1</b><strong>' + T("فيديوهات أحمد", "Ahmed's videos") + '</strong><span>' + T("الأساس + تجميع الأسئلة في ورقة", "Foundation + collect questions") + "</span></div>" +
      '<div class="road-step"><b>2</b><strong>' + T("الديسكورد واللايف", "Discord & live trading") + '</strong><span>' + T("تطبيق يومي مع الـ Mentors", "Daily practice with mentors") + "</span></div>" +
      '<div class="road-step"><b>3</b><strong>' + T("الورشة / البرايفت", "Workshop / Private") + '</strong><span>' + T("تعميق وربط النظري بالعملي", "Deepen and connect theory to practice") + "</span></div>" +
      '<div class="road-step gold"><b>4</b><strong>' + T("ديمو… ثم حقيقي", "Demo… then live") + '</strong><span>' + T("بعد إثبات الالتزام والأساس", "After proven discipline") + "</span></div>" +
    "</div>" +
    '<p class="muted small">' + T("التطبيق ده رفيقك للخطوة الأولى والتدريب النظري والعملي. تفاصيل الاشتراك والورش في تبويب «أسئلة المجتمع».", "This app is your companion for step one and hands-on practice. Membership and workshop details are in the Community FAQ tab.") + "</p></section>";

  const hsm = getHSMeta();
  const hsCard = '<section class="card hs-home-card"><div class="hs-home-ic">' + hsm.icon + '</div><div class="hs-home-txt"><span class="pill" style="--c:' + hsm.color + '">' + T("جديد v3.2", "New in v3.2") + "</span><h3>" + hsm.homeTitle + "</h3><p>" + hsm.homeText + '</p></div><button class="btn gold" type="button" data-action="topic-select" data-topic="overview">' + hsm.homeBtn + "</button></section>";

  return '<div class="welcome-line">' + greeting + " 👋</div>" + hero + stats + '<section class="home-grid">' + nextCard + clockCard + '<div class="card checklist-card" id="checklistCard">' + checklistCardHTML() + "</div>" + tipCard + "</section>" + hsCard + roadmap;
}
function updateClockUI() {
  if (ui.view !== "home") return;
  const ms = marketStatus();
  const ny = $("#clockNY"), ca = $("#clockCairo"), badge = $("#sessBadge"), note = $("#sessNote");
  if (ny) ny.textContent = ms.nyTime; if (ca) ca.textContent = ms.cairoTime;
  if (badge) { badge.textContent = ms.sess.label; badge.className = "session-badge " + ms.sess.cls; }
  if (note) note.textContent = ms.sess.note;
}

/* =========================================================
   LEARN & MODULE
   ========================================================= */
function moduleProgress(mod) { return mod.lessons.filter((l) => state.lessons[l.id]).length; }
function renderLearn() {
  const s = computeStats(); const mods = getModules(); const pct = Math.round((s.doneLessons / s.totalLessons) * 100);
  const intro = '<section class="page-head"><div><span class="pill soft">' + T("📚 مسار التعلّم", "📚 Learning path") + "</span><h1>" + mods.length + " " + T("وحدات", "modules") + " · " + s.totalLessons + " " + T("درس", "lessons") + " · " + s.totalQuizzes + " " + T("اختبار", "quizzes") + "</h1><p>" + T("ابدأ بالأساسيات وانتهِ بإعداد المنصة والوسيط، ومعاك وحدات متقدمة في مايكروستراكتشر السوق، الاستراتيجيات، الاحتمالات، والتنفيذ. كل درس فيه شرح مبسط، وسيلة إيضاح بصرية، وسؤال تحقق سريع — مش هتكمّل الدرس غير لما تجاوب صح.", "Start with the basics and finish with platform setup — plus advanced modules on market microstructure, strategies, probability and execution. Every lesson has clear explanations, a visual figure and a quick check: you complete a lesson only by answering correctly.") + T(" وفي الآخر وحدة الهايبر سكالبينج (m13) — دليل تطبيقي مستقل، ومعاه صفحة «دليل الهايبر» فيها كل موضوع في صفحة مستقلة.", " At the end there is the Hyper Scalping module (m13) — a self-contained practical guide, plus a “Hyper Guide” page with every topic on its own page.") + '</p></div><div class="page-progress"><div class="ring" style="--p:' + pct + '"><div><b>' + pct + '%</b><small>' + T("مكتمل", "done") + "</small></div></div><span>" + s.doneLessons + " " + T("من", "of") + " " + s.totalLessons + " " + T("درس", "lessons") + "</span></div></section>";
  const cards = '<section class="modules-grid">' + mods.map((m, i) => {
    const done = moduleProgress(m); const p = Math.round((done / m.lessons.length) * 100); const best = state.quizBest[m.id]; const passed = typeof best === "number" && best >= passMark(m);
    const numTag = i < 8 ? T("الوحدة " + (i + 1), "Module " + (i + 1)) : (m.id === "m13" ? T("وحدة الهايبر سكالبينج", "Hyper Scalping module") : T("وحدة متقدمة " + (i - 7), "Advanced " + (i - 7)));
    return '<article class="module-card" style="--c:' + m.color + '"><div class="mc-top"><span class="mc-icon" style="--c:' + m.color + '">' + m.icon + '</span><span class="mc-num">' + numTag + "</span>" + (p === 100 ? '<span class="mc-done">✓</span>' : "") + "</div>" +
      "<h3>" + m.title + "</h3><p>" + m.desc + "</p>" +
      '<div class="mc-meta"><span>📄 ' + m.lessons.length + " " + T("دروس", "lessons") + "</span><span>🧪 " + m.quiz.length + " " + T("أسئلة", "questions") + "</span>" + (passed ? '<span class="ok-tag">' + T("اختبار ناجح", "Quiz passed") + "</span>" : (typeof best === "number" ? '<span class="mid-tag">' + T("أفضل نتيجة", "Best") + " " + Math.round((best / m.quiz.length) * 100) + "%</span>" : "")) + "</div>" +
      '<div class="xp-track"><div class="xp-fill" style="width:' + p + '%;background:linear-gradient(90deg,' + m.color + ',rgba(255,255,255,.6))"></div></div>' +
      '<div class="mc-foot"><span>' + done + " / " + m.lessons.length + " " + T("درس", "lessons") + '</span><button class="btn small" type="button" data-action="open-module" data-module="' + m.id + '">' + (done ? T("كمّل ←", "Continue →") : T("ابدأ ←", "Start →")) + "</button></div></article>";
  }).join("") + "</section>";
  return intro + cards;
}

/* =========================================================
   LOCAL SOURCE-CITED LESSON TUTOR
   ========================================================= */
function tutorResultsHTML() {
  const query = ui.tutorQuery.trim();
  if (!query) return '<div class="empty-state">' + T("اكتب سؤالك أو كلمة من الدرس عشان نبحث في المحتوى التعليمي.", "Enter a question or lesson keyword to search the educational content.") + "</div>";
  if (!window.ScalpAcademyTutor || typeof window.ScalpAcademyTutor.search !== "function") return '<div class="empty-state">' + T("فهرس الدروس غير متاح. أعد بناء ملفات المعرفة ثم حدّث الصفحة.", "The lesson index is unavailable. Rebuild the knowledge files, then reload the page.") + "</div>";
  const matches = window.ScalpAcademyTutor.search(query, { language: ui.lang, limit: 6 });
  if (!matches.length) return '<div class="empty-state">' + T("ملقيناش درس مطابق. جرّب كلمات أبسط أو بدّل اللغة.", "No matching lesson found. Try simpler keywords or switch languages.") + "</div>";
  return matches.map((match) => '<article class="card tutor-result"><div class="tutor-result-meta"><span class="pill soft">' + esc(match.lessonId) + '</span><small>' + esc(match.sourceReference) + '</small></div><h3>' + esc(match.title) + '</h3><p class="tutor-excerpt">' + esc(match.excerpt) + '</p><div class="tutor-result-foot"><span>' + T("كلمات مطابقة: ", "Matched terms: ") + match.matchedTerms.map(esc).join(" · ") + '</span><button class="btn small primary" type="button" data-action="open-lesson" data-module="' + esc(match.moduleId) + '" data-lesson="' + esc(match.lessonId) + '">' + T("افتح الدرس", "Open lesson") + " →</button></div></article>").join("");
}
function renderTutor() {
  return '<section class="page-head"><div><span class="pill soft">🧠 ' + T("مساعد الدروس", "Lesson Tutor") + '</span><h1>' + T("ابحث في دروس الأكاديمية", "Search the Academy lessons") + '</h1><p>' + T("اكتب سؤالك بالعربي أو الإنجليزي. هنرجعلك مقتطفات من الدروس مع مصدرها عشان تفتح الدرس وتراجعه.", "Search in Arabic or English. You’ll get cited lesson excerpts so you can open and review the source lesson.") + "</p></div></section>" +
    '<div class="callout info"><div class="callout-title">' + T("بحث تعليمي محلي", "Local educational search") + '</div><p>' + T("النتائج مقتطفات من المنهج وليست إجابة مولّدة. لا يتم إرسال سؤالك إلى أي خدمة خارجية، ولا توجد واجهة محادثة أو اتصال بوسيط.", "Results are excerpts from the curriculum, not generated answers. Your question is not sent to an external service; there is no chat model or broker connection.") + "</p></div>" +
    '<label class="search-box tutor-search"><span>🔍</span><input id="tutorSearch" type="search" autocomplete="off" placeholder="' + T("مثال: حجم الصفقة والوقف", "Example: position size and stop") + '" value="' + esc(ui.tutorQuery) + '" aria-label="' + T("ابحث في الدروس", "Search lessons") + '"></label>' +
    '<section class="tutor-results" id="tutorResults" aria-live="polite">' + tutorResultsHTML() + "</section>";
}

function renderModule() {
  const mods = getModules(); const mod = getModule(ui.moduleId) || mods[0];
  const done = moduleProgress(mod); const p = Math.round((done / mod.lessons.length) * 100);
  const best = state.quizBest[mod.id]; const passed = typeof best === "number" && best >= passMark(mod);
  const videos = getVideos().filter((v) => v.module === mod.id);
  const hsMod = mod.id === "m13" ? getHSMeta() : null;
  const heroPill = hsMod ? T("دليل تطبيقي · الهايبر سكالبينج", "Practical guide · Hyper Scalping") : T("الوحدة", "Module") + " " + (mods.indexOf(mod) + 1) + " " + T("من", "of") + " " + mods.length;
  const hsCta = hsMod ? '<section class="card hs-module-cta"><div class="hs-mc-ic">' + hsMod.icon + '</div><div class="hs-mc-txt"><h3>' + hsMod.guideTitle + '</h3><p>' + T("نفس المواضيع في صفحة واحدة لكل موضوع: أرقام + أمثلة + خطوط حمراء + تشيك ليست، ومعاها النموذج التفاعلي لترتيب الشاشة الموصى به.", "The same topics as one full page each: numbers + examples + red lines + checklist, plus the interactive schematic of the recommended screen layout.") + '</p></div><div class="hs-mc-acts"><button class="btn gold" type="button" data-action="topic-select" data-topic="overview">' + hsMod.homeBtn + '</button><button class="btn ghost" type="button" data-action="topic-select" data-topic="layout">' + T("🖥️ ترتيب الشاشة", "🖥️ Screen layout") + "</button></div></section>" : "";
  return '<div class="module-view"><button class="back-link" type="button" data-action="nav" data-view="learn">' + T("→ كل الوحدات", "→ All modules") + "</button>" +
    '<section class="module-hero" style="--c:' + mod.color + '"><span class="mh-icon">' + mod.icon + '</span><div><span class="pill" style="--c:' + mod.color + '">' + heroPill + "</span><h1>" + mod.title + "</h1><p>" + mod.desc + "</p>" +
    '<div class="mh-progress"><div class="xp-track"><div class="xp-fill" style="width:' + p + '%;background:' + mod.color + '"></div></div><span>' + done + " / " + mod.lessons.length + " " + T("دروس مكتملة", "lessons completed") + "</span></div></div></section>" + hsCta +
    '<section class="lesson-list-grid">' + mod.lessons.map((l, i) => {
      const d = !!state.lessons[l.id];
      return '<button class="lesson-row ' + (d ? "done" : "") + '" type="button" data-action="open-lesson" data-module="' + mod.id + '" data-lesson="' + l.id + '"><span class="lr-num">' + (d ? "✓" : i + 1) + '</span><span class="lr-info"><b>' + l.title + '</b><small>⏱ ' + l.minutes + " " + T("دقائق", "min") + (getFigureKey(l.id) ? " · 💡 " + T("وسيلة إيضاح", "visual figure") : "") + '</small></span><span class="lr-go">' + (d ? T("مراجعة", "Review") : T("ابدأ", "Start")) + " ←</span></button>";
    }).join("") + "</section>" +
    '<section class="card quiz-cta"><div class="qc-icon">🧪</div><div class="qc-info"><h3>' + T("اختبار الوحدة", "Module quiz") + "</h3><p>" + mod.quiz.length + " " + T("أسئلة سريعة تقيس فهمك للوحدة", "quick questions to test your understanding") + (typeof best === "number" ? " · " + T("أفضل نتيجة ليك: ", "Best score: ") + Math.round((best / mod.quiz.length) * 100) + "%" : "") + (passed ? " · " + T("✅ ناجح", "✅ Passed") : "") + '</p></div><button class="btn ' + (passed ? "ghost" : "primary") + '" type="button" data-action="open-quiz" data-module="' + mod.id + '">' + (passed ? T("🔁 أعد الاختبار", "🔁 Retry quiz") : T("ابدأ الاختبار ←", "Start quiz →")) + "</button></section>" +
    (videos.length ? '<section class="card"><div class="card-head"><h3>' + T("🎬 فيديوهات من أحمد خالد مرتبطة بالوحدة", "🎬 Ahmed Khaled videos related to this module") + '</h3><span class="card-sub">' + videos.length + " " + T("فيديو", "videos") + '</span></div><div class="video-strip">' + videos.map(videoCardHTML).join("") + "</div></section>" : "") + "</div>";
}

/* =========================================================
   VIDEOS
   ========================================================= */
function videoCardHTML(v) {
  return '<article class="video-card"><a class="video-thumb" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener" aria-label="' + esc(v.title) + '">' +
    '<img src="assets/thumbs/' + v.id + '.jpg" alt="" loading="lazy" onerror="this.style.display=\'none\'"><span class="play-badge">▶</span><span class="v-num">' + T("الدرس", "Lesson") + " " + v.num + "</span></a>" +
    '<div class="video-body"><h4>' + v.title + '</h4><div class="v-sub">' + (v.subtitle || "") + '</div><p class="v-why">' + v.why + "</p>" +
    '<div class="v-points">' + v.points.map((p) => "<span>• " + p + "</span>").join("") + "</div>" +
    '<div class="v-foot"><span class="v-date">📅 ' + prettyDate(v.date) + '</span><a class="btn small primary" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener">' + T("شاهد على يوتيوب ↗", "Watch on YouTube ↗") + "</a></div></div></article>";
}
function renderVideos() {
  const vids = getVideos(); const mods = getModules();
  const modsWithVideos = mods.filter((m) => vids.some((v) => v.module === m.id));
  const list = vids.filter((v) => ui.videoFilter === "all" || v.module === ui.videoFilter);
  const chips = '<button class="chip ' + (ui.videoFilter === "all" ? "active" : "") + '" type="button" data-action="video-filter" data-filter="all">' + T("الكل", "All") + " (" + vids.length + ")</button>" + modsWithVideos.map((m) => '<button class="chip ' + (ui.videoFilter === m.id ? "active" : "") + '" type="button" data-action="video-filter" data-filter="' + m.id + '">' + m.icon + " " + m.title + "</button>").join("");
  return '<section class="page-head"><div><span class="pill soft">' + T("🎬 دروس الفيديو", "🎬 Video lessons") + "</span><h1>" + T("بلاي ليست «الدروس» لأحمد خالد", "Ahmed Khaled's “Lessons” playlist") + "</h1><p>" + T("دي قائمة الدروس التعليمية على قناة <b>" + CHANNEL.name + "</b> — اتجمعت عناوينها ووصفها من البلاي ليست الرسمية، وكل فيديو متربط بالوحدة المناسبة ليه في التطبيق. اتفرج على الفيديو الأول وبعدين راجع الدرس المرتبط هنا عشان تثبّت المعلومات.", "These are the educational lessons on <b>" + CHANNEL.name + "</b> — titles and descriptions collected from the official playlist, each mapped to the relevant module here. Watch the video first, then review the linked lesson to lock in the concepts.") + "</p></div>" +
    '<div class="channel-card"><div class="ch-avatar">AK</div><div><b>' + CHANNEL.name + '</b><span>' + CHANNEL.handle + " · " + vids.length + " " + T("درسًا", "lessons") + '</span></div><div class="ch-links"><a class="btn small primary" href="' + CHANNEL.playlistUrl + '" target="_blank" rel="noopener">' + T("افتح البلاي ليست ↗", "Open playlist ↗") + '</a><a class="btn small ghost" href="' + CHANNEL.url + '" target="_blank" rel="noopener">' + T("القناة ↗", "Channel ↗") + "</a></div></div></section>" +
    '<div class="chips-row">' + chips + "</div>" +
    '<div class="callout info"><div class="callout-title">' + T("💡 إزاي تستفيد من الفيديو؟", "💡 How to get the most from a video") + "</div><p>" + T("شوف الفيديو مرة كاملة بدون توقف، وفي المرة التانية وقّف عند كل مفهوم واربطه بالدرس المقابل في التطبيق. بعدها نفّذ التحدي العملي المرتبط (محاكي الشارت / قراءة الأوامر) عشان تحوّل المشاهدة لمهارة.", "Watch once straight through, then rewatch pausing at each concept and map it to the matching lesson here. Finish with the related hands-on challenge (Chart Scenarios / Order Flow) to turn watching into skill.") + "</p></div>" +
    '<section class="videos-grid">' + list.map(videoCardHTML).join("") + "</section>";
}

/* =========================================================
   GLOSSARY
   ========================================================= */
function glossaryAllCat() { return T("الكل", "All"); }
function glossaryCategories() { return [glossaryAllCat()].concat(Array.from(new Set(getGlossary().map((g) => g.cat)))); }
function filteredGlossary() {
  const q = ui.glossary.q.trim().toLowerCase(); const all = glossaryAllCat(); const cat = ui.glossary.cat || all;
  return getGlossary().filter((g) => { const okCat = cat === all || g.cat === cat; const okQ = !q || g.ar.toLowerCase().includes(q) || g.en.toLowerCase().includes(q) || g.def.toLowerCase().includes(q); return okCat && okQ; });
}
function glossaryGridHTML() {
  const list = filteredGlossary(); if (!list.length) return '<div class="empty-state">' + T("🔍 مفيش مصطلحات مطابقة. جرّب كلمة تانية.", "🔍 No matching terms. Try another word.") + "</div>";
  return list.map((g) => '<article class="gloss-card"><div class="gloss-top"><h4>' + g.ar + '</h4><span class="gloss-cat">' + g.cat + '</span></div><div class="gloss-en">' + g.en + "</div><p>" + g.def + "</p></article>").join("");
}
function renderGlossary() {
  const all = glossaryAllCat(); if (!ui.glossary.cat) ui.glossary.cat = all;
  return '<section class="page-head"><div><span class="pill soft">' + T("📖 قاموس المصطلحات", "📖 Glossary") + "</span><h1>" + T("مصطلحات السكالبينج بالعربي والإنجليزي", "Scalping terms in Arabic and English") + "</h1><p>" + T("كل المصطلحات اللي هتقابلها في الدروس والفيديوهات والسوق — ابحث بأي كلمة عربية أو إنجليزية. في الوضع الإنجليزي بنعرض المصطلح الإنجليزي والتعريف الإنجليزي.", "All the terms you'll meet in the lessons, videos and the market — search in either language. In English mode the English term and definition are shown.") + "</p></div></section>" +
    '<div class="glossary-tools"><div class="search-box"><span>🔍</span><input id="glossarySearch" type="search" placeholder="' + T("ابحث… مثلاً: VWAP أو امتصاص أو RVOL", "Search… e.g. VWAP, absorption, RVOL") + '" value="' + esc(ui.glossary.q) + '"></div><span class="gloss-count" id="glossaryCount">' + filteredGlossary().length + " " + T("مصطلح", "terms") + "</span></div>" +
    '<div class="chips-row" id="glossCats">' + glossaryCategories().map((c) => '<button class="chip ' + (ui.glossary.cat === c ? "active" : "") + '" type="button" data-action="glossary-cat" data-cat="' + c + '">' + c + "</button>").join("") + "</div>" +
    '<section class="gloss-grid" id="glossaryGrid">' + glossaryGridHTML() + "</section>";
}
function updateGlossaryGrid() {
  const grid = $("#glossaryGrid"), cnt = $("#glossaryCount");
  if (grid) grid.innerHTML = glossaryGridHTML(); if (cnt) cnt.textContent = filteredGlossary().length + " " + T("مصطلح", "terms");
}

/* =========================================================
   COMMUNITY FAQ
   ========================================================= */
function renderFAQ() {
  const items = getFaq(); const cats = Array.from(new Set(items.map((f) => f.cat)));
  const faqHTML = cats.map((c) => '<div class="faq-group"><h3 class="faq-group-title">' + c + "</h3>" + items.filter((f) => f.cat === c).map((f) => '<details class="faq-item"><summary><span class="faq-q">' + f.q + '</span><span class="chev">⌄</span></summary><div class="faq-answer">' + f.a + "</div></details>").join("") + "</div>").join("");
  const resources = getResources();
  const res = resources.map((r) => '<a class="res-card" href="' + r.url + '" target="_blank" rel="noopener"><span class="res-tag">' + r.tag + "</span><b>" + r.title + '</b><span class="res-desc">' + r.desc + '</span><span class="res-go">↗</span></a>').join("");
  return '<section class="page-head"><div><span class="pill soft">' + T("💬 من مجتمع Calm Capital", "💬 From the Calm Capital community") + "</span><h1>" + T("الأسئلة الشائعة والروابط الرسمية", "Community FAQ & official links") + "</h1><p>" + T("ملخص من قناة الأسئلة الشائعة في ديسكورد المجتمع + الروابط المهمة. التفاصيل والأسعار والمواعيد قابلة للتغيير — اعتمد على القنوات الرسمية.", "A summary of the community Discord FAQ channel plus the key links. Details, prices and dates may change — always verify on official channels.") + "</p></div></section>" +
    '<div class="callout warn"><div class="callout-title">' + T("🛡️ احذر النصب", "🛡️ Beware of scams") + "</div><p>" + T("أي حد يكلمك خاص ويدّعي إنه من الفريق (أحمد/شروق/خالد…) ويطلب فلوس أو يبيع توصيات أو اشتراكات = نصب. الفريق مش بيطلب تحويلات لحساب شخصي، والدفع من الروابط الرسمية فقط. متبعتش بيانات دفع أو كلمات مرور أو أكواد تحقق لأي شخص.", "Anyone who DMs you claiming to be from the team (Ahmed/Shorouk/Khaled…) and asks for money or sells signals/subscriptions is likely a scam. The team never asks for transfers to personal accounts; payments only through official links. Never send payment details, passwords or verification codes to anyone.") + "</p></div>" +
    '<div class="callout info"><div class="callout-title">' + T("ℹ️ عن التطبيق", "ℹ️ About this app") + "</div><p>" + T("«سكالب أكاديمي» تطبيق تعليمي غير رسمي مستوحى من الأسئلة الشائعة للمجتمع ومن مصادر تعليمية عامة. مش تابع رسميًا للمجتمع، ومش نصيحة مالية. الروابط والمحتوى الأصلي ملك أصحابه. قارن دايمًا مع الديسكورد الرسمي.", "Scalp Academy is an unofficial educational app inspired by the community FAQ and public educational sources. It is not affiliated with the community and not financial advice. Links and original content belong to their owners. Always cross-check with the official Discord.") + "</p></div>" +
    '<section class="card"><div class="card-head"><h3>' + T("🔗 روابط وموارد المجتمع", "🔗 Community links & resources") + '</h3><span class="card-sub">' + resources.length + " " + T("رابط", "links") + '</span></div><div class="res-grid">' + res + "</div></section>" +
    '<section class="faq-wrap">' + faqHTML + "</section>";
}

/* =========================================================
   REFERENCES
   ========================================================= */
function renderRefs() {
  const keys = Object.keys(REF_CATS);
  const groups = keys.map((k) => {
    const list = getRefs().filter((r) => r.cat === k); if (!list.length) return "";
    const cat = REF_CATS[k];
    return '<section class="ref-group"><h3 class="faq-group-title">' + T(cat.ar, cat.en) + " <small>(" + list.length + ")</small></h3>" +
      '<div class="ref-grid">' + list.map((r) => '<a class="ref-card" href="' + r.url + '" target="_blank" rel="noopener"><span class="ref-top"><span class="res-tag">' + r.src + '</span><span class="ref-go">↗</span></span><b>' + T(r.title, r.titleEn) + "</b><p>" + T(r.note, r.noteEn) + "</p></a>").join("") + "</div></section>";
  }).join("");
  return '<section class="page-head"><div><span class="pill soft">' + T("📚 المراجع والمصادر", "📚 References & sources") + "</span><h1>" + T("المصادر اللي اتبنى عليها المحتوى المتقدم", "The sources behind the advanced content") + "</h1><p>" + T("جمعنا هنا الجهات الرسمية والتنظيمية والوسيط والمصادر التعليمية اللي استخدمناها في الوحدة الثامنة والوحدات المتقدمة (مايكروستراكتشر، الأوامر، SSR، LULD، التخفيف، الاستراتيجيات، الاحتمالات، النفسية). تمت مراجعة الروابط في ديسمبر 2026.", "Here are the regulatory, broker and educational sources used for Module 8 and the advanced modules (microstructure, orders, SSR, LULD, dilution, strategies, probability, psychology). Links reviewed December 2026.") + "</p></div></section>" +
    '<div class="callout info"><div class="callout-title">' + T("ℹ️ ملاحظة عن الاستخدام", "ℹ️ How to use these") + '</div><p>' + T("الروابط لمصادر خارجية تفتح في تبويب جديد. بعض التفاصيل (رسوم، قواعد، أرقام) قابلة للتغيير مع الوقت — راجع المصدر الأصلي دايمًا. وجود مرجع لا يعني تأييد أي توصيات أو خدمات تجارية.", "Links open external sources in a new tab. Some details (fees, rules, numbers) change over time — always check the original source. Listing a source does not imply endorsement of any commercial service or recommendations.") + "</p></div>" +
    '<div class="refs-wrap">' + groups + "</div>";
}
