/* =========================================================
   Scalp Academy — Toolkit (v3.1)
   Shared "Why / How / Based on" panels, related-tool links,
   Costs & Break-even calculator, Scale-out Planner.
   ========================================================= */

/* ---------------- Small formatting helpers ---------------- */
const bdi = (s) => '<bdi dir="ltr">' + s + "</bdi>";
function sMoney(v) {
  v = Number(v) || 0;
  const s = v > 0.004 ? "+$" + fmt(v, 2) : v < -0.004 ? "−$" + fmt(-v, 2) : "$0.00";
  return '<bdi dir="ltr">' + s + "</bdi>";
}
function sR(v, forcePlus) {
  v = Number(v) || 0;
  const sign = v > 0.0005 || (forcePlus && v > -0.0005) ? "+" : v < -0.0005 ? "−" : "";
  return '<bdi dir="ltr">' + sign + fmt(Math.abs(v), 2) + "R</bdi>";
}

/* ---------------- Shared tool panels ---------------- */
function navItemByView(view) {
  for (const g of NAV) {
    const it = g.items.find((x) => x.view === view);
    if (it) return it;
  }
  return null;
}
function toolAboutHTML(why, how, based) {
  const col = (cls, ic, title, body) =>
    '<div class="ta-card ' + cls + '"><div class="ta-head"><span class="ta-ic" aria-hidden="true">' + ic + "</span><b>" + title + "</b></div><p>" + body + "</p></div>";
  return '<section class="tool-about" aria-label="' + T("عن الأداة: ليه وإزاي ومبنية على إيه", "About this tool: why, how and based on what") + '">' +
    col("why", "🎯", T("ليه الأداة دي؟", "Why this tool?"), why) +
    col("how", "🛠️", T("إزاي تستخدمها؟", "How to use it"), how) +
    col("based", "📚", T("مبنية على إيه؟", "Based on what?"), based) +
    "</section>";
}
function toolRelatedHTML(views) {
  const items = (views || []).map(navItemByView).filter(Boolean);
  if (!items.length) return "";
  return '<section class="tool-related" aria-label="' + T("أدوات ذات صلة", "Related tools") + '"><span class="tr-label">' + T("🧰 أدوات ذات صلة:", "🧰 Related tools:") + "</span>" +
    items.map((it) => '<button class="tr-btn" type="button" data-action="nav" data-view="' + it.view + '"><span aria-hidden="true">' + it.icon + "</span>" + T(it.ar, it.en) + "</button>").join("") +
    "</section>";
}

/* =========================================================
   1) COSTS & BREAK-EVEN CALCULATOR
   ========================================================= */
function costPresets() {
  return [
    { label: T("500 سهم · شراء · 5.00 ← 5.10", "500 sh · Long · 5.00 → 5.10"), shares: 500, comm: 0.005, min: 1, entry: 5.0, exit: 5.1, slip: 0.5, side: "long" },
    { label: T("100 سهم · الحد الأدنى للعمولة", "100 sh · minimum commission"), shares: 100, comm: 0.005, min: 1, entry: 5.0, exit: 5.05, slip: 1, side: "long" },
    { label: T("1,000 سهم · بيع (Short) · 3.00 ← 2.95", "1,000 sh · Short · 3.00 → 2.95"), shares: 1000, comm: 0.005, min: 1, entry: 3.0, exit: 2.95, slip: 1, side: "short" }
  ];
}
function renderCost() {
  const p = costPresets()[0];
  const side = ui.costSide === "short" ? "short" : "long";
  const field = (id, label, val, step, min) =>
    '<label class="field"><span>' + label + '</span><input id="' + id + '" type="number" inputmode="decimal" min="' + min + '" step="' + step + '" value="' + val + '"></label>';
  const sideBtns = '<span class="tool-seg-label">' + T("اتجاه الصفقة", "Trade direction") + '</span><div class="tool-seg" role="group" aria-label="' + T("اتجاه الصفقة", "Trade direction") + '">' +
    '<button type="button" class="' + (side === "long" ? "active long" : "") + '" data-action="cost-side" data-side="long">' + T("📈 شراء (Long)", "📈 Long") + "</button>" +
    '<button type="button" class="' + (side === "short" ? "active short" : "") + '" data-action="cost-side" data-side="short">' + T("📉 بيع (Short)", "📉 Short") + "</button></div>";
  const why = T(
    "في السكالبينج بتدخل وتخرج كتير وبحركة سعرية صغيرة. العمولة والانزلاق ممكن يقلبوا صفقة «رابحة» على الشارت لخسارة صافية، أو ياكلوا معظم الربح من غير ما تحس. الحاسبة دي بتوريك التكلفة الحقيقية وحركة التعادل المطلوبة قبل ما تحسب أي ربح.",
    "Scalping means many entries and exits with tiny price moves. Commissions and slippage can turn a trade that looks like a winner on the chart into a net loss, or quietly eat most of the profit. This calculator shows the real cost and the break-even move before you count any profit.");
  const how = T(
    "اختار شراء أو بيع، واكتب عدد الأسهم، العمولة لكل سهم، الحد الأدنى لكل أمر، الانزلاق المتوقع لكل جهة، وسعري الدخول والخروج. النتيجة فورًا: صافي الربح بعد التكاليف، إجمالي التكلفة، حركة السعر المطلوبة للتعادل (¢/سهم) وسعر التعادل، ونسبة التكاليف من قيمة الصفقة ومن الربح الإجمالي. جرّب مثال من الأزرار أو غيّر أي رقم.",
    "Pick Long or Short, then enter shares, commission per share, minimum per order, expected slippage per side, and entry/exit prices. Instantly you get net P&L after costs, total cost, the break-even move (¢/share) and break-even price, plus costs as a share of the position and of gross profit. Try a preset or change any number.");
  const based = T(
    "على نموذج العمولة المستخدم في مكتب التداول وفي درس IBKR (الوحدة 8): عمولة لكل سهم بحد أدنى لكل أمر — الافتراضي $0.005 للسهم و$1 حد أدنى لكل أمر (تقديري وقابل للتغيير حسب الوسيط والبلد) — مع احتساب الانزلاق لكل جهة (دخول وخروج). ده تقدير تعليمي وليس بيان تكاليف رسمي من أي وسيط.",
    "Based on the commission model used in the Trading Desk and the IBKR lesson (Module 8): per-share commission with a minimum per order — default $0.005/share and $1 minimum per order (an estimate that varies by broker and country) — plus slippage on each side (entry and exit). This is an educational estimate, not an official broker fee schedule.");
  return '<section class="page-head"><div><span class="pill soft">' + T("🧾 حاسبة التكاليف والتعادل", "🧾 Costs & Break-even Calculator") + "</span><h1>" + T("قبل ما تحسب الربح… احسب تكلفة الصفقة", "Before you count the profit… count the cost") + "</h1><p>" +
    T("عمولة + انزلاق = رقم لازم يظهر في كل خطة. اعرف تكلفتك الحقيقية وحركة السعر اللي لازم تحصلها بس عشان تتعادل — وبعدين فكّر في الربح.", "Commission + slippage = a number that belongs in every plan. Know your true cost and the price move you need just to break even — then think about profit.") + "</p></div></section>" +
    toolAboutHTML(why, how, based) +
    '<div class="risk-grid"><div class="card risk-form"><div class="card-head"><h3>' + T("🔢 أرقام الصفقة", "🔢 Trade numbers") + '</h3></div>' +
    sideBtns +
    '<div class="form-grid">' +
    field("costShares", T("عدد الأسهم", "Shares"), p.shares, 1, 1) +
    field("costComm", T("العمولة لكل سهم ($)", "Commission per share ($)"), p.comm, 0.001, 0) +
    field("costMin", T("الحد الأدنى للعمولة لكل أمر ($)", "Minimum commission per order ($)"), p.min, 0.5, 0) +
    field("costSlip", T("انزلاق متوقع لكل جهة (¢/سهم)", "Expected slippage per side (¢/share)"), p.slip, 0.5, 0) +
    field("costEntry", T("سعر الدخول ($)", "Entry price ($)"), p.entry, 0.01, 0.01) +
    field("costExit", T("سعر الخروج ($)", "Exit price ($)"), p.exit, 0.01, 0.01) +
    "</div>" +
    '<div class="preset-row"><span>' + T("جرّب مثال:", "Try an example:") + "</span>" + costPresets().map((x, i) => '<button class="chip" type="button" data-action="cost-preset" data-idx="' + i + '">' + x.label + "</button>").join("") + "</div>" +
    '<p class="muted tiny">' + T("💡 الانزلاق تقديري لكل جهة: بيتحسب على الدخول والخروج معًا. جرّب تغيّر الانزلاق أو العمولة وشوف إزاي حركة التعادل بتتغير.", "💡 Slippage is a per-side estimate: it is applied on both entry and exit. Try changing slippage or commission and watch the break-even move change.") + "</p></div>" +
    '<div id="costResults" class="risk-results"></div></div>' +
    toolRelatedHTML(["scaleout", "risk", "analyzer"]);
}
function syncCostSide() {
  $$('[data-action="cost-side"]').forEach((b) => {
    const on = b.dataset.side === (ui.costSide === "short" ? "short" : "long");
    b.className = on ? "active " + b.dataset.side : "";
  });
}
function calcCost() {
  const box = $("#costResults"); if (!box) return;
  const g = (id, d) => { const el = $(id); const v = el ? parseFloat(el.value) : NaN; return isFinite(v) ? v : d; };
  const shares = Math.round(g("#costShares", 500));
  const comm = Math.max(0, g("#costComm", 0.005));
  const minFee = Math.max(0, g("#costMin", 1));
  const slip = Math.max(0, g("#costSlip", 0.5));
  const entry = g("#costEntry", 5), exit = g("#costExit", 5.1);
  const long = ui.costSide !== "short";
  const sideName = long ? T("شراء", "Long") : T("بيع", "Short");
  const warns = [];
  if (!(shares >= 1)) warns.push({ tone: "danger", text: T("عدد الأسهم لازم يكون 1 على الأقل.", "Share count must be at least 1.") });
  if (!(entry > 0) || !(exit > 0)) warns.push({ tone: "danger", text: T("سعري الدخول والخروج لازم يكونوا أكبر من صفر.", "Entry and exit prices must both be above zero.") });

  const valid = shares >= 1 && entry > 0 && exit > 0;
  const sh = Math.max(0, shares);
  const grossPS = long ? exit - entry : entry - exit;
  const gross = valid ? grossPS * sh : 0;
  const feeOrder = Math.max(minFee, sh * comm);
  const fees = feeOrder * 2;
  const slipTotal = sh * (slip / 100) * 2;
  const costs = fees + slipTotal;
  const net = gross - costs;
  const beCents = sh > 0 ? (costs / sh) * 100 : 0;
  const bePrice = entry + (long ? 1 : -1) * (beCents / 100);
  const notional = sh * entry;
  const costsPctPos = notional > 0 ? (costs / notional) * 100 : 0;
  const costsPctGross = gross > 0 ? (costs / gross) * 100 : null;
  const minBound = valid && minFee > 0 && sh * comm < minFee - 1e-9;

  if (valid) {
    if (gross > 0 && net < -0.004) {
      warns.push({ tone: "danger", text: T("التكاليف ($" + fmt(costs) + ") أكبر من الربح الإجمالي ($" + fmt(gross) + ") — الصفقة رابحة على الورق بس خاسرة صافيًا بعد التكاليف.", "Costs ($" + fmt(costs) + ") exceed the gross profit ($" + fmt(gross) + ") — the trade wins on paper but loses money after costs.") });
    } else if (gross > 0 && costsPctGross > 50) {
      warns.push({ tone: "warn", text: T("التكاليف بتأكل " + fmt(costsPctGross, 1) + "% من الربح الإجمالي. حركة أكبر أو حجم أنسب أو وسيط أرخص ممكن يفرقوا كتير.", "Costs eat " + fmt(costsPctGross, 1) + "% of gross profit. A bigger move, better size, or a cheaper broker can make a big difference.") });
    } else if (gross > 0 && costsPctGross > 25) {
      warns.push({ tone: "warn", text: T("التكاليف بتأكل " + fmt(costsPctGross, 1) + "% من الربح الإجمالي — نسبة ملحوظة في السكالبينج. خدها في الحسبان مع كل صفقة.", "Costs eat " + fmt(costsPctGross, 1) + "% of gross profit — a meaningful drag in scalping. Factor it into every trade.") });
    }
    if (gross <= 0) {
      warns.push({ tone: "warn", text: T("الحركة دي مش في صالحك (أو مفيش حركة أصلًا) — التكاليف بتزيد الخسارة. محتاج السعر يتحرك في اتجاهك " + fmt(beCents, 2) + "¢ على الأقل عشان تتعادل.", "This move is not in your favour (or there is no move at all) — costs add to the loss. Price must move at least " + fmt(beCents, 2) + "¢ in your favour just to break even.") });
    }
    if (minBound) {
      warns.push({ tone: "warn", text: T("الحد الأدنى للعمولة ($" + fmt(minFee) + ") لكل أمر هو المطبَّق: " + fmt0(sh) + " سهم × $" + fmt(comm, 3) + " = $" + fmt(sh * comm, 3) + " أقل من الحد. حجم أكبر بيقلل أثر العمولة الثابتة على كل سهم.", "The minimum commission ($" + fmt(minFee) + ") per order applies: " + fmt0(sh) + " shares × $" + fmt(comm, 3) + " = $" + fmt(sh * comm, 3) + ", below the minimum. Larger size reduces the fixed-fee drag per share.") });
    }
  }

  const netTone = valid && net > 0.004 ? "good" : valid && net < -0.004 ? "primary" : "";
  const cards =
    '<div class="res-cards">' +
    '<div class="res-card ' + netTone + '"><small>' + T("صافي الربح بعد التكاليف", "Net P&L after costs") + "</small><b>" + (valid ? sMoney(net) : "—") + "</b><span>" + T("لكل سهم: ", "Per share: ") + (valid && sh > 0 ? sMoney(net / sh) : "—") + "</span></div>" +
    '<div class="res-card"><small>' + T("إجمالي التكاليف", "Total costs") + "</small><b>" + (valid ? "$" + fmt(costs) : "—") + "</b><span>" + T("عمولات + انزلاق (ذهاب وعودة)", "Commissions + slippage (round trip)") + "</span></div>" +
    '<div class="res-card"><small>' + T("حركة التعادل المطلوبة", "Break-even move needed") + "</small><b>" + (valid ? fmt(beCents, 2) + "¢" : "—") + "</b><span>" + (valid ? T("سعر التعادل: ", "Break-even price: ") + "$" + fmt(bePrice) + T(" · الربح الإجمالي قبل التكاليف: ", " · Gross profit before costs: ") + bdi(gross < -0.004 ? "−$" + fmt(-gross) : "$" + fmt(gross)) : "—") + "</span></div>" +
    '<div class="res-card ' + (costsPctGross != null && costsPctGross > 50 ? "primary" : "") + '"><small>' + T("التكاليف كنسبة من الربح الإجمالي", "Costs as % of gross profit") + "</small><b>" + (valid && costsPctGross != null ? fmt(costsPctGross, 1) + "%" : "—") + "</b><span>" + (valid && gross > 0 ? T("يعني ", "Meaning you keep ") + sMoney(net) + T(" من ", " out of ") + "$" + fmt(gross) : T("مفيش ربح إجمالي في السيناريو ده", "No gross profit in this scenario")) + "</span></div>" +
    "</div>";

  if (!valid) {
    box.innerHTML = cards + '<div class="warn-box">' + warns.map((w) => '<div class="warn-line ' + w.tone + '">' + (w.tone === "danger" ? "⛔ " : "⚠️ ") + w.text + "</div>").join("") + "</div>";
    return;
  }

  const feesW = costs > 0 ? (fees / costs) * 100 : 0;
  const slipW = costs > 0 ? 100 - feesW : 0;
  let bars = '<div class="cost-bars">' +
    '<div class="cost-row"><div class="cost-row-head"><span>' + T("توزيع التكاليف", "Cost breakdown") + "</span><b>" + T("إجمالي ", "Total ") + "<bdi>$" + fmt(costs) + "</bdi></b></div>" +
    '<div class="cost-bar">' + (costs > 0 ? '<i style="width:' + feesW.toFixed(1) + '%;background:#f5c451"></i><i style="width:' + slipW.toFixed(1) + '%;background:#b98cff"></i>' : "") + "</div>" +
    '<div class="cost-legend"><span><i style="background:#f5c451"></i>' + T("العمولات: ", "Commissions: ") + bdi("$" + fmt(fees)) + " (" + bdi(fmt(feesW, 0) + "%") + ')</span><span><i style="background:#b98cff"></i>' + T("الانزلاق: ", "Slippage: ") + bdi("$" + fmt(slipTotal)) + " (" + bdi(fmt(slipW, 0) + "%") + ')</span></div></div>';
  if (gross > 0) {
    const costPct = clamp((costs / gross) * 100, 0, 100);
    bars += '<div class="cost-row"><div class="cost-row-head"><span>' + T("أين يذهب الربح الإجمالي؟", "Where does the gross profit go?") + "</span><b>" + T("إجمالي ", "Gross ") + "<bdi>$" + fmt(gross) + "</bdi></b></div>" +
      '<div class="cost-bar"><i style="width:' + costPct.toFixed(1) + '%;background:#ff7a90"></i><i style="width:' + (100 - costPct).toFixed(1) + '%;background:#22e3a5"></i></div>' +
      '<div class="cost-legend"><span><i style="background:#ff7a90"></i>' + T("التكاليف: ", "Costs: ") + bdi("$" + fmt(costs)) + " (" + bdi(fmt(costPct, 1) + "%") + ')</span><span><i style="background:#22e3a5"></i>' + T("صافي لك: ", "You keep: ") + bdi("$" + fmt(Math.max(0, gross - costs))) + " (" + bdi(fmt(100 - costPct, 1) + "%") + ')</span></div></div>';
  } else {
    bars += '<p class="muted tiny">' + T("الربح الإجمالي صفر أو سالب — التكاليف بتتضاف على الخسارة بدل ما تتخصم من ربح.", "Gross profit is zero or negative — costs add to the loss instead of being paid out of profit.") + "</p>";
  }
  bars += "</div>";

  const compCard = '<div class="card rr-visual"><div class="card-head"><h3>' + T("🧩 من وين جاية التكلفة؟", "🧩 Where does the cost come from?") + '</h3><span class="card-sub">' + T("أمر دخول + أمر خروج", "Entry order + exit order") + "</span></div>" + bars +
    '<div class="daily-box"><span>' + T("💵 قيمة الصفقة عند الدخول:", "💵 Position value at entry:") + " (" + sideName + ")</span><b>$" + fmt(notional) + "</b><small>" +
    T("التكاليف = " + fmt(costsPctPos, 2) + "% من قيمة الصفقة. عمولة كل أمر = ", "Costs = " + fmt(costsPctPos, 2) + "% of the position value. Commission per order = ") +
    (minBound
      ? T("الحد الأدنى $" + fmt(minFee) + " (لأن " + fmt0(sh) + " × $" + fmt(comm, 3) + " = $" + fmt(sh * comm, 3) + " أقل منه)", "the $" + fmt(minFee) + " minimum (because " + fmt0(sh) + " × $" + fmt(comm, 3) + " = $" + fmt(sh * comm, 3) + " is below it)")
      : "$" + fmt(feeOrder)) +
    ". " + T("الانزلاق = " + fmt(slip, 2) + "¢ × 2 جهة × " + fmt0(sh) + " سهم = $" + fmt(slipTotal), "Slippage = " + fmt(slip, 2) + "¢ × 2 sides × " + fmt0(sh) + " shares = $" + fmt(slipTotal)) +
    "</small></div></div>";

  const notes = warns.length
    ? '<div class="warn-box">' + warns.map((w) => '<div class="warn-line ' + w.tone + '">' + (w.tone === "danger" ? "⛔ " : "⚠️ ") + w.text + "</div>").join("") + "</div>"
    : '<div class="ok-box">' + T("✅ التكاليف أقل من 25% من الربح الإجمالي وحركة التعادل واقعية. لسه محتاج تتأكد من السيولة والسبريد الفعلي وقت التنفيذ — الانزلاق تقدير مش رقم مؤكد.", "✅ Costs are below 25% of gross profit and the break-even move looks realistic. Still check actual liquidity and spread at execution — slippage is an estimate, not a guarantee.") + "</div>";

  box.innerHTML = cards + compCard + notes;
}

/* =========================================================
   2) SCALE-OUT PLANNER
   ========================================================= */
function scalePresets() {
  return [
    { label: T("500 سهم · 5.15 / 5.30 / 5.60 · مع التعادل", "500 sh · 5.15 / 5.30 / 5.60 · BE on"), shares: 500, entry: 5.0, stop: 4.9, t1: 5.15, p1: 50, t2: 5.3, p2: 25, t3: 5.6, be: true },
    { label: T("هدف أول 0.5R · بدون نقل الوقف", "0.5R first target · no BE stop"), shares: 300, entry: 4.0, stop: 3.8, t1: 4.1, p1: 50, t2: 4.3, p2: 25, t3: 4.6, be: false },
    { label: T("خروج كامل 100% عند هدف واحد", "Single full exit 100% at one target"), shares: 400, entry: 10.0, stop: 9.7, t1: 10.3, p1: 0, t2: 10.6, p2: 100, t3: 11.0, be: true }
  ];
}
function renderScaleout() {
  const p = scalePresets()[0];
  const field = (id, label, val, step, min, max) =>
    '<label class="field"><span>' + label + '</span><input id="' + id + '" type="number" inputmode="decimal" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></label>';
  const why = T(
    "الخروج على دفعات (Scale Out) بيثبّت جزء من الربح ويقلّل تعرّضك للانعكاس، لكن من غير خطة مكتوبة بيتحول لارتجال وطمع. المخطط ده بيحسب نتيجة كل هدف وكل سيناريو قبل الدخول — عشان تقرر بهدوء مش على الشاشة.",
    "Scaling out locks in part of the profit and cuts your exposure to a reversal, but without a written plan it turns into improvisation and greed. This planner computes the outcome of every target and scenario before you enter — so you decide calmly, not on the screen.");
  const how = T(
    "حدّد عدد الأسهم، الدخول، الوقف الأولي، ثم أهدافك T1 و T2 ونسبة البيع عند كل هدف، وهدف الـ Runner للمتبقي. شوف سلّم الخطة، الربح لو كل الأهداف اتحققت والـ R الموزون، وأهم سيناريو: أول هدف يتحقق ثم يرتد السعر للوقف — مع أو بدون نقل الوقف للتعادل (فعّل أو أوقف المفتاح).",
    "Enter shares, entry, initial stop, then your T1 and T2 targets and the percentage to sell at each, plus a runner target for the rest. See the plan ladder, the all-targets profit and blended R, and the key scenario: first target hits, then price reverses to the stop — with or without moving the stop to break-even (use the toggle).");
  const based = T(
    "على درس Scale Out وإدارة الصفقة (الوحدة 5) واستراتيجيات إدارة الصفقة (الوحدة 10): خروج جزئي عند أهداف محددة مسبقًا، ونقل الوقف إلى التعادل بعد أول هدف، وقياس كل شيء بوحدة R (المخاطرة الأولية = الدخول − الوقف × عدد الأسهم). الحسابات قبل العمولات والانزلاق.",
    "Based on the Scale Out & trade management lesson (Module 5) and advanced trade management (Module 10): partial exits at predefined targets, moving the stop to break-even after the first target, and measuring everything in R (initial risk = (entry − stop) × shares). All figures are before commissions and slippage.");
  return '<section class="page-head"><div><span class="pill soft">' + T("🪜 مخطط الخروج الجزئي", "🪜 Scale-out Planner") + "</span><h1>" + T("خطّط خروجك على دفعات… قبل ما تدخل", "Plan your scale-out… before you enter") + "</h1><p>" +
    T("حدّد أهدافك ونسب البيع، وشوف بالظبط: أقصى خسارة، ربح كل هدف، والسيناريو الأهم — لو أول هدف اتحقق ثم انعكس السعر. قارن مع وبدون نقل الوقف إلى التعادل.", "Set your targets and exit percentages and see exactly: max loss, profit at each target, and the scenario that matters — first target hits, then price reverses. Compare with and without moving the stop to break-even.") + "</p></div></section>" +
    toolAboutHTML(why, how, based) +
    '<div class="risk-grid"><div class="card risk-form"><div class="card-head"><h3>' + T("🪜 خطة الخروج", "🪜 Exit plan") + '</h3><span class="card-sub">' + T("كل الأرقام لكل سهم", "All figures are per share") + "</span></div>" +
    '<div class="form-grid">' +
    field("soShares", T("عدد الأسهم", "Shares"), p.shares, 10, 1, "") +
    field("soEntry", T("سعر الدخول ($)", "Entry price ($)"), p.entry, 0.01, 0.01, "") +
    field("soStop", T("وقف الخسارة الأولي ($)", "Initial stop ($)"), p.stop, 0.01, 0.01, "") +
    field("soT3", T("هدف الـ Runner T3 ($)", "Runner target T3 ($)"), p.t3, 0.01, 0.01, "") +
    field("soT1", T("الهدف الأول T1 ($)", "First target T1 ($)"), p.t1, 0.01, 0.01, "") +
    field("soT1Pct", T("نسبة البيع عند T1 (%)", "Sell at T1 (%)"), p.p1, 5, 0, 100) +
    field("soT2", T("الهدف الثاني T2 ($)", "Second target T2 ($)"), p.t2, 0.01, 0.01, "") +
    field("soT2Pct", T("نسبة البيع عند T2 (%)", "Sell at T2 (%)"), p.p2, 5, 0, 100) +
    "</div>" +
    '<button class="so-toggle' + (ui.scaleBE ? " on" : "") + '" type="button" data-action="scale-be" role="switch" aria-checked="' + (ui.scaleBE ? "true" : "false") + '"><span class="so-switch" aria-hidden="true"><i></i></span><span>' + T("حرّك الوقف إلى سعر الدخول (التعادل) بعد تحقيق أول هدف", "Move the stop to the entry price (break-even) after the first target is hit") + "</span></button>" +
    '<div class="preset-row"><span>' + T("جرّب مثال:", "Try an example:") + "</span>" + scalePresets().map((x, i) => '<button class="chip" type="button" data-action="scale-preset" data-idx="' + i + '">' + x.label + "</button>").join("") + "</div>" +
    '<p class="muted tiny">' + T("💡 الكسور في الأسهم بتتقرّب لأسهم كاملة (لأسفل)، والفرق يروح للمركز المتبقي (Runner). أي هدف نسبته 0% يُعتبر غير مستخدم في الفحص.", "💡 Fractional shares are rounded down to whole shares, and the remainder goes to the runner. Any target with 0% is ignored by the validation.") + "</p></div>" +
    '<div id="scaleResults" class="risk-results"></div></div>' +
    toolRelatedHTML(["cost", "risk", "analyzer"]);
}
function calcScaleout() {
  const box = $("#scaleResults"); if (!box) return;
  const tg = $('[data-action="scale-be"]');
  if (tg) { tg.classList.toggle("on", !!ui.scaleBE); tg.setAttribute("aria-checked", ui.scaleBE ? "true" : "false"); }
  const g = (id, d) => { const el = $(id); const v = el ? parseFloat(el.value) : NaN; return isFinite(v) ? v : d; };
  const shares = Math.round(g("#soShares", 500));
  const entry = g("#soEntry", 5), stop = g("#soStop", 4.9);
  const t1 = g("#soT1", 5.15), p1 = clamp(g("#soT1Pct", 50), 0, 100);
  const t2 = g("#soT2", 5.3), p2 = clamp(g("#soT2Pct", 25), 0, 100);
  const t3 = g("#soT3", 5.6);
  const warns = [];

  if (!(shares >= 1)) warns.push({ tone: "danger", text: T("عدد الأسهم لازم يكون 1 على الأقل.", "Share count must be at least 1.") });
  if (!(entry > 0) || !(stop > 0)) warns.push({ tone: "danger", text: T("سعر الدخول والوقف لازم يكونوا أكبر من صفر.", "Entry and stop prices must both be above zero.") });
  else if (stop >= entry) warns.push({ tone: "danger", text: T("وقف الخسارة لازم يكون أقل من سعر الدخول (في صفقة الشراء).", "The stop loss must be below the entry price (for a long trade).") });
  if (p1 + p2 > 100.001) warns.push({ tone: "danger", text: T("مجموع نسب البيع عند T1 و T2 (" + fmt(p1 + p2, 0) + "%) أكبر من 100% — عدّلها.", "The T1 and T2 sell percentages add up to " + fmt(p1 + p2, 0) + "% — above 100%. Adjust them.") });

  const sh = Math.max(0, shares);
  const c1 = Math.floor((sh * p1) / 100), c2 = Math.floor((sh * p2) / 100), cr = sh - c1 - c2;
  const runPct = 100 - p1 - p2;
  const used = [];
  if (sh >= 1) {
    if (c1 > 0) used.push({ key: "t1", name: "T1", price: t1, count: c1, pct: p1 });
    if (c2 > 0) used.push({ key: "t2", name: "T2", price: t2, count: c2, pct: p2 });
    if (cr > 0) used.push({ key: "run", name: T("Runner", "Runner"), price: t3, count: cr, pct: runPct });
  }
  if (used.some((u) => !(u.price > 0))) warns.push({ tone: "danger", text: T("أسعار الأهداف المستخدمة لازم تكون أكبر من صفر.", "Prices of the targets in use must be above zero.") });

  const baseOk = shares >= 1 && entry > 0 && stop > 0 && stop < entry && p1 + p2 <= 100.001 && !used.some((u) => !(u.price > 0));
  let orderOk = true;
  if (baseOk) {
    let prev = entry;
    used.forEach((u, i) => {
      if (!(u.price > prev + 1e-9)) {
        orderOk = false;
        const nm = u.key === "t1" ? "T1" : u.key === "t2" ? "T2" : T("T3 (Runner)", "T3 (runner)");
        let txt;
        if (i === 0) txt = T("الهدف " + nm + " لازم يكون أعلى من سعر الدخول.", nm + " must be above the entry price.");
        else txt = T("الهدف " + nm + " لازم يكون أعلى من الهدف اللي قبله (" + bdi("$" + fmt(prev)) + ").", nm + " must be above the previous target (" + bdi("$" + fmt(prev)) + ").");
        warns.push({ tone: "danger", text: txt });
      }
      prev = Math.max(prev, u.price);
    });
  }
  if (!baseOk || !orderOk) {
    box.innerHTML = '<div class="warn-box">' + warns.map((w) => '<div class="warn-line ' + w.tone + '">⛔ ' + w.text + "</div>").join("") + '</div><div class="card rr-visual"><p class="muted small" style="margin:0">' + T("صحّح الأرقام بالأعلى وهتظهر الخطة هنا فورًا.", "Fix the numbers above and the plan will appear here instantly.") + "</p></div>";
    return;
  }

  const rps = entry - stop;
  const R = rps * sh;
  const pnl1 = c1 * (t1 - entry), pnl2 = c2 * (t2 - entry), pnlR = cr * (t3 - entry);
  const allP = pnl1 + pnl2 + pnlR;
  const blendedR = allP / R;
  const first = used[0];
  const firstPnl = first.count * (first.price - entry);
  const firstR = (first.price - entry) / rps;
  const remaining = sh - first.count;
  const canMoveBE = remaining > 0 && first.key !== "run";
  const revNoBE = canMoveBE ? firstPnl - remaining * rps : allP;
  const revBE = canMoveBE ? firstPnl : allP;
  const revNow = ui.scaleBE && canMoveBE ? revBE : revNoBE; // without an active BE move the remaining position exits at the initial stop

  const firstTxt = first.key === "t1" ? "T1" : first.key === "t2" ? "T2" : T("الـ Runner", "the runner");
  const revTone = revNow > 0.004 ? "good" : revNow < -0.004 ? "primary" : "";
  const rrTone = blendedR >= 1.5 ? "good" : blendedR < 1 ? "primary" : "";
  const cards =
    '<div class="res-cards">' +
    '<div class="res-card primary"><small>' + T("أقصى خسارة (الوقف قبل أي هدف)", "Max loss (stop before any target)") + "</small><b>" + sMoney(-R) + "</b><span>" + sR(-1) + " · " + fmt0(sh) + " " + T("سهم", "shares") + " · " + T("المخاطرة الأولية 1R", "Initial risk 1R") + "</span></div>" +
    '<div class="res-card good"><small>' + T("لو كل الأهداف اتحققت", "If all targets are hit") + "</small><b>" + sMoney(allP) + "</b><span>" + sR(blendedR, true) + " " + T("متوسط موزون (Blended)", "blended") + " · T1+T2+Runner</span></div>" +
    '<div class="res-card ' + revTone + '"><small>' + T("لو أول هدف اتحقق ثم انعكس السعر للوقف", "If the first target hits, then price reverses to the stop") + "</small><b>" + sMoney(revNow) + "</b><span>" +
      (canMoveBE
        ? (ui.scaleBE
            ? T("مع نقل الوقف للتعادل ", "With BE stop ") + sR(revNow / R, true) + T(" — بدون نقله: ", " — without it: ") + sMoney(revNoBE) + " (" + sR(revNoBE / R, true) + ")"
            : T("بدون نقل الوقف ", "Without BE stop ") + sR(revNow / R, true) + T(" — مع نقله للتعادل: ", " — with BE stop: ") + sMoney(revBE) + " (" + sR(revBE / R, true) + ")")
        : T("المركز كله خرج عند أول هدف (" + firstTxt + ") — مفيش انعكاس بعدها", "The whole position exited at the first target (" + firstTxt + ") — no reversal exposure")) +
    "</span></div>" +
    '<div class="res-card ' + rrTone + '"><small>' + T("R:R المخطط (لكل الأهداف)", "Planned R:R (all targets)") + "</small><b>" + bdi(fmt(blendedR, 2) + " : 1") + "</b><span>" + T("لكل $1 مخاطرة ← ", "For every $1 risked → ") + bdi("$" + fmt(blendedR, 2)) + T(" مكافأة محتملة", " potential reward") + "</span></div>" +
    "</div>";

  /* Ladder */
  const maxAbs = Math.max(R, Math.abs(pnl1), Math.abs(pnl2), Math.abs(pnlR), 1e-9);
  const tierRow = (cls, name, price, count, pct, pnl, rMult) => {
    const w = clamp((Math.abs(pnl) / maxAbs) * 100, 3, 100);
    return '<div class="so-row ' + cls + '"><div class="so-tag"><b>' + name + '</b><span>$' + fmt(price) + '</span></div>' +
      '<div class="so-bar" aria-hidden="true"><i style="width:' + w.toFixed(1) + '%"></i></div>' +
      '<div class="so-val"><b class="' + (pnl >= 0 ? "up" : "down") + '">' + (pnl >= 0 ? "+$" + fmt(pnl) : "−$" + fmt(-pnl)) + "</b><small>" + bdi(fmt0(count)) + " " + T("سهم", "sh") + " · " + bdi(fmt(pct, 0) + "%") + " · " + sR(rMult, rMult >= 0) + "</small></div></div>";
  };
  let ladder = '<div class="so-ladder">';
  if (cr > 0) ladder += tierRow("run", T("🏁 Runner", "🏁 Runner"), t3, cr, runPct, pnlR, (t3 - entry) / rps);
  if (c2 > 0) ladder += tierRow("t2", "T2", t2, c2, p2, pnl2, (t2 - entry) / rps);
  if (c1 > 0) ladder += tierRow("t1", "T1", t1, c1, p1, pnl1, (t1 - entry) / rps);
  ladder += '<div class="so-row entry"><div class="so-tag"><b>' + T("دخول", "Entry") + '</b><span>$' + fmt(entry) + '</span></div><div class="so-mid">' + T("نقطة الانطلاق", "Starting point") + '</div><div class="so-val"><small>' + T("المخاطرة/سهم", "Risk/share") + " " + bdi("$" + fmt(rps)) + "</small></div></div>";
  ladder += '<div class="so-row stop"><div class="so-tag"><b>' + T("وقف", "Stop") + '</b><span>$' + fmt(stop) + '</span></div><div class="so-bar" aria-hidden="true"><i style="width:' + clamp((R / maxAbs) * 100, 3, 100).toFixed(1) + '%"></i></div><div class="so-val"><b class="down">−$' + fmt(R) + '</b><small>' + bdi(fmt0(sh)) + " " + T("سهم", "sh") + " · " + sR(-1) + " · " + T("خسارة قصوى", "max loss") + "</small></div></div>";
  ladder += "</div>";

  const planCard = '<div class="card rr-visual"><div class="card-head"><h3>' + T("🪜 سلّم الخطة: من الوقف إلى الأهداف", "🪜 Plan ladder: from the stop to the targets") + '</h3><span class="card-sub">' + T("الأعلى سعرًا في الأعلى", "Highest price on top") + "</span></div>" + ladder +
    '<div class="daily-box"><span>⚠️ ' + T("قبل التكاليف:", "Before costs:") + "</span><small>" + T("الحسابات دي قبل العمولات والانزلاق. استخدم حاسبة التكاليف عشان تعرف صافي الربح الحقيقي، وخصوصًا لو أهدافك قريبة (أقل من 2–3 أضعاف حركة التعادل).", "These figures are before commissions and slippage. Use the Costs calculator to see the real net profit, especially when targets are small (less than 2–3× the break-even move).") + "</small></div></div>";

  /* Teaching notes */
  const notes = [];
  if (canMoveBE && revNoBE < -0.004) {
    if (ui.scaleBE) {
      notes.push({ tone: "ok", text: T("نقل الوقف للتعادل حمى الصفقة: من غير النقل كانت هتنتهي بخسارة " + sMoney(revNoBE) + " (" + sR(revNoBE / R, true) + ") لو السعر رجع للوقف بعد أول هدف. أول هدف عندك " + sR(firstR, true) + " بس، فالتأمين مهم.",
        "Moving the stop to break-even protected the trade: without it, the trade would have ended down " + sMoney(revNoBE) + " (" + sR(revNoBE / R, true) + ") if price returned to the stop after the first target. Your first target is only " + sR(firstR, true) + ", so insurance matters.") });
    } else {
      notes.push({ tone: "warn", text: T("بدون نقل الوقف للتعادل، لو أول هدف (" + firstTxt + ") اتحقق ثم رجع السعر للوقف، الصفقة بتنتهي بخسارة " + sMoney(revNoBE) + " (" + sR(revNoBE / R, true) + ") رغم إنك كنت كسبان. فعّل المفتاح أو خلّي أول هدف ≥ 1R.",
        "Without moving the stop to break-even, if the first target (" + firstTxt + ") hits and price then returns to the stop, the trade ends down " + sMoney(revNoBE) + " (" + sR(revNoBE / R, true) + ") even though you were in profit. Turn the toggle on or make the first target at least 1R.") });
    }
  }
  if (ui.scaleBE && canMoveBE && (revBE / R) < 0.5) {
    notes.push({ tone: "warn", text: T("أول هدف بيثبّت " + sR(revBE / R, true) + " فقط — نسبة صغيرة من المخاطرة. ده طبيعي لو أول هدف قريب (سكالب سريع)، بس متعتبرهوش «تأمين كامل».",
      "The first target locks in only " + sR(revBE / R, true) + " — a small fraction of the risk. That is normal when the first target is close (a quick scalp), but do not treat it as full insurance.") });
  }
  if (!canMoveBE) {
    notes.push({ tone: "ok", text: T("كل الكمية بتخرج عند أول هدف مستخدم (" + firstTxt + ") — مفيش مركز متبقي، فمفتاح نقل الوقف للتعادل مش مؤثر في الخطة دي.",
      "The whole position exits at the first target in use (" + firstTxt + ") — nothing is left open, so the break-even toggle has no effect on this plan.") });
  } else if (cr === 0) {
    notes.push({ tone: "ok", text: T("مفيش Runner (0% متبقي): كل الكمية بتتقسم على T1 و T2 بس.", "No runner (0% left): the whole position is split between T1 and T2 only.") });
  }
  if (p1 === 0 && p2 === 0) {
    notes.push({ tone: "warn", text: T("كل الكمية (100%) مستهدفة عند T3 — مفيش خروج جزئي ولا تأمين أرباح في الطريق. ده «كل شيء أو لا شيء».",
      "The whole position (100%) is targeted at T3 — there is no partial exit and no profit locked in along the way. This is an all-or-nothing plan.") });
  }
  if (blendedR < 1.5) notes.push({ tone: "warn", text: T("R:R المخطط " + sR(blendedR, true) + " أقل من 1.5 — راجع الأهداف أو الوقف قبل الدخول.", "Planned R:R is " + sR(blendedR, true) + ", below 1.5 — review your targets or stop before entering.") });
  if (!notes.length) {
    notes.push({ tone: "ok", text: T("الخطة متسقة: أقصى خسارة " + sMoney(-R) + " (" + sR(-1) + ")، ولو كل الأهداف اتحققت: " + sMoney(allP) + " (" + sR(blendedR, true) + ").",
      "The plan is consistent: max loss " + sMoney(-R) + " (" + sR(-1) + "), and if all targets are hit: " + sMoney(allP) + " (" + sR(blendedR, true) + ").") });
  }
  const hasWarn = notes.some((n) => n.tone === "warn");
  const notesHTML = hasWarn
    ? '<div class="warn-box">' + notes.map((n) => '<div class="warn-line ' + n.tone + '">' + (n.tone === "warn" ? "⚠️ " : "✅ ") + n.text + "</div>").join("") + "</div>"
    : '<div class="ok-box">' + notes.map((n) => "✅ " + n.text).join("<br>") + "</div>";

  box.innerHTML = cards + planCard + notesHTML;
}
