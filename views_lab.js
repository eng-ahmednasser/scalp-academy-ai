/* =========================================================
   Practice views: scanner game, chart scenarios, order flow game,
   risk calculator, stats lab (expectancy + Monte Carlo), trade
   simulator, platform setup lab.
   ========================================================= */

/* =========================================================
   1) SCANNER GAME
   ========================================================= */
function stockCriteria(s) {
  return [
    { label: T("السعر", "Price"), ok: s.price >= 2 && s.price <= 20, val: "$" + fmt(s.price) },
    { label: T("التغير اليومي", "Daily change"), ok: s.change >= 10, val: (s.change > 0 ? "+" : "") + s.change + "%" },
    { label: T("RVOL", "RVOL"), ok: s.rvol >= 5, val: s.rvol + "x" },
    { label: T("المحفز", "Catalyst"), ok: !!s.catalystGood, val: s.catalyst },
    { label: T("الفلوت", "Float"), ok: s.floatVal <= 20, val: s.floatVal + "M" },
    { label: T("الاتجاه", "Trend"), ok: s.trend === "up", val: s.trend === "up" ? T("صاعد", "Up") : T("هابط", "Down") }
  ];
}
function scannerFirstUnsolved() { return getScanner().findIndex((s) => !state.scanner[s.ticker]); }

function scannerSummaryHTML(correct, total) {
  const sc = getScanner(); const pct = Math.round((correct / total) * 100);
  const rows = sc.map((s) => { const a = state.scanner[s.ticker]; return '<div class="sum-row ' + (a && a.correct ? "ok" : "bad") + '"><span class="sum-ic">' + (a && a.correct ? "✅" : "❌") + "</span><b>" + s.ticker + "</b><span>" + T("القرار الصح: ", "Correct call: ") + (s.verdict === "take" ? T("مناسبة", "Watchlist") : T("تجاوز", "Pass")) + '</span><span class="sum-reason">' + s.reason + "</span></div>"; }).join("");
  const title = pct >= 80 ? T("🎉 ممتاز! عينك اتظبطت على الفلاتر", "🎉 Excellent! Your eye is tuned to the filters") : pct >= 50 ? T("👌 كويس! راجع الفلاتر اللي فاتتك", "👌 Good! Review the filters you missed") : T("📚 محتاج مراجعة الفلتر الخماسي", "📚 Review the five-filter checklist");
  return '<article class="card summary-card"><div class="summary-hero"><div class="score-ring" style="--p:' + pct + '"><div><b>' + correct + "</b><small>" + T("من", "of") + " " + total + "</small></div></div><div><h2>" + title + "</h2><p>" + T("الفلتر السريع بيوفر عليك وقت ومخاطرة. افتكر: الفلاتر شروط مراقبة، والقرار النهائي من الشارت والخطة.", "Fast filtering saves time and risk. Remember: filters are conditions to watch, and the final decision comes from the chart and plan.") + "</p></div></div>" +
    '<div class="sum-list">' + rows + '</div><div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="scanner-restart">' + T("🔁 أعد التحدي", "🔁 Restart challenge") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="scenarios">' + T("التالي: محاكي الشارت ←", "Next: Chart Scenarios →") + "</button></div></article>";
}

function renderScanner() {
  const sc = getScanner(); const total = sc.length; const head = (function () {
    const correct = sc.filter((s) => state.scanner[s.ticker] && state.scanner[s.ticker].correct).length;
    return '<section class="page-head"><div><span class="pill soft">' + T("🔎 صائد الفرص", "🔎 Opportunity Hunter") + "</span><h1>" + T("طبّق الفلتر الخماسي على أسهم حقيقية الشكل", "Apply the five filters to realistic stocks") + "</h1><p>" + T("هيظهرلك سهم كل مرة ببياناته (السعر، التغير، RVOL، الفلوت، المحفز). قرر: <b>مناسب لقائمة المراقبة</b> ولا <b>تجاوز</b>؟ مش مطلوب منك تعرف الشارت هنا — بس الفلترة السريعة قبل التحليل.", "One stock at a time with its data (price, change, RVOL, float, catalyst). Decide: <b>watchlist</b> or <b>pass</b>? No chart needed here — just the quick filter before deeper analysis.") + '</p></div><div class="mini-score"><b>' + correct + "</b><span>" + T("من", "of") + " " + total + " " + T("صح", "correct") + "</span></div></section>";
  })();
  if (ui.scanIdx >= total) return head + scannerSummaryHTML(sc.filter((s) => state.scanner[s.ticker] && state.scanner[s.ticker].correct).length, total);
  const idx = Math.max(0, ui.scanIdx); const cur = sc[idx]; const ans = state.scanner[cur.ticker];
  const answeredCount = sc.filter((s) => state.scanner[s.ticker]).length;
  const dots = '<div class="step-dots">' + sc.map((s, i) => { const a = state.scanner[s.ticker]; return '<span class="step-dot ' + (i === idx ? "cur" : "") + " " + (a ? (a.correct ? "ok" : "bad") : "") + '">' + (i + 1) + "</span>"; }).join("") + "</div>";
  const crit = stockCriteria(cur);
  const critHTML = '<div class="crit-grid">' + crit.map((c) => '<div class="crit ' + (c.ok ? "ok" : "bad") + '"><span>' + (c.ok ? "✅ " : "❌ ") + c.label + "</span><b>" + c.val + "</b></div>").join("") + "</div>";
  let body = '<article class="card stock-card"><div class="stock-top"><div class="stock-id"><span class="ticker">' + cur.ticker + '</span><div><b>' + cur.name + '</b><small>' + T("بيانات افتراضية للتدريب — ليست توصية", "Simulated training data — not a recommendation") + "</small></div></div>" + dots + "</div>" +
    '<div class="stock-price-row"><div><small>' + T("السعر", "Price") + '</small><b>$' + fmt(cur.price) + '</b></div><div><small>' + T("التغير", "Change") + '</small><b class="' + (cur.change >= 0 ? "up" : "down") + '">' + (cur.change > 0 ? "+" : "") + cur.change + '%</b></div><div><small>RVOL</small><b>' + cur.rvol + 'x</b></div><div><small>' + T("الفلوت", "Float") + '</small><b>' + cur.floatVal + 'M</b></div><div><small>' + T("حجم التداول", "Volume") + '</small><b>' + cur.volume + '</b></div></div>' +
    '<div class="stock-cat"><span>📰 ' + T("المحفز:", "Catalyst:") + "</span> <b>" + cur.catalyst + "</b></div>";
  if (!ans) {
    body += '<p class="stock-q">' + T("إيه قرارك المبدئي قبل أي تحليل أعمق؟", "What is your initial call before deeper analysis?") + '</p><div class="decision-btns"><button class="btn take" type="button" data-action="scanner-choice" data-choice="take">' + T("✅ مناسبة — ضيفها للمراقبة", "✅ Watchlist — worth tracking") + '</button><button class="btn skip" type="button" data-action="scanner-choice" data-choice="skip">' + T("⛔ تجاوز — غير مناسبة", "⛔ Pass — not suitable") + "</button></div>";
  } else {
    body += '<div class="verdict-row"><div class="verdict ' + (ans.correct ? "ok" : "bad") + '">' + (ans.correct ? T("🎯 قرار صحيح!", "🎯 Correct call!") : T("❌ قرار غير موفق", "❌ Wrong call")) + '</div><span class="verdict-note">' + T("القرار الصحيح: ", "Correct call: ") + "<b>" + (cur.verdict === "take" ? T("مناسبة للمراقبة", "Watchlist") : T("تجاوز", "Pass")) + "</b> · " + T("اخترت: ", "You chose: ") + "<b>" + (ans.choice === "take" ? T("مناسبة", "Watchlist") : T("تجاوز", "Pass")) + "</b></span></div>" +
      '<div class="stock-feedback"><div class="fb-title">📊 ' + T("تقييم الفلتر:", "Filter assessment:") + "</div>" + critHTML + '<p class="fb-reason">' + cur.reason + "</p></div>" +
      '<div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="scanner-next">' + (answeredCount === total ? T("عرض النتيجة 🏁", "Show results 🏁") : T("السهم التالي ←", "Next stock →")) + "</button></div>";
  }
  body += "</article>";
  return head + '<div class="challenge-wrap">' + body + "</div>";
}

/* =========================================================
   2) CHART SCENARIOS
   ========================================================= */
function renderScenarios() {
  if (ui.scenario) return renderScenarioDetail();
  const list = getScenarios(); const solved = list.filter((s) => state.scenarios[s.id]).length;
  const head = '<section class="page-head"><div><span class="pill soft">' + T("📈 محاكي الشارت", "📈 Chart Scenarios") + "</span><h1>" + T("قرارات على شارتات حقيقية الشكل — والنتيجة تظهر بعد قرارك", "Decisions on realistic charts — the outcome appears after you decide") + "</h1><p>" + T("كل سيناريو بيوريك الشارت لحد لحظة القرار بس. اختار القرار الأصح، وبعدها الشارت هيكشف اللي حصل فعلًا مع شرح سبب الإجابة. ", "Each scenario shows the chart up to the decision moment only. Choose the best decision, then the chart reveals what actually happened with a full explanation. ") + solved + " " + T("من", "of") + " " + list.length + " " + T("محلول.", "solved.") + "</p></div></section>";
  const cards = '<section class="scenario-grid">' + list.map((sc, i) => {
    const done = !!state.scenarios[sc.id];
    return '<article class="scenario-card ' + (done ? "done" : "") + '"><div class="sc-chart">' + chartSVG(sc, sc.closes.length, { compact: true }) + '<span class="sc-badge">' + (done ? "✓ " + T("محلول", "Solved") : sc.tag) + '</span></div><div class="sc-body"><small>' + T("سيناريو", "Scenario") + " " + (i + 1) + " · " + sc.tag + "</small><h3>" + sc.title + "</h3><p>" + sc.question + '</p><button class="btn ' + (done ? "ghost" : "primary") + ' full" type="button" data-action="scenario-open" data-id="' + sc.id + '">' + (done ? T("🔁 أعد المحاولة", "🔁 Try again") : T("افتح السيناريو ←", "Open scenario →")) + "</button></div></article>";
  }).join("") + "</section>";
  return head + cards;
}

function renderScenarioDetail() {
  const S = ui.scenario; const sc = getScenario(S.id); if (!sc) { ui.scenario = null; return renderScenarios(); }
  const dec = sc.decisionIndex; const revealed = S.revealed; const vis = revealed ? sc.closes.length : dec + 1;
  const chart = chartLegendHTML(sc) + '<div class="chart-wrap">' + chartSVG(sc, vis, { decisionIndex: dec, revealed}) + "</div>";
  let decisionHTML = "";
  if (!revealed) {
    decisionHTML = '<div class="scenario-q"><h3>🤔 ' + sc.question + '</h3><div class="check-options">' + sc.options.map((o, i) => '<button class="opt-btn" type="button" data-action="scenario-option" data-idx="' + i + '">' + String.fromCharCode(65 + i) + ". " + o.text + "</button>").join("") + "</div></div>";
  } else {
    const sel = S.selected; const chosen = sc.options[sel]; const ok = !!chosen.ok; const correctIdx = sc.options.findIndex((o) => o.ok);
    const plan = sc.plan; const risk = plan.entry - plan.stop; const reward = plan.target - plan.entry; const rr = reward / risk;
    decisionHTML = '<div class="scenario-feedback"><div class="feedback ' + (ok ? "ok" : "danger") + '"><b>' + (ok ? T("✅ قرار صحيح! ", "✅ Correct decision! ") : T("❌ القرار ده مش الأفضل. ", "❌ That is not the best decision. ")) + "</b>" + (ok ? sc.why : chosen.fb) + "</div>" +
      (!ok ? '<div class="correct-note">' + T("الإجابة الأفضل: ", "Best answer: ") + "<b>" + String.fromCharCode(65 + correctIdx) + ". " + sc.options[correctIdx].text + "</b><br><span>" + sc.why + "</span></div>" : "") +
      '<div class="outcome-card"><h4>📌 ' + T("إيه اللي حصل بعد القرار؟", "What happened after the decision?") + "</h4><p>" + sc.outcome + "</p></div>" +
      '<div class="plan-box"><div class="plan-head">📐 ' + T("خطة الصفقة التعليمية (لو قررت تدخل)", "The educational trade plan (if you entered)") + '</div><div class="plan-grid"><div><small>' + T("الدخول", "Entry") + '</small><b>$' + fmt(plan.entry) + '</b></div><div><small>' + T("الوقف", "Stop") + '</small><b class="down">$' + fmt(plan.stop) + '</b></div><div><small>' + T("الهدف", "Target") + '</small><b class="up">$' + fmt(plan.target) + '</b></div><div><small>R:R</small><b>' + fmt(rr, 1) + "R</b></div></div></div>" +
      '<div class="lesson-nav-btns">' + (!ok ? '<button class="btn ghost" type="button" data-action="scenario-retry">' + T("🔁 جرّب تاني", "🔁 Try again") + "</button>" : "") +
      '<button class="btn primary" type="button" data-action="scenario-next" data-id="' + sc.id + '">' + T("السيناريو التالي ←", "Next scenario →") + '</button><button class="btn ghost" type="button" data-action="scenario-back">' + T("القائمة", "List") + '</button><button class="btn ghost" type="button" data-action="go-lesson" data-module="' + sc.lessonRef.split("l")[0] + '" data-lesson="' + sc.lessonRef + '">' + T("📖 الدرس المرتبط", "📖 Related lesson") + "</button></div></div>";
  }
  return '<div class="scenario-view"><button class="back-link" type="button" data-action="scenario-back">' + T("→ كل السيناريوهات", "→ All scenarios") + '</button><section class="scenario-head"><span class="pill soft">' + sc.tag + "</span><h1>" + sc.title + "</h1><p>" + sc.context + '</p></section><div class="scenario-layout"><div class="card chart-card">' + chart + "</div>" + decisionHTML + "</div></div>";
}

/* =========================================================
   3) ORDER FLOW GAME
   ========================================================= */
function l2HTML(l2) {
  const maxS = Math.max.apply(null, l2.asks.concat(l2.bids).map((r) => r.s));
  const asks = l2.asks.slice().sort((a, b) => b.p - a.p); const bids = l2.bids.slice().sort((a, b) => b.p - a.p);
  const row = (r, side) => { const wall = r.s >= 12000; return '<div class="l2-row ' + side + (wall ? " wall" : "") + '"><span class="l2-px">' + fmt(r.p) + '</span><div class="l2-bar"><i style="width:' + Math.round((r.s / maxS) * 100) + '%"></i>' + (wall ? "<em>" + (side === "ask" ? T("جدار بيع", "Sell wall") : T("أرضية / جدار شراء", "Floor / Bid wall")) + "</em>" : "") + '</div><span class="l2-sz">' + fmt0(r.s) + "</span></div>"; };
  const spread = asks.length && bids.length ? (asks[asks.length - 1].p - bids[0].p) : 0;
  return '<div class="l2-box"><div class="l2-title"><span>' + T("📕 أوامر البيع — Ask", "📕 Sell orders — Ask") + "</span><small>" + T("السعر", "Price") + "</small><small>" + T("الحجم", "Size") + "</small></div>" + asks.map((r) => row(r, "ask")).join("") +
    '<div class="l2-spread">' + T("الفرق Spread", "Spread") + ": $" + fmt(spread) + "</div>" + bids.map((r) => row(r, "bid")).join("") +
    '<div class="l2-title bottom"><span>' + T("📗 أوامر الشراء — Bid", "📗 Buy orders — Bid") + "</span><small>" + T("السعر", "Price") + "</small><small>" + T("الحجم", "Size") + "</small></div></div>";
}
function tapeHTML(tape) {
  return '<div class="tape-box"><div class="tape-title"><span>' + T("🧾 Time & Sales", "🧾 Time & Sales") + "</span><small>" + T("الوقت · السعر · الحجم", "Time · Price · Size") + '</small></div><div class="tape-list">' + tape.map((t) => { const buy = t.side === "B"; return '<div class="tp-row ' + (buy ? "buy" : "sell") + '"><span class="tp-time">' + t.time + '</span><span class="tp-px">' + fmt(t.p) + ' <i>' + (buy ? "▲" : "▼") + '</i></span><span class="tp-sz">' + fmt0(t.s) + '</span><span class="tp-side">' + (buy ? T("شراء على Ask", "Buy on Ask") : T("بيع على Bid", "Sell on Bid")) + "</span></div>"; }).join("") + "</div></div>";
}
function renderOrderFlow() {
  const rounds = getTape(); const total = rounds.length;
  const solved = rounds.filter((t) => state.tape[t.id] && state.tape[t.id].solved).length;
  const head = '<section class="page-head"><div><span class="pill soft">' + T("📊 قراءة الأوامر", "📊 Order Flow") + "</span><h1>" + T("شوف دفتر الأوامر والشريط… وحدد مين المسيطر", "Read the order book and the tape… and decide who is in control") + "</h1><p>" + T("جولات قصيرة على Level 2 و Time & Sales: اقرأ الجدران والطبوع وحدد القراءة الأصح. مش مطلوب تحفظ — مطلوب تفكر: مين بيشتري، مين بيبيع، وهل الطلب أو العرض الحقيقي.", "Short rounds on Level 2 and Time & Sales: read the walls and prints and pick the best interpretation. No memorising — think: who is buying, who is selling, and is the demand or supply real?") + '</p></div><div class="mini-score"><b>' + solved + "</b><span>" + T("من", "of") + " " + total + " " + T("محلول", "solved") + "</span></div></section>";
  if (ui.tapeIdx >= total) {
    return head + '<article class="card summary-card"><div class="summary-hero"><div class="score-ring" style="--p:100"><div><b>' + total + "</b><small>" + T("من", "of") + " " + total + '</small></div></div><div><h2>' + T("🎉 أتممت قراءة الأوامر!", "🎉 Order flow rounds complete!") + "</h2><p>" + T("بقيت تعرف تقرأ الأنماط الأساسية: امتصاص العرض، التوزيع، اختفاء الـ Bid، والشراء الحقيقي. دلوقتي حسّن القراءة بالمزيد من التدريب على الأسهم الورقية.", "You now know the core patterns: offer absorption, distribution, bid disappearance and real buying. Sharpen the skill with more practice on paper stocks.") + '</p></div></div><div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="tape-restart">' + T("🔁 أعد الجولات", "🔁 Restart rounds") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="sim">' + T("🎮 جرّب محاكي الصفقة ←", "🎮 Try the Trade Simulator →") + "</button></div></article>";
  }
  const r = rounds[ui.tapeIdx]; const done = state.tape[r.id] && state.tape[r.id].solved;
  const dots = '<div class="step-dots">' + rounds.map((t, i) => { const ok = state.tape[t.id] && state.tape[t.id].solved; return '<span class="step-dot ' + (i === ui.tapeIdx ? "cur" : "") + " " + (ok ? "ok" : "") + '">' + (i + 1) + "</span>"; }).join("") + "</div>";
  let interaction = "";
  if (!done) {
    interaction = '<div class="scenario-q"><h3>🤔 ' + r.question + '</h3><div class="check-options">' + r.options.map((o, i) => '<button class="opt-btn" type="button" data-action="tape-choice" data-idx="' + i + '">' + String.fromCharCode(65 + i) + ". " + o.text + "</button>").join("") + "</div>" + (ui.tapeWrong != null ? '<div class="feedback danger">' + r.options[ui.tapeWrong].fb + "</div>" : "") + "</div>";
  } else {
    interaction = '<div class="scenario-feedback"><div class="feedback ok"><b>' + T("✅ قراءة صحيحة! ", "✅ Correct read! ") + "</b>" + r.why + '</div><div class="outcome-card"><h4>📌 ' + T("إيه اللي حصل بعدها؟", "What happened next?") + "</h4><p>" + r.reveal + '</p></div><div class="lesson-nav-btns">' + (ui.tapeIdx + 1 < total ? '<button class="btn primary" type="button" data-action="tape-next">' + T("الجولة التالية ←", "Next round →") + "</button>" : '<button class="btn primary" type="button" data-action="tape-next">' + T("عرض النتيجة 🏁", "Show results 🏁") + '</button>') + '<button class="btn ghost" type="button" data-action="go-lesson" data-module="' + r.lessonRef.split("l")[0] + '" data-lesson="' + r.lessonRef + '">' + T("📖 الدرس المرتبط", "📖 Related lesson") + "</button></div></div>";
  }
  return head + '<div class="challenge-wrap"><div class="round-head"><div><span class="round-num">' + T("الجولة", "Round") + " " + (ui.tapeIdx + 1) + " " + T("من", "of") + " " + total + " · " + r.level + "</span><h2>" + r.title + "</h2></div>" + dots + '</div><div class="callout info"><div class="callout-title">' + T("📋 السياق", "📋 Context") + "</div><p>" + r.context + '</p></div><div class="orderflow-grid"><div class="card l2-card">' + l2HTML(r.l2) + '</div><div class="card tape-card">' + tapeHTML(r.tape) + "</div></div>" + interaction + "</div>";
}

/* =========================================================
   4) RISK CALCULATOR
   ========================================================= */
function riskPresets() {
  return [
    { label: T("مثال 1: حساب 5,000$ · مخاطرة 0.5%", "Example 1: $5,000 · 0.5% risk"), acc: 5000, pct: 0.5, entry: 5.0, stop: 4.9, target: 5.25, daily: 3 },
    { label: T("مثال 2: حساب 10,000$ · مخاطرة 1%", "Example 2: $10,000 · 1% risk"), acc: 10000, pct: 1, entry: 20, stop: 19.5, target: 20.75, daily: 2 },
    { label: T("مثال 3: سهم $4.20 · وقف 4.05", "Example 3: $4.20 stock · stop 4.05"), acc: 5000, pct: 0.5, entry: 4.2, stop: 4.05, target: 4.55, daily: 3 }
  ];
}
function renderRisk() {
  const p = riskPresets()[0];
  const why = T(
    "أكبر سبب لخسارة المتداول المبتدئ مش «التحليل الغلط» — بل حجم صفقة أكبر من قدرته على التحمل. الحاسبة دي بتحوّل قاعدة «خاطر بنسبة صغيرة ثابتة» من كلام نظري لأرقام عملية: كام سهم تشتري بالظبط بحيث لو ضرب الوقف تخسر نسبة صغيرة معروفة مقدّمًا.",
    "The biggest reason new traders blow up is not a bad chart read — it is a position too large for their risk tolerance. This calculator turns the “risk a small fixed percentage” rule into practical numbers: exactly how many shares to buy so that if the stop is hit, you lose a small, known percentage.");
  const how = T(
    "اكتب رأس المال ونسبة المخاطرة لكل صفقة، ثم سعر الدخول والوقف والهدف والحد اليومي للخسارة. النتيجة فورًا: المخاطرة بالدولار (1R)، عدد الأسهم، قيمة الصفقة ونسبتها من الحساب، ونسبة R:R، وشكل بصري للمخاطرة مقابل المكافأة، وعدد الصفقات الخاسرة المسموحة يوميًا. جرّب مثال من الأزرار أو عدّل أي رقم.",
    "Enter account size and risk per trade, then entry, stop, target and the daily loss limit. Instantly you get the risk in dollars (1R), share count, position value and its share of the account, the R:R ratio, a visual of risk versus reward, and how many losing trades the daily limit allows. Try a preset or change any number.");
  const based = T(
    "على قاعدة إدارة المخاطر الأساسية في الأكاديمية (الوحدة 5): المخاطرة لكل صفقة 0.25%–0.75% للحساب الصغير (وأقصى 1% غالبًا)، والحجم = (رأس المال × نسبة المخاطرة) ÷ (الدخول − الوقف)، مع رفض الصفقات التي تقل نسبة R:R فيها عن 1.5 والحد اليومي للخسارة. الأرقام إرشادية وتعليمية.",
    "Based on the core risk-management rule in the academy (Module 5): risk 0.25%–0.75% per trade for a small account (1% is usually the ceiling), and size = (account × risk %) ÷ (entry − stop), with R:R below 1.5 rejected and a daily loss limit. The figures are educational guidelines.");
  return '<section class="page-head"><div><span class="pill soft">' + T("🧮 حاسبة المخاطر", "🧮 Risk Calculator") + "</span><h1>" + T("احسب حجم الصفقة الصح قبل ما تفكر تدخل", "Size the trade correctly before you even think about entering") + "</h1><p>" + T("حدد رأس المال ونسبة المخاطرة، وسعر الدخول والوقف والهدف — والحاسبة هتقولك عدد الأسهم، قيمة الصفقة، R:R، والحد اليومي المقترح. غيّر أي رقم وشوف النتيجة فورًا.", "Enter account size and risk %, plus entry, stop and target — the calculator shows share count, position value, R:R and the suggested daily limit. Change any number and see the result live.") + "</p></div></section>" +
    toolAboutHTML(why, how, based) +
    '<div class="risk-grid"><div class="card risk-form"><div class="card-head"><h3>' + T("🔢 أرقام الصفقة", "🔢 Trade numbers") + '</h3></div><div class="form-grid">' +
    '<label class="field"><span>' + T("رأس المال ($)", "Account size ($)") + '</span><input id="rkAcc" type="number" min="0" step="100" value="' + p.acc + '"></label>' +
    '<label class="field"><span>' + T("نسبة المخاطرة لكل صفقة (%)", "Risk per trade (%)") + '</span><input id="rkPct" type="number" min="0.1" max="5" step="0.05" value="' + p.pct + '"></label>' +
    '<label class="field"><span>' + T("سعر الدخول ($)", "Entry price ($)") + '</span><input id="rkEntry" type="number" min="0.01" step="0.01" value="' + p.entry + '"></label>' +
    '<label class="field"><span>' + T("سعر وقف الخسارة ($)", "Stop-loss price ($)") + '</span><input id="rkStop" type="number" min="0.01" step="0.01" value="' + p.stop + '"></label>' +
    '<label class="field"><span>' + T("سعر الهدف ($)", "Target price ($)") + '</span><input id="rkTarget" type="number" min="0.01" step="0.01" value="' + p.target + '"></label>' +
    '<label class="field"><span>' + T("الحد اليومي للخسارة (%)", "Daily loss limit (%)") + '</span><input id="rkDaily" type="number" min="0" max="20" step="0.5" value="' + p.daily + '"></label></div>' +
    '<div class="preset-row"><span>' + T("جرّب مثال:", "Try an example:") + "</span>" + riskPresets().map((x, i) => '<button class="chip" type="button" data-action="risk-preset" data-idx="' + i + '">' + x.label + "</button>").join("") + "</div>" +
    '<p class="muted tiny">' + T("💡 القاعدة: الوقف هو اللي يحدد الحجم، مش الحجم هو اللي يحدد الوقف. احسب العمولة والانزلاق المحتمل كذلك.", "💡 Rule: the stop determines size, not the other way round. Include commissions and expected slippage too.") + '</p></div><div id="riskResults" class="risk-results"></div></div>' +
    toolRelatedHTML(["cost", "scaleout", "analyzer"]);
}
function readRiskInputs() {
  const g = (id, d) => { const el = $(id); const v = el ? parseFloat(el.value) : NaN; return isFinite(v) ? v : d; };
  return { acc: g("#rkAcc", 5000), pct: g("#rkPct", 0.5), entry: g("#rkEntry", 5), stop: g("#rkStop", 4.9), target: g("#rkTarget", 5.25), daily: g("#rkDaily", 3) };
}
function calcRisk() {
  const box = $("#riskResults"); if (!box) return;
  const v = readRiskInputs(); const riskPS = v.entry - v.stop; const rewardPS = v.target - v.entry;
  const riskAmt = v.acc * v.pct / 100; const shares = riskPS > 0.000001 ? Math.floor(riskAmt / riskPS) : 0;
  const posVal = shares * v.entry; const actualRisk = shares * riskPS; const profit = shares * rewardPS;
  const rr = riskPS > 0.000001 && rewardPS > 0 ? rewardPS / riskPS : null;
  const dailyAmt = v.acc * v.daily / 100; const dailyR = actualRisk > 0 ? dailyAmt / actualRisk : 0;
  const pctOfAcc = v.acc > 0 ? (posVal / v.acc) * 100 : 0;
  const warnings = [];
  if (riskPS <= 0) warnings.push({ tone: "danger", text: T("وقف الخسارة لازم يكون أقل من سعر الدخول في صفقة الشراء.", "The stop loss must be below the entry price for a long trade.") });
  if (rewardPS <= 0) warnings.push({ tone: "danger", text: T("الهدف لازم يكون أعلى من سعر الدخول.", "The target must be above the entry price.") });
  if (riskPS > 0 && shares === 0) warnings.push({ tone: "warn", text: T("المبلغ المخاطَر صغير جدًا مقارنة بمسافة الوقف — بهذه النسبة عدد الأسهم = 0.", "Allowed risk is too small for this stop distance — share count is 0.") });
  if (pctOfAcc > 100) warnings.push({ tone: "danger", text: T("قيمة الصفقة أكبر من رأس المال (" + fmt(pctOfAcc, 0) + "%) — ده يتطلب رافعة مالية. خفّض الحجم أو قلل المخاطرة.", "Position value exceeds account equity (" + fmt(pctOfAcc, 0) + "%) — this needs leverage. Reduce size or risk.") });
  else if (pctOfAcc > 50 && shares > 0) warnings.push({ tone: "warn", text: T("الصفقة بتشكل " + fmt(pctOfAcc, 0) + "% من حسابك. الخسارة محدودة بالوقف، لكن انتبه لتقلب الحساب.", "The position is " + fmt(pctOfAcc, 0) + "% of your account. Loss is capped by the stop, but watch account volatility.") });
  if (rr != null && rr < 1.5) warnings.push({ tone: "warn", text: T("R:R أقل من 1.5 — راجع الهدف أو الوقف أو فكّر في التجاوز.", "R:R below 1.5 — review the target or stop, or consider passing.") });
  if (v.pct > 1) warnings.push({ tone: "warn", text: T("نسبة مخاطرة " + v.pct + "% لكل صفقة تعتبر مرتفعة للسكالبينج خصوصًا للمبتدئ (الشائع 0.25%–0.75%).", v.pct + "% risk per trade is high for scalping, especially for beginners (common range 0.25%–0.75%).") });
  const rrWidth = rr ? clamp((riskPS / (riskPS + rewardPS)) * 100, 8, 92) : 50;
  box.innerHTML = '<div class="res-cards"><div class="res-card primary"><small>' + T("المخاطرة بالدولار (1R)", "Risk in dollars (1R)") + "</small><b>$" + fmt(actualRisk <= 0 ? 0 : actualRisk) + "</b><span>" + fmt(v.pct) + "% " + T("من الحساب", "of account") + '</span></div>' +
    '<div class="res-card"><small>' + T("عدد الأسهم", "Shares") + "</small><b>" + fmt0(shares) + "</b><span>" + (riskPS > 0 ? T("مسافة الوقف", "Stop distance") + " $" + fmt(riskPS) + " " + T("للسهم", "/share") : T("راجع الأرقام", "Check inputs")) + "</span></div>" +
    '<div class="res-card"><small>' + T("قيمة الصفقة", "Position value") + "</small><b>$" + fmt(posVal) + "</b><span>" + fmt(pctOfAcc, 1) + "% " + T("من الحساب", "of account") + "</span></div>" +
    '<div class="res-card ' + (rr != null ? "good" : "") + '"><small>R:R</small><b>' + (rr != null ? fmt(rr, 2) + "R" : "—") + "</b><span>" + (rr != null ? T("ربح محتمل", "Potential profit") + " $" + fmt(profit) : T("أكمل الأرقام", "Complete the numbers")) + "</span></div></div>" +
    '<div class="card rr-visual"><div class="card-head"><h3>' + T("📊 شكل المخاطرة والمكافأة", "📊 Risk vs reward visual") + "</h3></div>" +
    '<div class="price-scale"><div class="ps-item stop"><small>' + T("وقف", "Stop") + "</small><b>$" + fmt(v.stop) + '</b></div><div class="ps-arrow">←</div><div class="ps-item entry"><small>' + T("دخول", "Entry") + "</small><b>$" + fmt(v.entry) + '</b></div><div class="ps-arrow">←</div><div class="ps-item target"><small>' + T("هدف", "Target") + "</small><b>$" + fmt(v.target) + "</b></div></div>" +
    (riskPS > 0 && rewardPS > 0 ? '<div class="rr-bar rtl-bar"><div class="rr-risk" style="width:' + rrWidth + '%">' + T("خسارة", "Loss") + " $" + fmt(actualRisk) + '</div><div class="rr-reward" style="width:' + (100 - rrWidth) + '%">' + T("ربح", "Profit") + " $" + fmt(profit) + "</div></div>" : "") +
    '<div class="daily-box"><span>' + T("🛑 الحد اليومي للخسارة", "🛑 Daily loss limit") + " (" + fmt(v.daily) + "%):</span><b>$" + fmt(dailyAmt) + "</b>" + (actualRisk > 0 ? "<small>≈ " + fmt(dailyR, 1) + " " + T("صفقات خاسرة متتالية (1R) — وبعدها توقف عن التداول لليوم", "consecutive losing trades (1R) — then stop trading for the day") + "</small>" : "") + "</div></div>" +
    (warnings.length ? '<div class="warn-box">' + warnings.map((w) => '<div class="warn-line ' + w.tone + '">' + (w.tone === "danger" ? "⛔ " : "⚠️ ") + w.text + "</div>").join("") + '</div>' : '<div class="ok-box">' + T("✅ الأرقام متناسقة مبدئيًا — فكّر كمان في السيولة والسبريد قبل التنفيذ.", "✅ The numbers look consistent — also consider liquidity and spread before executing.") + "</div>");
}

/* =========================================================
   5) STATS LAB (expectancy + Monte Carlo)
   ========================================================= */
function labPresets() {
  return [
    { label: T("مثال: 45% فوز · ربح 1.5R · مخاطرة 1%", "Example: 45% wins · 1.5R · 1% risk"), win: 45, winR: 1.5, lossR: 1, risk: 1, n: 100, ruin: 30, acc: 5000 },
    { label: T("مثال: 40% فوز · ربح 2R · مخاطرة 2%", "Example: 40% wins · 2R · 2% risk"), win: 40, winR: 2, lossR: 1, risk: 2, n: 100, ruin: 30, acc: 5000 }
  ];
}
function renderLab() {
  const p = labPresets()[0];
  const field = (id, label, val, step, min, max) => '<label class="field"><span>' + label + '</span><input id="' + id + '" type="number" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></label>';
  return '<section class="page-head"><div><span class="pill soft">' + T("🧪 مختبر الأداء", "🧪 Stats Lab") + "</span><h1>" + T("اختبر Edge بالأرقام: توقع، سلاسل خسائر، ومحاكاة 500 مسار", "Stress-test your edge with math: expectancy, losing streaks and 500 simulated paths") + "</h1><p>" + T("أدخل نسبة الفوز ومتوسط الربح/الخسارة بوحدة R ونسبة المخاطرة لكل صفقة، وشوف: التوقع الرياضي، Profit Factor، احتمال الوصول لحد التراجع، وأسوأ 5% من المحاكاة. المحاكاة تعليمية وتفترض استقلال الصفقات ونفس التوزيع — السوق الحقيقي فيه ارتباط وتغير أنظمة.", "Enter win rate, average win/loss in R and risk per trade, and see expectancy, profit factor, probability of hitting your drawdown limit, and the worst 5% of simulations. The simulation is educational and assumes independent trades with fixed payoffs — real markets have correlation and regime shifts.") + "</p></div></section>" +
    '<div class="risk-grid"><div class="card risk-form"><div class="card-head"><h3>' + T("🎛️ مدخلات الاستراتيجية", "🎛️ Strategy inputs") + '</h3></div><div class="form-grid">' +
    field("labWin", T("نسبة الفوز (%)", "Win rate (%)"), p.win, 1, 1, 99) + field("labWinR", T("متوسط الربح (R)", "Average win (R)"), p.winR, 0.1, 0.1, 20) +
    field("labLossR", T("متوسط الخسارة (R)", "Average loss (R)"), p.lossR, 0.1, 0.1, 5) + field("labRisk", T("المخاطرة لكل صفقة (%)", "Risk per trade (%)"), p.risk, 0.05, 0.05, 10) +
    field("labN", T("عدد الصفقات في المحاكاة", "Trades per simulation"), p.n, 10, 10, 1000) + field("labRuin", T("حد التراجع للانهيار (%)", "Ruin drawdown threshold (%)"), p.ruin, 5, 5, 90) +
    field("labAcc", T("رأس المال ($)", "Account ($)"), p.acc, 100, 100, 1000000) + '</div>' +
    '<div class="preset-row"><span>' + T("جرّب:", "Try:") + "</span>" + labPresets().map((x, i) => '<button class="chip" type="button" data-action="lab-preset" data-idx="' + i + '">' + x.label + "</button>").join("") + "</div>" +
    '<p class="muted tiny">' + T("💡 500 مسار عشوائي × عدد الصفقات، بمخاطرة مركبة من رصيد الحساب. النتائج تقديرية للتعليم فقط.", "💡 500 random paths × trades, with risk compounded on current equity. Results are illustrative for education only.") + '</p></div><div id="labResults" class="risk-results"></div></div>';
}
function percentile(sorted, p) { const i = Math.min(sorted.length - 1, Math.max(0, Math.floor(p * (sorted.length - 1)))); return sorted[i]; }
function calcLab() {
  const box = $("#labResults"); if (!box) return;
  const g = (id, d) => { const el = $(id); const v = el ? parseFloat(el.value) : NaN; return isFinite(v) ? v : d; };
  const win = clamp(g("#labWin", 45), 0.1, 99.9) / 100, winR = Math.max(0.01, g("#labWinR", 1.5)), lossR = Math.max(0.01, g("#labLossR", 1));
  const risk = clamp(g("#labRisk", 1), 0.01, 50) / 100, N = clamp(Math.round(g("#labN", 100)), 5, 2000);
  const ruinPct = clamp(g("#labRuin", 30), 1, 95) / 100, acc = Math.max(100, g("#labAcc", 5000));
  const E = win * winR - (1 - win) * lossR; const PF = (1 - win) > 0 ? (win * winR) / ((1 - win) * lossR) : Infinity;
  const be = lossR / (winR + lossR); const expR = E * N;
  const RUNS = 500; const rnd = mulberry(20261224);
  const finals = [], dds = [], streaks = []; let ruins = 0, neg = 0, bigStreak = 0;
  for (let r = 0; r < RUNS; r++) {
    let eq = 1, peak = 1, maxDD = 0, curLoss = 0, maxStreak = 0;
    for (let i = 0; i < N; i++) {
      if (rnd() < win) { eq *= (1 + winR * risk); curLoss = 0; }
      else { eq *= Math.max(0.01, 1 - lossR * risk); curLoss++; if (curLoss > maxStreak) maxStreak = curLoss; }
      if (eq > peak) peak = eq;
      const dd = 1 - eq / peak; if (dd > maxDD) maxDD = dd;
      if (eq <= 0.0001) break;
    }
    finals.push(eq); dds.push(maxDD); streaks.push(maxStreak);
    if (maxDD >= ruinPct) ruins++; if (eq < 1) neg++; if (maxStreak >= 10) bigStreak++;
  }
  finals.sort((a, b) => a - b); dds.sort((a, b) => a - b); streaks.sort((a, b) => a - b);
  const medFinal = percentile(finals, 0.5), p5 = percentile(finals, 0.05), p95 = percentile(finals, 0.95);
  const medDD = percentile(dds, 0.5), p95DD = percentile(dds, 0.95), medStreak = percentile(streaks, 0.5);
  const ruinProb = (ruins / RUNS) * 100, negProb = (neg / RUNS) * 100, bigProb = (bigStreak / RUNS) * 100;
  const edgeTone = E > 0.05 ? "good" : E > 0 ? "" : "primary";
  const fmtPct = (x) => (x >= 0 ? "+" : "") + fmt(x, 1) + "%";
  const insights = [];
  if (E <= 0) insights.push({ t: "danger", x: T("التوقع صفر أو سالب: مع الاستمرار، الانهيار مسألة وقت مهما صغّرت المخاطرة. التصغير بيبطّئ السقوط بس. راجع الاستراتيجية قبل أي زيادة حجم.", "Expectancy is zero or negative: if you keep trading, ruin is only a matter of time regardless of size. Smaller size just slows the fall. Fix the edge before sizing up.") });
  if (E > 0 && ruinProb > 5) insights.push({ t: "warn", x: T("احتمال لمس حد التراجع (" + Math.round(ruinPct * 100) + "%) أعلى من 5% — فكّر في تقليل المخاطرة لكل صفقة أو زيادة العينة قبل الحكم على الاستراتيجية.", "Probability of hitting your drawdown threshold (" + Math.round(ruinPct * 100) + "%) is above 5% — consider lowering risk per trade or growing the sample.") });
  if (risk > 0.02) insights.push({ t: "warn", x: T("المخاطرة لكل صفقة أعلى من 2%: سلاسل الخسائر الطبيعية قد تسبب تراجعًا كبيرًا. الشائع للمتعلم 0.25%–0.75%.", "Risk per trade above 2%: normal losing streaks can cause deep drawdowns. A common learning range is 0.25%–0.75%.") });
  if (E > 0 && ruinProb <= 5 && risk <= 0.02) insights.push({ t: "ok", x: T("التوقع موجب واحتمال الانهيار منخفض عند هذه الإعدادات — بس ده تقدير رياضي بافتراض صفقات مستقلة وثبات التوزيع، مش ضمان.", "Positive expectancy and low ruin probability at these settings — but this is a mathematical estimate assuming independent trades and stable payoffs, not a guarantee.") });
  box.innerHTML = '<div class="res-cards"><div class="res-card ' + edgeTone + '"><small>' + T("التوقع لكل صفقة (E)", "Expectancy per trade (E)") + '</small><b>' + (E >= 0 ? "+" : "") + fmt(E, 3) + 'R</b><span>' + T("متوسط العائد المتوقع لكل صفقة", "Average expected return per trade") + '</span></div>' +
    '<div class="res-card ' + (PF > 1 ? "good" : "") + '"><small>Profit Factor</small><b>' + (isFinite(PF) ? fmt(PF, 2) : "∞") + '</b><span>' + T("إجمالي الأرباح ÷ إجمالي الخسائر", "Gross profit ÷ gross loss") + '</span></div>' +
    '<div class="res-card"><small>' + T("نسبة الفوز التعادلية", "Break-even win rate") + '</small><b>' + fmt(be * 100, 1) + '%</b><span>' + T("المطلوبة بنفس متوسط الربح والخسارة", "Needed with these average win/loss sizes") + '</span></div>' +
    '<div class="res-card"><small>' + T("التوقع على " + N + " صفقة", "Expected R over " + N + " trades") + '</small><b>' + (expR >= 0 ? "+" : "") + fmt(expR, 1) + 'R</b><span>' + T("قبل التكاليف والانزلاق", "Before costs and slippage") + '</span></div></div>' +
    '<div class="card rr-visual"><div class="card-head"><h3>' + T("🎲 محاكاة مونت كارلو — 500 مسار × " + N + " صفقة", "🎲 Monte Carlo — 500 paths × " + N + " trades") + '</h3><span class="card-sub">' + T("مخاطرة " + fmt(risk * 100, 2) + "% · مركبة", fmt(risk * 100, 2) + "% risk · compounded") + "</span></div>" +
    '<div class="lab-grid">' +
    '<div class="res-card"><small>' + T("الوسيط لرأس المال النهائي", "Median final balance") + '</small><b>$' + fmt(acc * medFinal, 0) + '</b><span>' + fmtPct((medFinal - 1) * 100) + '</span></div>' +
    '<div class="res-card"><small>' + T("النطاق 5% – 95%", "5th – 95th percentile") + '</small><b>$' + fmt(acc * p5, 0) + ' – $' + fmt(acc * p95, 0) + '</b><span>' + T("الأسوأ 5% يبدأ من", "The worst 5% start at") + " " + fmtPct((p5 - 1) * 100) + '</span></div>' +
    '<div class="res-card"><small>' + T("وسيط أقصى تراجع", "Median max drawdown") + '</small><b>' + fmt(medDD * 100, 1) + '%</b><span>' + T("وسيط أطول سلسلة خسائر: " + medStreak + " صفقات", "Median longest losing streak: " + medStreak + " trades") + '</span></div>' +
    '<div class="res-card ' + (p95DD > ruinPct ? "primary" : "") + '"><small>' + T("أسوأ 5% من المسارات — أقصى تراجع", "Worst 5% of paths — max drawdown") + '</small><b>' + fmt(p95DD * 100, 1) + '%</b><span>' + T("أسوأ 5% تراجعت على الأقل بهذه النسبة", "The worst 5% fell at least this much") + '</span></div>' +
    '<div class="res-card ' + (ruinProb > 5 ? "primary" : "") + '"><small>' + T("احتمال لمس حد التراجع", "Probability of hitting ruin limit") + '</small><b>' + fmt(ruinProb, 1) + '%</b><span>' + T("حد التراجع المختار: −" + Math.round(ruinPct * 100) + "%", "Chosen drawdown threshold: −" + Math.round(ruinPct * 100) + "%") + '</span></div>' +
    '<div class="res-card ' + (bigProb > 25 ? "primary" : "") + '"><small>' + T("احتمال سلسلة ≥ 10 خسائر", "Probability of a ≥10-loss streak") + '</small><b>' + fmt(bigProb, 1) + '%</b><span>' + T("خلال " + N + " صفقة في مسار واحد", "Within " + N + " trades in a single path") + '</span></div>' +
    '<div class="res-card"><small>' + T("احتمال إنهاء المسار بخسارة", "Probability of ending negative") + '</small><b>' + fmt(negProb, 1) + '%</b><span>' + T("رغم التوقع " + (E >= 0 ? "الموجب" : "السالب"), "Despite " + (E >= 0 ? "positive" : "negative") + " expectancy") + '</span></div>' +
    '<div class="res-card"><small>' + T("متوسط فترة الخسائر الأولية", "Typical losing run") + '</small><b>' + medStreak + ' ' + T("صفقات", "trades") + '</b><span>' + T("متوسط أطول سلسلة في المسار", "Median longest streak per path") + '</span></div></div></div>' +
    (insights.length ? '<div class="' + (E <= 0 ? "warn-box" : "warn-box") + '">' + insights.map((x) => '<div class="warn-line ' + x.t + '">' + (x.t === "danger" ? "⛔ " : x.t === "warn" ? "⚠️ " : "✅ ") + x.x + "</div>").join("") + "</div>" : "");
}

/* =========================================================
   6) TRADE SIMULATOR
   ========================================================= */
const SIM_GOOD_ENTER = { "break-retest": true, "false-break": false, "vwap-bounce": true, "fomo-run": false, "ema-pullback": true, "hod-break": true, "offering": false, "vwap-loss": false };
const SIM_ORDER = ["break-retest", "false-break", "vwap-bounce", "fomo-run", "ema-pullback", "hod-break", "offering", "vwap-loss"];
function initSim(risk) { ui.sim = { stage: "playing", risk: risk || 0.5, order: SIM_ORDER.slice(), idx: 0, balance: SIM_START_BALANCE, startBalance: SIM_START_BALANCE, log: [], current: null }; }
function simulateTrade(sc, riskPct, balance) {
  const plan = sc.plan; const candles = buildCandles(sc); const riskPerShare = plan.entry - plan.stop;
  const riskAmt = balance * riskPct / 100; const shares = Math.max(0, Math.floor(riskAmt / riskPerShare));
  if (shares < 1) return { valid: false };
  let exit = "end", exitIdx = candles.length - 1, exitPrice = candles[candles.length - 1].c;
  for (let i = sc.decisionIndex + 1; i < candles.length; i++) {
    const c = candles[i];
    if (c.l <= plan.stop) { exit = "stop"; exitIdx = i; exitPrice = plan.stop; break; }
    if (c.h >= plan.target) { exit = "target"; exitIdx = i; exitPrice = plan.target; break; }
  }
  const pnl = shares * (exitPrice - plan.entry); const rMult = pnl / (shares * riskPerShare);
  return { valid: true, shares, riskAmt: shares * riskPerShare, pnl, rMult, exit, exitIdx, exitPrice, plan };
}
function simHeaderHTML(S) {
  const dots = '<div class="step-dots">' + S.order.map((id, i) => '<span class="step-dot ' + (i === S.idx ? "cur" : "") + " " + (i < S.idx ? "ok" : "") + '">' + (i + 1) + "</span>").join("") + "</div>";
  return '<div class="sim-topbar"><div><small>' + T("الرصيد الورقي", "Paper balance") + '</small><b>$' + fmt(S.balance) + '</b></div><div><small>' + T("المخاطرة لكل صفقة", "Risk per trade") + '</small><b>' + S.risk + '%</b></div><div><small>' + T("الصفقة", "Trade") + " " + (S.idx + 1) + " " + T("من", "of") + " " + S.order.length + '</small><div class="sim-mini-progress"><div style="width:' + Math.round((S.idx / S.order.length) * 100) + '%"></div></div></div>' + dots + "</div>";
}
function renderSim() {
  if (!ui.sim || ui.sim.stage === "intro" || ui.sim.stage === "done") return renderSimIntro();
  const S = ui.sim; const sc = getScenario(S.order[S.idx]);
  const head = '<section class="page-head"><div><span class="pill soft">' + T("🎮 محاكي الصفقة", "🎮 Trade Simulator") + "</span><h1>" + T("اتداول على حساب ورقي — والالتزام أهم من الربح", "Trade a paper account — discipline matters more than profit") + "</h1><p>" + T("كل فرصة بتظهر لحد لحظة القرار. اختار: تدخل بالخطة (حجم الصفقة يُحسب تلقائيًا من المخاطرة) ولا تتجاوز؟ وبعدها تظهر النتيجة.", "Each opportunity appears up to the decision point. Decide: enter according to plan (position size is calculated automatically from risk) or skip? Then the outcome is revealed.") + "</p></div></section>" + simHeaderHTML(S);
  if (S.stage === "playing") {
    const dec = sc.decisionIndex;
    return head + '<article class="card sim-card"><div class="sim-sc-head"><div><span class="pill soft">' + sc.tag + "</span><h2>" + sc.title + "</h2><p>" + sc.context + '</p></div><button class="btn ghost small" type="button" data-action="go-lesson" data-module="' + sc.lessonRef.split("l")[0] + '" data-lesson="' + sc.lessonRef + '">' + T("📖 الدرس", "📖 Lesson") + "</button></div>" + chartLegendHTML(sc) + '<div class="chart-wrap">' + chartSVG(sc, dec + 1, { decisionIndex: dec, revealed: false }) + "</div>" +
      '<div class="sim-plan-preview"><span>' + T("لو دخلت: الدخول", "If entered: entry") + " <b>$" + fmt(sc.plan.entry) + '</b></span><span>' + T("الوقف", "Stop") + ' <b class="down">$' + fmt(sc.plan.stop) + '</b></span><span>' + T("الهدف", "Target") + ' <b class="up">$' + fmt(sc.plan.target) + '</b></span><span>R:R <b>' + fmt((sc.plan.target - sc.plan.entry) / (sc.plan.entry - sc.plan.stop), 1) + "R</b></span></div>" +
      '<div class="decision-btns"><button class="btn take" type="button" data-action="sim-choose" data-choice="enter">' + T("🟢 ادخل الصفقة حسب الخطة", "🟢 Enter according to plan") + '</button><button class="btn skip" type="button" data-action="sim-choose" data-choice="skip">' + T("⏭️ تجاوز الفرصة", "⏭️ Skip this opportunity") + "</button></div></article>";
  }
  const fb = S.current; const goodEnter = SIM_GOOD_ENTER[sc.id];
  let tone, title, text;
  if (fb.choice === "enter") {
    if (goodEnter) { tone = "ok"; title = T("✅ قرار مطابق للخطة", "✅ Plan-consistent decision"); text = T("دخلت في إعداد صحيح والنتيجة " + (fb.trade.pnl >= 0 ? "رابحة" : "خاسرة") + " — المهم إنك التزمت بالخطة وحجم الصفقة.", "You entered a valid setup and the result was " + (fb.trade.pnl >= 0 ? "a win" : "a loss") + " — what matters is that you followed the plan and position size."); }
    else { tone = "danger"; title = T("⚠️ مخالفة للخطة", "⚠️ Rule violation"); text = T("ده مش إعداد دخول أصلي (امتداد/كسر فاشل). الدخول هنا خالف قواعد الفلتر والشروط.", "This is not a valid long setup (extension / failed break). Entering here broke the filter rules and conditions."); }
  } else {
    if (goodEnter) { tone = "warn"; title = T("🟡 فرصة فائتة (مش مخالفة)", "🟡 Missed opportunity (not a violation)"); text = T("التجاوز مش مخالفة، لكن السيناريو ده كان إعداد دخول صحيح. راجع شروط النمط عشان تثقه أكتر.", "Skipping is not a violation, but this scenario was a valid long setup. Review the pattern conditions to build confidence."); }
    else { tone = "ok"; title = T("✅ قرار مطابق للخطة", "✅ Plan-consistent decision"); text = T("التجاوز كان القرار الصح — السيناريو ده كان فخًا/امتدادًا مش إعداد دخول.", "Skipping was the right call — this scenario was a trap/extension, not a valid long setup."); }
  }
  const t = fb.trade;
  const tradeBox = t && t.valid ? '<div class="trade-result ' + (t.pnl >= 0 ? "win" : "loss") + '"><div class="tr-head">' + (fb.choice === "enter" ? T("نتيجة الصفقة", "Trade result") : T("لو كنت دخلت الصفقة", "If you had entered")) + '</div><div class="tr-grid"><div><small>' + T("عدد الأسهم", "Shares") + '</small><b>' + fmt0(t.shares) + '</b></div><div><small>' + T("المخاطرة (1R)", "Risk (1R)") + '</small><b>$' + fmt(t.riskAmt) + '</b></div><div><small>' + T("سعر الخروج", "Exit price") + '</small><b>$' + fmt(t.exitPrice) + '</b></div><div><small>' + T("النتيجة", "Result") + '</small><b class="' + (t.pnl >= 0 ? "up" : "down") + '">' + (t.pnl >= 0 ? "+" : "−") + "$" + fmt(Math.abs(t.pnl)) + " (" + (t.rMult >= 0 ? "+" : "−") + fmt(Math.abs(t.rMult), 2) + 'R)</b></div></div>' + '<div class="tr-reason">' + (t.exit === "target" ? T("🎯 السعر وصل الهدف عند $" + fmt(t.exitPrice) + ".", "🎯 Price reached the target at $" + fmt(t.exitPrice) + ".") : t.exit === "stop" ? T("🛑 السعر لمس الوقف عند $" + fmt(t.exitPrice) + " وخرجنا بخسارة محددة.", "🛑 Price hit the stop at $" + fmt(t.exitPrice) + " and we exited with a defined loss.") : T("⏱ انتهى الشارت والسعر عند $" + fmt(t.exitPrice) + " وتم الإغلاق.", "⏱ The chart ended at $" + fmt(t.exitPrice) + " and the trade was closed.")) + "</div></div>" : '<div class="warn-box">⚠️ ' + T("المبلغ المخاطَر صغير جدًا لحجم الصفقة — مش قادر يفتح سهم واحد بهذه النسبة.", "Allowed risk is too small for this stop — cannot open even one share at this risk.") + "</div>";
  return '<section class="page-head"><div><span class="pill soft">' + T("🎮 محاكي الصفقة", "🎮 Trade Simulator") + "</span><h1>" + T("النتيجة بعد القرار", "Outcome after the decision") + "</h1><p>" + T("الشارت اتكشف بالكامل. راجع قرارك والنتيجة، وبعدها كمّل للفرصة التالية.", "The chart is fully revealed. Review your decision and the result, then move to the next opportunity.") + "</p></div></section>" + simHeaderHTML(S) +
    '<article class="card sim-card sim-feedback"><div class="sim-sc-head"><div><span class="pill soft">' + sc.tag + "</span><h2>" + sc.title + '</h2></div><button class="btn ghost small" type="button" data-action="go-lesson" data-module="' + sc.lessonRef.split("l")[0] + '" data-lesson="' + sc.lessonRef + '">' + T("📖 الدرس", "📖 Lesson") + "</button></div>" + chartLegendHTML(sc) + '<div class="chart-wrap">' + chartSVG(sc, sc.closes.length, { decisionIndex: sc.decisionIndex, revealed: true }) + "</div>" +
    '<div class="feedback ' + tone + '"><b>' + title + ". </b>" + text + "<br><span>" + sc.outcome + "</span></div>" + tradeBox +
    '<div class="sim-balance-line">' + T("الرصيد بعد القرار:", "Balance after decision:") + " <b>$" + fmt(S.balance) + '</b> <span>(' + T("البداية", "start") + " $" + fmt(S.startBalance) + ")</span></div>" +
    '<div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="sim-next">' + (S.idx + 1 < S.order.length ? T("الفرصة التالية ←", "Next opportunity →") : T("عرض النتيجة النهائية 🏁", "Show final results 🏁")) + "</button></div></article>";
}
function renderSimIntro() {
  const S = ui.sim;
  if (S && S.stage === "done") {
    const ret = (S.balance - S.startBalance) / S.startBalance * 100;
    const violations = S.log.filter((l) => l.choice === "enter" && !SIM_GOOD_ENTER[l.id]).length;
    const missed = S.log.filter((l) => l.choice === "skip" && SIM_GOOD_ENTER[l.id]).length;
    const rows = S.log.map((l, i) => { const sc = getScenario(l.id); return "<tr><td>" + (i + 1) + "</td><td>" + (sc ? sc.title : l.id) + "</td><td>" + (l.choice === "enter" ? T("دخول", "Enter") : T("تجاوز", "Skip")) + '</td><td class="' + (l.choice === "enter" && l.pnl >= 0 ? "up" : l.choice === "enter" ? "down" : "") + '">' + (l.choice === "enter" ? (l.pnl >= 0 ? "+" : "−") + "$" + fmt(Math.abs(l.pnl)) : "—") + '</td><td class="' + (l.ruleOk ? "up" : l.choice === "enter" ? "down" : "") + '">' + (l.ruleOk ? T("مطابق", "Compliant") : l.choice === "enter" ? T("مخالفة", "Violation") : T("فرصة فائتة", "Missed")) + "</td></tr>"; }).join("");
    const disciplinePct = clamp(100 - violations * 25, 0, 100);
    return '<section class="page-head"><div><span class="pill soft">' + T("🎮 محاكي الصفقة", "🎮 Trade Simulator") + "</span><h1>" + T("النتيجة النهائية للجلسة الورقية", "Final paper-session results") + "</h1></div></section>" +
      '<article class="card summary-card"><div class="summary-hero"><div class="score-ring" style="--p:' + disciplinePct + '"><div><b>' + disciplinePct + '%</b><small>' + T("التزام", "Discipline") + '</small></div></div><div><h2>' + (violations === 0 ? T("🎉 صفر مخالفات! انضباط ممتاز", "🎉 Zero violations! Excellent discipline") : T("راجع قراراتك — الانضباط بيتحسن بالتكرار", "Review your decisions — discipline improves with repetition")) + '</h2><p>' + T("النتيجة المالية:", "Financial result:") + ' <b class="' + (ret >= 0 ? "up" : "down") + '">' + (ret >= 0 ? "+" : "") + fmt(ret, 2) + '%</b> · ' + T("الرصيد النهائي", "Final balance") + " <b>$" + fmt(S.balance) + "</b> · " + T("مخالفات القواعد:", "Rule violations:") + " <b>" + violations + "</b> · " + T("فرص فائتة:", "Missed opportunities:") + " <b>" + missed + "</b></p></div></div>" +
      '<div class="table-wrap"><table class="tbl"><thead><tr><th>#</th><th>' + T("الفرصة", "Opportunity") + "</th><th>" + T("قرارك", "Your call") + "</th><th>" + T("النتيجة", "Result") + "</th><th>" + T("التقييم", "Grade") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
      '<div class="callout info"><div class="callout-title">' + T("💡 الدرس", "💡 Lesson") + "</div><p>" + T("في السكالبينج، القرار الصح مش دايمًا هو الصفقة الرابحة. الالتزام بالنظام، حجم الصفقة المحسوب، وتجنب الفخاخ هي اللي بتحميك على المدى الطويل. كرر المحاكي بمستويات مخاطرة مختلفة وشوف الفرق.", "In scalping, the right decision is not always the winning trade. Following the system, calculated size and avoiding traps protect you over the long run. Repeat the simulator at different risk levels and notice the difference.") + '</p></div><div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="sim-restart-intro">' + T("🔁 جلسة جديدة", "🔁 New session") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="risk">' + T("🧮 حاسبة المخاطر", "🧮 Risk Calculator") + '</button></div></article>';
  }
  const risk = S && S.risk ? S.risk : 0.5;
  return '<section class="page-head"><div><span class="pill soft">' + T("🎮 محاكي الصفقة", "🎮 Trade Simulator") + "</span><h1>" + T("خد قرارات حقيقية على حساب ورقي — بدون فلوس حقيقية", "Make real decisions on a paper account — no real money") + "</h1><p>" + T("ثماني فرص متتالية على شارتات حقيقية الشكل. في كل فرصة تختار دخول أو تجاوز، والشارت بيكشف اللي حصل بعد قرارك. الصفقة الداخلة حجمها بيتحسب أوتوماتيك من نسبة المخاطرة والرصيد.", "Eight consecutive opportunities on realistic charts. Each time you choose enter or skip, and the chart reveals what happened next. Any entry is sized automatically from your risk % and balance.") + "</p></div></section>" +
    '<div class="sim-intro-grid"><article class="card"><h3>' + T("📋 قواعد اللعبة", "📋 Game rules") + '</h3><ul class="lesson-list"><li>' + T("رصيد البداية: <b>$5,000</b> (ورقي بالكامل).", "Starting balance: <b>$5,000</b> (100% paper).") + "</li><li>" + T("لكل دخول: حجم الصفقة = (الرصيد × نسبة المخاطرة) ÷ مسافة الوقف.", "Each entry: size = (balance × risk %) ÷ stop distance.") + "</li><li>" + T("الصفقة بتقفل عند الهدف أو الوقف (الأول اللي يتلمس)، أو عند آخر شمعة.", "The trade exits at target or stop (whichever is touched first), or at the last candle.") + "</li><li>" + T("التقييم الأساسي على <b>التزامك بالقواعد</b> مش على الربح.", "The main grade is <b>rule adherence</b>, not profit.") + "</li><li>" + T("التجاوز مش مخالفة — لكن الدخول في فخ/امتداد مخالفة.", "Skipping is not a violation — entering a trap/extension is.") + "</li></ul></article>" +
    '<article class="card"><h3>' + T("⚙️ اختر نسبة المخاطرة لكل صفقة", "⚙️ Pick risk per trade") + '</h3><div class="risk-pick">' + SIM_RISK_OPTIONS.map((r) => '<button class="risk-opt ' + (risk === r ? "active" : "") + '" type="button" data-action="sim-setrisk" data-risk="' + r + '"><b>' + r + '%</b><small>' + (r === 0.25 ? T("متحفظ", "Conservative") : r === 0.5 ? T("شائع للمتعلمين", "Common for learners") : T("أعلى — يحتاج خبرة", "Higher — needs experience")) + "</small></button>").join("") + '</div><div class="risk-example">' + T("لو الرصيد $5,000 ومخاطرة 0.5% → تخاطر بـ $25 في الصفقة. دخول 5.05 ووقف 4.94 (مسافة 0.11$) → <b>227 سهم</b>.", "With $5,000 and 0.5% risk → you risk $25 per trade. Entry 5.05, stop 4.94 (distance $0.11) → <b>227 shares</b>.") + '</div><button class="btn primary lg full" type="button" data-action="sim-start">' + T("🚀 ابدأ الجلسة", "🚀 Start session") + "</button></article></div>";
}

/* =========================================================
   7) PLATFORM SETUP
   ========================================================= */
function setupStats() {
  const groups = getSetupGroups(); const total = groups.reduce((n, g) => n + g.items.length, 0);
  const done = groups.reduce((n, g) => n + g.items.filter((it) => state.setup && state.setup[it.id]).length, 0);
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0, all: total > 0 && done === total };
}
function renderSetup() {
  const groups = getSetupGroups(); const st = setupStats();
  const groupsHTML = groups.map((g, gi) => {
    const gdone = g.items.filter((it) => state.setup && state.setup[it.id]).length;
    return '<div class="card setup-group"><div class="card-head"><h3>' + g.icon + " " + g.title + '</h3><span class="card-sub setup-gcount" data-group="' + gi + '">' + gdone + " / " + g.items.length + "</span></div>" +
      '<div class="prep-list">' + g.items.map((it) => { const on = !!(state.setup && state.setup[it.id]); return '<label class="prep-item ' + (on ? "on" : "") + '"><input type="checkbox" data-action="setup-check" data-id="' + it.id + '"' + (on ? " checked" : "") + '><span class="prep-box"></span><span class="prep-text">' + it.text + "</span></label>"; }).join("") + "</div></div>";
  }).join("");
  const side = '<aside class="setup-side"><div class="card setup-progress-card"><div class="ring" id="setupRing" style="--p:' + st.pct + ';--c:#7ab8ff"><div><b id="setupRingPct">' + st.pct + '%</b><small id="setupRingCount">' + st.done + " / " + st.total + '</small></div></div><h3>' + T("تقدم تجهيز المنصة", "Platform setup progress") + '</h3><p class="muted small" id="setupXpNote">' + (st.all ? T("🎉 مبروك! منصتك جاهزة نظريًا — +20 XP مكتسبة. كمّل تدريب على الديمو.", "🎉 Congrats! Your platform is ready on paper — +20 XP earned. Keep practising on demo.") : T("كمّل كل المهام وهتاخد +20 XP لما تخلص. جرّب على الديمو الأول قبل أي حساب حقيقي.", "Complete all tasks to earn +20 XP. Practise on demo before any real account.")) + '</p><div class="setup-bar"><div id="setupBarFill" style="width:' + st.pct + '%"></div></div></div>' +
    '<div class="card bracket-builder"><div class="card-head"><h3>' + T("🧾 جرّب بناء أمر مرتبط", "🧾 Build an attached order") + '</h3><span class="card-sub">Bracket + OCA</span></div><p class="muted small">' + T("عدّل الأرقام وشوف شكل الأوامر اللي هتتوضع على المنصة مع الدخول.", "Adjust the numbers and see the orders that would rest with the entry.") + '</p><div class="bo-grid">' +
    '<label class="field"><span>' + T("عدد الأسهم", "Shares") + '</span><input id="boShares" type="number" min="1" step="1" value="250"></label><label class="field"><span>' + T("سعر الدخول ($)", "Entry price ($)") + '</span><input id="boEntry" type="number" step="0.01" value="5.05"></label><label class="field"><span>' + T("وقف الخسارة ($)", "Stop loss ($)") + '</span><input id="boStop" type="number" step="0.01" value="4.94"></label><label class="field"><span>' + T("الهدف ($)", "Target ($)") + '</span><input id="boTarget" type="number" step="0.01" value="5.27"></label></div>' +
    '<div id="bracketOut" class="bracket-out"></div></div>' +
    '<div class="card setup-links"><h3>' + T("📚 عايز تفهم أكتر؟", "📚 Want the full detail?") + '</h3><p class="muted small">' + T("كل موضوعات المنصة مشروحة في الوحدة الثامنة مع وسائل إيضاح وصور.", "Every platform topic is explained in Module 8 with diagrams and walkthroughs.") + '</p><div class="row gap"><button class="btn primary small" type="button" data-action="open-module" data-module="m8">' + T("🖥️ افتح الوحدة", "🖥️ Open module") + '</button><button class="btn ghost small" type="button" data-action="open-quiz" data-module="m8">' + T("🧪 اختبر الوحدة", "🧪 Module quiz") + '</button><button class="btn ghost small" type="button" data-action="go-lesson" data-module="m8" data-lesson="m8l6">' + T("📖 درس الأوامر المرتبطة", "📖 Attached orders lesson") + "</button></div></div></aside>";
  return '<section class="page-head"><div><span class="pill soft">' + T("🖥️ تجهيز المنصة", "🖥️ Platform Setup") + "</span><h1>" + T("جهّز منصتك خطوة بخطوة — قبل أول جلسة", "Set up your platform step by step — before your first session") + "</h1><p>" + T("قائمة مهام عملية مبنية على موضوعات إعداد المنصات (IBKR/TWS وCPRO/cPro): الحساب والتسعير، البيانات والشارت، التنفيذ وتنظيم الشاشة، وإعداد CPRO والديمو. علّم على كل خطوة خلصتها — ولما تكمّل الكل تاخد +20 XP. دي خطوات تعليمية وليست توصية بوسيط أو حساب معين.", "A hands-on task list built on platform-setup topics (IBKR/TWS and CPRO/cPro): account & pricing, data & charts, execution & workspace, plus CPRO and demo setup. Tick each step you finish — complete them all for +20 XP. Educational steps, not a recommendation of any broker or account.") + '</p></div><div class="mini-score"><b id="setupPctSmall">' + st.pct + '%</b><span id="setupCountSmall">' + st.done + " " + T("من", "of") + " " + st.total + "</span></div></section>" +
    '<div class="setup-grid"><div class="setup-main">' + groupsHTML + "</div>" + side + "</div>";
}
function updateSetupUI() {
  const groups = getSetupGroups(); const st = setupStats();
  const ring = $("#setupRing"); if (ring) ring.style.setProperty("--p", st.pct);
  const pct = $("#setupRingPct"); if (pct) pct.textContent = st.pct + "%";
  const cnt = $("#setupRingCount"); if (cnt) cnt.textContent = st.done + " / " + st.total;
  const fill = $("#setupBarFill"); if (fill) fill.style.width = st.pct + "%";
  const note = $("#setupXpNote"); if (note) note.textContent = st.all ? T("🎉 مبروك! منصتك جاهزة نظريًا — +20 XP مكتسبة. كمّل تدريب على الديمو.", "🎉 Congrats! Your platform is ready on paper — +20 XP earned. Keep practising on demo.") : T("كمّل كل المهام وهتاخد +20 XP لما تخلص. جرّب على الديمو الأول قبل أي حساب حقيقي.", "Complete all tasks to earn +20 XP. Practise on demo before any real account.");
  const sp = $("#setupPctSmall"); if (sp) sp.textContent = st.pct + "%";
  const scnt = $("#setupCountSmall"); if (scnt) scnt.textContent = st.done + " " + T("من", "of") + " " + st.total;
  $$(".setup-gcount").forEach((el) => { const g = groups[+el.dataset.group]; if (g) el.textContent = g.items.filter((it) => state.setup && state.setup[it.id]).length + " / " + g.items.length; });
  $$('[data-action="setup-check"]').forEach((cb) => { const on = !!(state.setup && state.setup[cb.dataset.id]); cb.checked = on; const lab = cb.closest(".prep-item"); if (lab) lab.classList.toggle("on", on); });
}
function toggleSetup(id, checked) {
  const before = setupStats().all; state.setup = state.setup || {};
  if (checked) state.setup[id] = true; else delete state.setup[id];
  persist(); updateSetupUI(); updateTopbarStats(); updateNavBadges();
  if (setupStats().all && !before) { showToast(T("🎉 مبروك! جهّزت منصتك — +20 XP", "🎉 Congrats! Platform setup complete — +20 XP")); burstConfetti(); }
}
function updateBracketOutput() {
  const out = $("#bracketOut"); if (!out) return;
  const g = (id, d) => { const el = $(id); if (!el) return d; const v = parseFloat(el.value); return isFinite(v) ? v : d; };
  const shares = Math.floor(g("#boShares", 250)), entry = g("#boEntry", 5.05), stop = g("#boStop", 4.94), target = g("#boTarget", 5.27);
  const riskPS = entry - stop, rewardPS = target - entry; const errs = [];
  if (shares < 1) errs.push(T("عدد الأسهم لازم يكون 1 على الأقل.", "Share count must be at least 1."));
  if (riskPS <= 0) errs.push(T("وقف الخسارة لازم يكون أقل من سعر الدخول في صفقة الشراء.", "The stop loss must be below the entry price for a long trade."));
  if (rewardPS <= 0) errs.push(T("الهدف لازم يكون أعلى من سعر الدخول.", "The target must be above the entry price."));
  if (errs.length) { out.innerHTML = '<div class="warn-box">' + errs.map((er) => '<div class="warn-line danger">⛔ ' + er + "</div>").join("") + "</div>"; return; }
  const riskAmt = shares * riskPS, profit = shares * rewardPS, rr = rewardPS / riskPS;
  out.innerHTML = '<div class="bo-legs"><div class="bo-leg entry"><small>' + T("أمر الدخول", "Entry order") + "</small><b>BUY " + fmt0(shares) + " — LMT @ $" + fmt(entry) + '</b></div><div class="bo-arrow">↳ ' + T("عند التنفيذ يتعلق أمرين OCA:", "On fill, two OCA orders attach:") + '</div><div class="bo-leg stop"><small>' + T("وقف الخسارة المرفق", "Attached stop loss") + "</small><b>SELL " + fmt0(shares) + " — STP @ $" + fmt(stop) + '</b><span>' + T("خسارة متوقعة ≈", "Expected loss ≈") + " $" + fmt(riskAmt) + " (1R)</span></div>" +
    '<div class="bo-leg tp"><small>' + T("جني الربح المرفق", "Attached take profit") + "</small><b>SELL " + fmt0(shares) + " — LMT @ $" + fmt(target) + '</b><span>' + T("ربح متوقع ≈", "Expected gain ≈") + " $" + fmt(profit) + " (" + fmt(rr, 2) + "R)</span></div></div>" +
    '<div class="bo-summary"><b>R:R = ' + fmt(rr, 2) + 'R</b> · ' + T("المخاطرة", "Risk") + " $" + fmt(riskAmt) + " · " + T("المكسب المحتمل", "Potential gain") + " $" + fmt(profit) + "<br><small>" + T("OCA: تنفيذ الوقف يلغي الهدف والعكس — والأوامر تفضل على السيرفر. جرّبها على الديمو.", "OCA: filling the stop cancels the target and vice versa — orders rest on the server. Test it on demo.") + "</small></div>";
}
