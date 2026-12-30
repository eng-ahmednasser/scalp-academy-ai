/* =========================================================
   TRADING DESK — live simulated execution (paper only)
   A realistic scalping terminal: live candles + EMA9 + VWAP,
   Level 2 DOM ladder, Time & Sales tape, order ticket with
   market/limit entries, attached stop + target (OCA), hotkeys,
   position P&L, trade log and an end-of-session review.
   All data is deterministic and virtual — no real market feed.
   ========================================================= */

const TERM_TICKS = 200;          // one tick = 9 simulated seconds → 30-minute session
const TERM_BAR = 10;             // ticks per candle → 10-second candles
const TERM_START = 25000;        // paper equity
const TERM_SYMBOL = "SCLP";
const TERM_PREV_CLOSE = 4.96;
const TERM_START_TOD = 9 * 3600 + 45 * 60; // 09:45:00 New York
const TERM_ANCHORS = [
  [0, 5.00], [12, 5.04], [22, 4.985], [34, 5.02], [46, 4.99], [56, 5.03], [62, 5.06],
  [68, 5.12], [78, 5.24], [88, 5.35], [96, 5.31], [106, 5.20], [114, 5.16], [124, 5.21],
  [134, 5.26], [146, 5.40], [156, 5.52], [164, 5.56], [174, 5.47], [182, 5.50], [190, 5.43], [199, 5.46]
];
const TERM_FLAG_DEFS = {
  chased: { icon: "🏃", ar: "مطاردة امتداد", en: "Chasing an extended move", tipAr: "الدخول بعيد جدًا فوق VWAP (للشراء) أو تحته (للبيع) — نسبة المخاطرة/العائد تسوء.", tipEn: "Entering too far above VWAP (long) or below it (short) — risk/reward deteriorates." },
  oversized: { icon: "🐘", ar: "حجم صفقة مبالغ", en: "Oversized position", tipAr: "المخاطرة في الصفقة أكبر من 1% من رصيد الحساب.", tipEn: "Risk on the trade exceeds 1% of account equity." },
  noStop: { icon: "🛑", ar: "بدون وقف خسارة", en: "No stop loss", tipAr: "دخلت من غير أمر وقف مرفق — خسارة واحدة ممكن تمسح أرباح جلسة كاملة.", tipEn: "Entered without an attached stop — one loss can wipe out a whole session's gains." },
  overtrade: { icon: "🔁", ar: "إفراط في التداول", en: "Overtrading", tipAr: "أكتر من 6 صفقات في 30 دقيقة — عمولات وتشتت وقرارات متسرعة.", tipEn: "More than 6 trades in 30 minutes — commissions, distraction and rushed decisions." },
  revenge: { icon: "😤", ar: "دخول انتقامي", en: "Revenge entry", tipAr: "دخول جديد بعد خسارة مباشرة (أقل من 20 ثانية) — غالبًا رد فعل مش خطة.", tipEn: "A new entry right after a loss (less than 20 seconds) — usually a reaction, not a plan." }
};

let TERM_SERIES = null;
let termTimer = null;

/* Deterministic virtual tick feed */
function termBuildSeries() {
  if (TERM_SERIES) return TERM_SERIES;
  const rnd = mulberry(90210);
  const base = interpAnchors(TERM_ANCHORS, TERM_TICKS);
  const out = []; let cumPV = 0, cumV = 0, ema = null, hi = -Infinity, lo = Infinity;
  for (let i = 0; i < TERM_TICKS; i++) {
    const hot = (i >= 62 && i <= 96) || (i >= 142 && i <= 168);
    const quiet = i >= 20 && i <= 54;
    const noise = (rnd() - 0.5) * (hot ? 0.020 : quiet ? 0.009 : 0.014);
    const mid = base[i] + noise;
    const bid = Math.max(1, Math.floor(mid * 100 + 1e-6) / 100);
    const ask = Math.round((bid + 0.01) * 100) / 100;
    const side = rnd() < (hot ? 0.62 : 0.5) ? "buy" : "sell";
    const last = side === "buy" ? ask : bid;
    let size = Math.round(100 + rnd() * 500);
    if (hot) size = Math.round(size * (1.6 + rnd() * 1.4));
    if (quiet) size = Math.round(size * 0.65);
    size = Math.max(100, Math.round(size / 100) * 100);
    cumPV += last * size; cumV += size;
    const vwap = cumPV / cumV;
    const midPx = (bid + ask) / 2;
    ema = ema == null ? midPx : midPx * 0.2 + ema * 0.8;
    hi = Math.max(hi, last); lo = Math.min(lo, last);
    out.push({ i, bid, ask, last, side, size, cumVol: cumV, vwap, ema, hi, lo, open: out.length ? out[0].last : last, hot });
  }
  TERM_SERIES = out;
  return out;
}
function termTime(i) {
  const s = TERM_START_TOD + i * 9;
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
}
function termBook(i) {
  const t = termBuildSeries()[clamp(i, 0, TERM_TICKS - 1)];
  const rnd = mulberry(7000 + i * 31);
  const bids = [], asks = [];
  for (let k = 0; k < 7; k++) {
    let bs = Math.round((2 + rnd() * 9) * 100); if (rnd() < 0.14) bs += Math.round((10 + rnd() * 14) * 100);
    let as = Math.round((2 + rnd() * 9) * 100); if (rnd() < 0.14) as += Math.round((10 + rnd() * 14) * 100);
    bids.push({ px: Math.round((t.bid - k * 0.01) * 100) / 100, size: bs });
    asks.push({ px: Math.round((t.ask + k * 0.01) * 100) / 100, size: as });
  }
  return { bids, asks };
}
function termTape(d, n) {
  const S = termBuildSeries(); const out = []; const from = Math.max(0, d.tick - n + 1);
  for (let i = d.tick; i >= from; i--) { const t = S[i]; out.push({ i, time: termTime(i), px: t.last, size: t.size, side: t.side }); }
  return out;
}
function termCandles(tick) {
  const S = termBuildSeries(); const out = [];
  for (let c = 0; c * TERM_BAR <= tick; c++) {
    const s = c * TERM_BAR, e = Math.min(tick, s + TERM_BAR - 1);
    let o = S[s].last, hi = -Infinity, lo = Infinity, cl = o, vol = 0;
    for (let i = s; i <= e; i++) { const t = S[i]; hi = Math.max(hi, t.last + 0.004); lo = Math.min(lo, t.last - 0.004); cl = t.last; vol += t.size; }
    out.push({ o, h: hi, l: lo, c: cl, v: vol, s, e });
  }
  return out;
}

/* State */
function termNewDesk() {
  const S = termBuildSeries(); const t0 = S[0];
  const stop = Math.round((t0.bid - 0.08) * 100) / 100;
  const target = Math.round((t0.ask + 0.16) * 100) / 100;
  return {
    phase: "playing", paused: false, speed: 1, tick: 0,
    realized: 0, fees: 0, pos: null, working: null, entries: 0,
    lastLossTick: -99, peak: TERM_START, maxDD: 0,
    ticket: { side: "buy", type: "market", limit: t0.ask, qty: 100, bracket: true, stop, target, riskPct: 0.5 },
    fills: [], trades: [], flags: {}, orderMsg: null
  };
}
function termEquity(d) { return Math.round((TERM_START + d.realized + termUnreal(d)) * 100) / 100; }
function termUnreal(d) {
  if (!d.pos) return 0;
  const t = termBuildSeries()[d.tick], p = d.pos;
  const mark = p.dir > 0 ? t.bid : t.ask;
  return Math.round((mark - p.entry) * p.qty * p.dir * 100) / 100;
}
function termInterval() { return Math.round(640 / ((ui.desk && ui.desk.speed) || 1)); }
function termStop() { clearInterval(termTimer); termTimer = null; }
function termSyncTimer() {
  termStop();
  const d = ui.desk;
  if (!d || ui.view !== "desk" || d.phase !== "playing" || d.paused) return;
  termTimer = setInterval(termStep, termInterval());
}

/* Entry quality flags (education layer) */
function termEntryFlags(d, est, riskAmt, equity) {
  const t = termBuildSeries()[d.tick], tk = d.ticket; const flags = [];
  if (tk.side === "buy" ? est > t.vwap * 1.012 : est < t.vwap * 0.988) flags.push("chased");
  if (riskAmt > equity * 0.01) flags.push("oversized");
  if (!tk.bracket || !(tk.stop > 0)) flags.push("noStop");
  if (d.entries >= 6) flags.push("overtrade");
  if (d.lastLossTick >= 0 && d.tick - d.lastLossTick <= 2) flags.push("revenge");
  return flags;
}

/* Pre-trade risk check */
function termCheck(d) {
  const t = termBuildSeries()[d.tick], tk = d.ticket;
  const side = tk.side === "buy" ? 1 : -1;
  const errors = [], warnings = [], flags = [];
  let est = tk.type === "limit" ? tk.limit : (side > 0 ? t.ask : t.bid);
  if (tk.type === "limit" && (side > 0 ? t.ask <= est : t.bid >= est)) est = side > 0 ? t.ask : t.bid; // marketable limit fills here
  const qty = Math.floor(tk.qty);
  const bp = TERM_START + d.realized;
  if (d.phase !== "playing") errors.push(T("انتهت الجلسة — ابدأ جلسة جديدة.", "Session ended — start a new session."));
  if (d.pos) errors.push(T("عندك صفقة مفتوحة — اقفلها الأول أو اضغط F.", "You have an open position — close it first or press F."));
  if (d.working) errors.push(T("عندك أمر معلق — ألغيه الأول أو اضغط C.", "You have a working order — cancel it first or press C."));
  if (!(qty >= 1)) errors.push(T("أدخل عدد أسهم صحيح (1 على الأقل).", "Enter a valid share quantity (at least 1)."));
  if (!(est > 0)) errors.push(T("سعر الدخول غير صالح.", "Entry price is invalid."));
  if (qty >= 1 && est > 0 && qty * est > bp) errors.push(T("قوة الشراء غير كافية: قيمة الصفقة أكبر من الرصيد المتاح ($" + fmt0(bp) + ").", "Insufficient buying power: order value exceeds available equity ($" + fmt0(bp) + ")."));
  const useBracket = !!tk.bracket;
  let risk = 0, reward = 0, rr = 0, riskPctVal = 0;
  if (useBracket) {
    const stop = tk.stop, target = tk.target;
    if (!(stop > 0) || !(target > 0)) errors.push(T("حدد سعر وقف وهدف صالحين (أكبر من صفر).", "Set valid stop and target prices (above zero)."));
    else {
      const stopOk = side > 0 ? stop < est : stop > est;
      const tgtOk = side > 0 ? target > est : target < est;
      if (!stopOk) errors.push(side > 0 ? T("وقف الخسارة لازم يكون أقل من سعر الدخول في صفقة الشراء.", "The stop loss must be below the entry for a buy.") : T("وقف الخسارة لازم يكون أعلى من سعر الدخول في صفقة البيع (شورت).", "The stop loss must be above the entry for a short."));
      if (!tgtOk) errors.push(side > 0 ? T("الهدف لازم يكون أعلى من سعر الدخول في صفقة الشراء.", "The target must be above the entry for a buy.") : T("الهدف لازم يكون أقل من سعر الدخول في صفقة البيع (شورت).", "The target must be below the entry for a short."));
      if (stopOk && tgtOk) {
        const riskPS = Math.abs(est - stop), rewardPS = Math.abs(target - est);
        if (riskPS < 0.01) errors.push(T("مسافة الوقف أقل من سنت — حدد وقفًا أبعد.", "The stop distance is under a cent — place it wider."));
        risk = qty * riskPS; reward = qty * rewardPS; rr = rewardPS / riskPS; riskPctVal = bp > 0 ? (risk / bp) * 100 : 0;
      }
    }
  }
  if (d.phase === "playing" && qty >= 1 && est > 0 && !d.pos && !d.working && qty * est <= bp) {
    flags.push.apply(flags, termEntryFlags(d, est, useBracket && risk > 0 ? risk : 0, bp));
    flags.forEach((f) => {
      let text;
      if (f === "oversized") text = T("المخاطرة $" + fmt(risk) + " (" + fmt(riskPctVal, 2) + "%) أكبر من 1% من الرصيد — قلل الحجم.", "Risk $" + fmt(risk) + " (" + fmt(riskPctVal, 2) + "%) is above 1% of equity — cut the size.");
      else if (f === "chased") text = T("الدخول بعيد " + fmt(Math.abs(est - t.vwap) / t.vwap * 100, 2) + "% عن VWAP ($" + fmt(t.vwap) + ") — مطاردة.", "Entry is " + fmt(Math.abs(est - t.vwap) / t.vwap * 100, 2) + "% away from VWAP ($" + fmt(t.vwap) + ") — chasing.");
      else if (f === "noStop") text = T("بدون وقف خسارة — خسارتك غير محدودة.", "No stop loss — your loss is undefined.");
      else if (f === "overtrade") text = T("دي هتبقى الصفقة رقم " + (d.entries + 1) + " في الجلسة — إفراط في التداول.", "This would be trade #" + (d.entries + 1) + " this session — overtrading.");
      else text = T("دخول بعد خسارة مباشرة — دخول انتقامي محتمل.", "Entering right after a loss — likely a revenge trade.");
      warnings.push({ f, text });
    });
    if (useBracket && rr > 0 && rr < 1) warnings.push({ f: "", text: T("العائد/المخاطرة " + fmt(rr, 2) + "R أقل من 1 — الهدف قريب جدًا من الوقف.", "Reward/risk " + fmt(rr, 2) + "R is below 1 — the target is too close to the stop.") });
  }
  return { ok: errors.length === 0, errors, warnings, flags, est, qty, risk, reward, rr, riskPct: riskPctVal, bp, useBracket, t };
}

/* Execution engine */
function termFillEntry(d, order, px) {
  const fee = Math.max(1, order.qty * 0.005);
  const flags = (order.flags || []).slice();
  d.entries++;
  flags.forEach((f) => { d.flags[f] = (d.flags[f] || 0) + 1; });
  d.realized = Math.round((d.realized - fee) * 100) / 100; d.fees = Math.round((d.fees + fee) * 100) / 100;
  d.pos = { dir: order.side === "buy" ? 1 : -1, side: order.side, qty: order.qty, entry: px, stop: order.bracket ? order.stop : null, target: order.bracket ? order.target : null, fillTick: d.tick, fillTime: termTime(d.tick), flags, feeIn: fee, entryType: order.type };
  d.working = null;
  d.fills.unshift({ kind: "entry", side: order.side, qty: order.qty, px, fee, tick: d.tick, time: termTime(d.tick), text: order.type === "limit" ? T("تنفيذ أمر محدد", "Limit entry fill") : T("تنفيذ أمر سوق", "Market entry fill") });
}
function termExitPos(d, px, reason) {
  const p = d.pos; if (!p) return;
  const gross = Math.round((px - p.entry) * p.qty * p.dir * 100) / 100;
  const fee = Math.max(1, p.qty * 0.005);
  const net = Math.round((gross - p.feeIn - fee) * 100) / 100;   // full-trade net (entry fee was already deducted from realized)
  d.realized = Math.round((d.realized + gross - fee) * 100) / 100; d.fees = Math.round((d.fees + fee) * 100) / 100;
  if (net < 0) d.lastLossTick = d.tick;
  d.trades.push({ dir: p.dir, qty: p.qty, entry: p.entry, exit: px, gross, fee: p.feeIn + fee, net, inTick: p.fillTick, outTick: d.tick, inTime: p.fillTime, outTime: termTime(d.tick), reason, flags: p.flags.slice() });
  d.fills.unshift({ kind: "exit", side: p.dir > 0 ? "sell" : "buy", qty: p.qty, px, fee, tick: d.tick, time: termTime(d.tick), reason, pnl: net, text: reason === "stop" ? T("وقف الخسارة", "Stop loss") : reason === "target" ? T("جني الربح", "Take profit") : reason === "flatten" ? T("إغلاق يدوي", "Manual flatten") : T("إغلاق الجلسة", "Session close") });
  d.pos = null;
}
function termSubmit(d) {
  const chk = termCheck(d);
  if (!chk.ok) { d.orderMsg = { tone: "danger", text: "⛔ " + chk.errors[0] }; termPaint(); showToast("⛔ " + chk.errors[0]); return; }
  const tk = d.ticket, t = chk.t;
  const order = { side: tk.side, type: tk.type, qty: chk.qty, limit: tk.type === "limit" ? tk.limit : null, bracket: !!tk.bracket, stop: tk.bracket ? tk.stop : null, target: tk.bracket ? tk.target : null, flags: chk.flags.slice(), placedTick: d.tick };
  d.orderMsg = null;
  if (order.type === "market") {
    const px = order.side === "buy" ? t.ask : t.bid;
    termFillEntry(d, order, px);
    d.orderMsg = { tone: "ok", text: T("✅ تم تنفيذ أمر السوق: ", "✅ Market order filled: ") + (order.side === "buy" ? "BUY " : "SELL ") + fmt0(order.qty) + " @ $" + fmt(px) };
  } else if (order.side === "buy" ? t.ask <= order.limit : t.bid >= order.limit) {
    const px = order.side === "buy" ? t.ask : t.bid;
    termFillEntry(d, order, px);
    d.orderMsg = { tone: "ok", text: T("✅ أمر محدد قابل للتنفيذ اتنفذ فورًا: ", "✅ Marketable limit filled at once: ") + (order.side === "buy" ? "BUY " : "SELL ") + fmt0(order.qty) + " @ $" + fmt(px) };
  } else {
    order.restingFrom = d.tick;
    d.working = order;
    d.orderMsg = { tone: "info", text: T("⏳ أمر محدد معلق @ $" + fmt(order.limit) + " — في انتظار السعر. (C للإلغاء)", "⏳ Limit order working @ $" + fmt(order.limit) + " — waiting for price. (C to cancel)") };
  }
  termSyncTimer(); termPaint();
  if (order.type !== "limit") showToast(d.orderMsg.text);
}
function termCancelWorking(d) {
  if (!d.working) return;
  const w = d.working; d.working = null;
  d.fills.unshift({ kind: "cancel", side: w.side, qty: w.qty, px: w.limit, fee: 0, tick: d.tick, time: termTime(d.tick), text: T("إلغاء أمر معلق", "Working order cancelled") });
  d.orderMsg = { tone: "info", text: T("تم إلغاء الأمر المعلق.", "Working order cancelled.") };
  termPaint();
}
function termFlatten(d) {
  if (!d.pos) return;
  const t = termBuildSeries()[d.tick], p = d.pos;
  const px = p.dir > 0 ? t.bid : t.ask;
  termExitPos(d, px, "flatten");
  d.orderMsg = { tone: "info", text: T("تم إغلاق الصفقة يدويًا @ $" + fmt(px), "Position flattened manually @ $" + fmt(px)) };
  termSyncTimer(); termPaint();
}
function termOnTick(d) {
  const t = termBuildSeries()[d.tick];
  if (d.working) {
    const w = d.working;
    if (w.side === "buy" ? t.ask <= w.limit : t.bid >= w.limit) {
      const px = w.side === "buy" ? Math.min(w.limit, t.ask) : Math.max(w.limit, t.bid);
      d.working = null;
      termFillEntry(d, w, px);
      d.orderMsg = { tone: "ok", text: T("✅ اتنفذ الأمر المعلق: ", "✅ Working order filled: ") + (w.side === "buy" ? "BUY " : "SELL ") + fmt0(w.qty) + " @ $" + fmt(px) };
      showToast(d.orderMsg.text);
    }
  }
  const p = d.pos;
  if (p) {
    const hitStop = p.stop != null && (p.dir > 0 ? t.last <= p.stop : t.last >= p.stop);
    const hitTgt = p.target != null && (p.dir > 0 ? t.last >= p.target : t.last <= p.target);
    if (hitStop) { termExitPos(d, p.stop, "stop"); showToast(T("🛑 وقف الخسارة اتنفذ @ $" + fmt(p.stop), "🛑 Stop loss hit @ $" + fmt(p.stop))); d.orderMsg = { tone: "danger", text: T("🛑 وقف الخسارة اتنفذ @ $" + fmt(p.stop) + " — الخسارة محدودة ومحسوبة.", "🛑 Stop loss hit @ $" + fmt(p.stop) + " — the loss was defined and contained.") }; }
    else if (hitTgt) { termExitPos(d, p.target, "target"); showToast(T("🎯 الهدف اتنفذ @ $" + fmt(p.target), "🎯 Target hit @ $" + fmt(p.target))); d.orderMsg = { tone: "ok", text: T("🎯 الهدف اتنفذ @ $" + fmt(p.target) + " — أمر OCA ألغى الوقف تلقائيًا.", "🎯 Target hit @ $" + fmt(p.target) + " — the OCA order cancelled the stop automatically.") }; }
  }
  const eq = termEquity(d);
  if (eq > d.peak) d.peak = eq;
  d.maxDD = Math.round(Math.max(d.maxDD, d.peak - eq) * 100) / 100;
}
function termSummary(d) {
  const trades = d.trades;
  const wins = trades.filter((t) => t.net > 0), losses = trades.filter((t) => t.net < 0);
  const grossWin = Math.round(wins.reduce((s, t) => s + t.net, 0) * 100) / 100, grossLoss = Math.round(losses.reduce((s, t) => s + Math.abs(t.net), 0) * 100) / 100;
  const flagTotal = Object.keys(d.flags).reduce((s, k) => s + d.flags[k], 0);
  const net = d.realized;
  const disc = trades.length ? clamp(100 - flagTotal * 12, 0, 100) : 0;
  const grade = !trades.length ? "—" : disc >= 95 ? "A+" : disc >= 85 ? "A" : disc >= 70 ? "B" : disc >= 55 ? "C" : "D";
  return {
    net, ret: (net / TERM_START) * 100, trades: trades.length, wins: wins.length, losses: losses.length,
    winRate: trades.length ? (wins.length / trades.length) * 100 : 0,
    avgWin: wins.length ? grossWin / wins.length : 0, avgLoss: losses.length ? grossLoss / losses.length : 0,
    profitFactor: grossLoss > 0 ? grossWin / grossLoss : (grossWin > 0 ? Infinity : 0),
    fees: d.fees, maxDD: d.maxDD, maxDDPct: (d.maxDD / TERM_START) * 100,
    flags: Object.assign({}, d.flags), flagTotal, disc, grade, clean: flagTotal === 0 && trades.length >= 3
  };
}
function termFinish() {
  const d = ui.desk; if (!d || d.phase !== "playing") return;
  const t = termBuildSeries()[d.tick];
  if (d.working) {
    const w = d.working; d.working = null;
    d.fills.unshift({ kind: "cancel", side: w.side, qty: w.qty, px: w.limit, fee: 0, tick: d.tick, time: termTime(d.tick), text: T("إلغاء تلقائي عند نهاية الجلسة", "Auto-cancelled at session end") });
  }
  if (d.pos) termExitPos(d, d.pos.dir > 0 ? t.bid : t.ask, "close");
  d.phase = "done"; d.paused = true; termStop();
  const sum = termSummary(d);
  state.desk = state.desk || { sessions: 0, bestPnl: 0, clean: false };
  state.desk.sessions = (state.desk.sessions || 0) + 1;
  state.desk.bestPnl = Math.round(Math.max(state.desk.bestPnl || 0, sum.net) * 100) / 100;
  state.desk.last = { net: sum.net, disc: sum.disc, trades: sum.trades, flags: sum.flagTotal, date: localToday() };
  const newlyClean = sum.clean && !state.desk.clean;
  if (sum.clean) state.desk.clean = true;
  persist(); updateTopbarStats(); updateNavBadges();
  if (newlyClean) { burstConfetti(); showToast(T("🎖️ جلسة منضبطة 100%! +25 XP", "🎖️ 100% disciplined session! +25 XP")); }
  else showToast(T("🏁 انتهت الجلسة — راجع نتيجتك", "🏁 Session over — review your result"));
  render();
}
function termStep() {
  const d = ui.desk;
  if (!d || d.phase !== "playing" || ui.view !== "desk") { termSyncTimer(); return; }
  if (d.tick >= TERM_TICKS - 1) { termFinish(); return; }
  d.tick++;
  termOnTick(d);
  if (d.tick >= TERM_TICKS - 1) { termFinish(); return; }
  termPaint();
}
function termInit() { if (!ui.desk) ui.desk = termNewDesk(); termSyncTimer(); }

/* =========================================================
   RENDERING — metrics, live chart, DOM ladder, tape
   ========================================================= */
function termVolTxt(v) { return v >= 1e6 ? fmt(v / 1e6, 2) + "M" : v >= 1e3 ? fmt(v / 1e3, 1) + "K" : fmt0(v); }

function termMetricsHTML(d) {
  const t = termBuildSeries()[d.tick], book = termBook(d.tick);
  const chg = t.last - TERM_PREV_CLOSE, chgPct = (chg / TERM_PREV_CLOSE) * 100;
  const dir = chg >= 0 ? "up" : "down";
  return '<div class="dm-main"><b class="' + dir + '">' + fmt(t.last) + '</b><span class="' + dir + '">' + (chg >= 0 ? "+" : "−") + fmt(Math.abs(chg)) + " (" + (chg >= 0 ? "+" : "−") + fmt(Math.abs(chgPct)) + '%)</span></div>' +
    '<div class="dm-cell"><small>' + T("عرض × طلب", "Bid × Ask") + '</small><b class="dm-book"><span class="up">' + fmt(t.bid) + '</span><i>×</i><span class="down">' + fmt(t.ask) + '</span></b></div>' +
    '<div class="dm-cell"><small>VWAP</small><b>' + fmt(t.vwap) + '</b></div>' +
    '<div class="dm-cell"><small>' + T("أعلى / أدنى اليوم", "High / Low") + '</small><b>' + fmt(t.hi) + " / " + fmt(t.lo) + '</b></div>' +
    '<div class="dm-cell"><small>' + T("الحجم", "Volume") + '</small><b>' + termVolTxt(t.cumVol) + '</b></div>' +
    '<div class="dm-cell"><small>' + T("سيولة أفضل عرض/طلب", "Best depth") + '</small><b>' + fmt0(book.asks[0].size) + " / " + fmt0(book.bids[0].size) + '</b></div>';
}

function termChartSVG(d) {
  const W = 760, H = 310, padL = 8, padR = 60, priceTop = 16, priceBottom = 222, volTop = 236, volBottom = 296;
  const plotW = W - padL - padR, WIN = 140, slotW = plotW / WIN;
  const startTick = Math.max(0, d.tick - WIN + 1);
  const S = termBuildSeries(), t = S[d.tick];
  const candles = termCandles(d.tick);
  const levels = [];
  if (d.pos) {
    levels.push({ px: d.pos.entry, col: "#5aa9ff", label: (d.pos.dir > 0 ? T("شراء", "LONG") : T("بيع", "SHORT")) + " " + fmt(d.pos.entry) });
    if (d.pos.stop != null) levels.push({ px: d.pos.stop, col: "#ff5c7a", label: "STOP " + fmt(d.pos.stop) });
    if (d.pos.target != null) levels.push({ px: d.pos.target, col: "#22e3a5", label: "TGT " + fmt(d.pos.target) });
  } else if (d.working) {
    levels.push({ px: d.working.limit, col: "#f5c451", label: (d.working.side === "buy" ? "BUY LMT " : "SELL LMT ") + fmt(d.working.limit) });
    if (d.working.stop) levels.push({ px: d.working.stop, col: "#ff5c7a", label: "STOP " + fmt(d.working.stop) });
    if (d.working.target) levels.push({ px: d.working.target, col: "#22e3a5", label: "TGT " + fmt(d.working.target) });
  }
  let lo = Math.min(t.lo, t.vwap, t.ema, t.last), hi = Math.max(t.hi, t.vwap, t.ema, t.last);
  let faint = [];
  if (!d.pos && !d.working && d.ticket.bracket) { faint = [d.ticket.stop, d.ticket.target].filter((p) => p > 0); faint.forEach((p) => { lo = Math.min(lo, p); hi = Math.max(hi, p); }); }
  levels.forEach((l) => { lo = Math.min(lo, l.px); hi = Math.max(hi, l.px); });
  let span = Math.max(hi - lo, 0.06); lo -= span * 0.08; hi += span * 0.08;
  const y = (p) => priceTop + ((hi - p) / (hi - lo)) * (priceBottom - priceTop);
  const leftEdge = (tk) => padL + (tk - startTick) * slotW;
  const xC = (tk) => leftEdge(tk) + slotW / 2;
  let out = '<svg class="chart-svg desk-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + T("شارت حي محاكى للسهم", "Simulated live chart") + '">';
  out += '<rect x="' + padL + '" y="' + priceTop + '" width="' + plotW + '" height="' + (volBottom - priceTop) + '" rx="8" fill="rgba(5,10,20,.45)" stroke="rgba(255,255,255,.05)"/>';
  for (let g = 0; g <= 4; g++) {
    const p = lo + ((hi - lo) * g) / 4, yy = y(p);
    out += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" stroke="rgba(255,255,255,.06)" stroke-width="1"/>';
    out += '<text x="' + (W - padR + 5) + '" y="' + (yy + 3.5).toFixed(1) + '" fill="#7f8da6" font-size="10.5" direction="ltr" text-anchor="start">' + fmt(p) + "</text>";
  }
  out += '<line x1="' + padL + '" y1="' + (volBottom + 1) + '" x2="' + (W - padR) + '" y2="' + (volBottom + 1) + '" stroke="rgba(255,255,255,.08)"/>';
  /* volume */
  const vis = candles.filter((c) => c.e >= startTick);
  const maxV = Math.max.apply(null, vis.map((c) => c.v)) || 1;
  vis.forEach((c) => {
    const x1 = Math.max(padL, leftEdge(c.s)) + 1, x2 = Math.min(W - padR, leftEdge(c.e) + slotW) - 1;
    const h = Math.max(1.5, (c.v / maxV) * (volBottom - volTop));
    out += '<rect x="' + x1.toFixed(1) + '" y="' + (volBottom - h).toFixed(1) + '" width="' + Math.max(1, x2 - x1).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="1" fill="' + (c.c >= c.o ? "rgba(34,227,165,.38)" : "rgba(255,92,122,.38)") + '"/>';
  });
  /* candles */
  vis.forEach((c) => {
    const x1 = Math.max(padL, leftEdge(c.s)), x2 = Math.min(W - padR, leftEdge(c.e) + slotW);
    const xc = (x1 + x2) / 2, bw = Math.max(2.5, (x2 - x1) * 0.62), col = c.c >= c.o ? "#22e3a5" : "#ff5c7a";
    out += '<line x1="' + xc.toFixed(1) + '" y1="' + y(c.h).toFixed(1) + '" x2="' + xc.toFixed(1) + '" y2="' + y(c.l).toFixed(1) + '" stroke="' + col + '" stroke-width="1.2" stroke-linecap="round"/>';
    const yt = y(Math.max(c.o, c.c)), yb = y(Math.min(c.o, c.c));
    out += '<rect x="' + (xc - bw / 2).toFixed(1) + '" y="' + yt.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1.4, yb - yt).toFixed(1) + '" rx="1" fill="' + col + '"/>';
  });
  /* EMA + VWAP */
  let ep = "", vp = "";
  for (let i = startTick; i <= d.tick; i++) {
    const xx = xC(i).toFixed(1), ey = y(S[i].ema).toFixed(1), vy = y(S[i].vwap).toFixed(1);
    ep += (ep ? " L" : "M") + xx + " " + ey; vp += (vp ? " L" : "M") + xx + " " + vy;
  }
  if (vp) out += '<path d="' + vp + '" fill="none" stroke="#f5c451" stroke-width="2" stroke-linejoin="round" opacity=".95"/>';
  if (ep) out += '<path d="' + ep + '" fill="none" stroke="#5aa9ff" stroke-width="1.8" stroke-linejoin="round" opacity=".95"/>';
  /* planned bracket (faint) */
  faint.forEach((p) => {
    const yy = y(p);
    out += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" stroke="' + (p < t.last ? "rgba(255,92,122,.42)" : "rgba(34,227,165,.42)") + '" stroke-width="1" stroke-dasharray="2 5"/>';
  });
  /* active levels */
  const labs = [];
  levels.forEach((l) => {
    const yy = y(l.px);
    out += '<line x1="' + padL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + yy.toFixed(1) + '" stroke="' + l.col + '" stroke-width="1.3" stroke-dasharray="6 4" opacity=".9"/>';
    labs.push({ y: clamp(yy - 9, priceTop + 4, priceBottom - 18), col: l.col, label: l.label });
  });
  labs.sort((a, b) => a.y - b.y);
  for (let i = 1; i < labs.length; i++) if (labs[i].y < labs[i - 1].y + 16) labs[i].y = labs[i - 1].y + 16;
  labs.forEach((l) => {
    if (l.y > priceBottom - 16) l.y = priceBottom - 16;
    const w = l.label.length * 6.1 + 12;
    out += '<rect x="' + (padL + 4) + '" y="' + l.y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="16" rx="5" fill="rgba(6,11,20,.86)" stroke="' + l.col + '" stroke-opacity=".45"/>';
    out += '<text x="' + (padL + 10) + '" y="' + (l.y + 11.5).toFixed(1) + '" direction="ltr" fill="' + l.col + '" font-size="10.2" font-weight="700">' + l.label + '</text>';
  });
  /* last price tag */
  const ly = y(t.last), up = t.last >= TERM_PREV_CLOSE;
  out += '<line x1="' + padL + '" y1="' + ly.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ly.toFixed(1) + '" stroke="' + (up ? "rgba(34,227,165,.5)" : "rgba(255,92,122,.5)") + '" stroke-width="1" stroke-dasharray="1 3"/>';
  out += '<rect x="' + (W - padR + 1) + '" y="' + (ly - 9).toFixed(1) + '" width="57" height="18" rx="4" fill="' + (up ? "#22e3a5" : "#ff5c7a") + '"/>';
  out += '<text x="' + (W - padR + 29.5) + '" y="' + (ly + 3.5).toFixed(1) + '" text-anchor="middle" direction="ltr" fill="#04140f" font-size="11" font-weight="800">' + fmt(t.last) + '</text>';
  out += "</svg>";
  return out;
}

function termLadderHTML(d) {
  const book = termBook(d.tick), t = termBuildSeries()[d.tick];
  const maxSize = Math.max.apply(null, book.bids.map((b) => b.size).concat(book.asks.map((a) => a.size)));
  const row = (lvl, side, best) => {
    const w = Math.max(4, Math.round((lvl.size / maxSize) * 100));
    return '<button type="button" class="desk-lvl ' + side + (best ? " best" : "") + (lvl.size >= 1200 ? " big" : "") + '" data-action="desk-price" data-side="' + side + '" data-price="' + lvl.px.toFixed(2) + '" title="' + T("اضغط لتعبئة أمر محدد", "Click to load a limit order") + '">' +
      '<span class="dl-bar" style="width:' + w + '%"></span><span class="dl-px">' + fmt(lvl.px) + '</span><span class="dl-sz">' + fmt0(lvl.size) + "</span></button>";
  };
  const asks = book.asks.slice().reverse().map((a, i) => row(a, "ask", i === book.asks.length - 1)).join("");
  const bids = book.bids.map((b, i) => row(b, "bid", i === 0)).join("");
  return '<div class="desk-lvl-head"><span>' + T("السعر", "Price") + '</span><span>' + T("الحجم", "Size") + "</span></div>" + asks +
    '<div class="desk-spread"><span>' + T("الفرق", "Spread") + ' <b>' + fmt(t.ask - t.bid) + '</b></span><span>' + T("آخر سعر", "Last") + ' <b class="' + (t.last >= TERM_PREV_CLOSE ? "up" : "down") + '">' + fmt(t.last) + "</b></span></div>" + bids;
}

function termTapeHTML(d) {
  const prints = termTape(d, 13);
  const flow = termTape(d, 20);
  let bv = 0, sv = 0; flow.forEach((p) => { if (p.side === "buy") bv += p.size; else sv += p.size; });
  const bpct = bv + sv > 0 ? Math.round((bv / (bv + sv)) * 100) : 50;
  const rows = prints.map((p) => '<div class="desk-print ' + p.side + (p.size >= 1000 ? " big" : "") + '"><span class="dp-time">' + p.time + '</span><span class="dp-px">' + fmt(p.px) + '</span><span class="dp-sz">' + fmt0(p.size) + '</span><span class="dp-side">' + (p.side === "buy" ? T("شراء", "BUY") : T("بيع", "SELL")) + "</span></div>").join("");
  return '<div class="desk-flow"><div class="df-labels"><span class="up">' + T("ضغط شراء", "Buy pressure") + " " + bpct + '%</span><span class="down">' + (100 - bpct) + '% ' + T("بيع", "Sell") + '</span></div><div class="df-track"><i style="width:' + bpct + '%"></i></div></div>' +
    '<div class="desk-print-head"><span>' + T("الوقت", "Time") + "</span><span>" + T("السعر", "Price") + "</span><span>" + T("الكمية", "Size") + "</span><span>" + T("الجهة", "Side") + "</span></div>" + rows;
}

/* =========================================================
   ORDER TICKET + PRE-TRADE RISK CHECK
   ========================================================= */
function termFieldVal(v) { return isFinite(v) && v > 0 ? fmt(v) : ""; }
function termSubmitLabel(d) {
  const tk = d.ticket; const q = Math.max(0, Math.floor(tk.qty) || 0);
  const verb = tk.side === "buy" ? T("إرسال أمر شراء", "Send BUY order") : T("إرسال أمر بيع (شورت)", "Send SELL (short) order");
  return (tk.side === "buy" ? "🟢 " : "🔴 ") + verb + " · " + fmt0(q) + " " + T("سهم", "sh") + " · " + (tk.type === "limit" ? "LMT $" + fmt(tk.limit) : "MKT");
}
function termRiskHTML(d) {
  const chk = termCheck(d);
  if (chk.errors.length) return '<div class="drp-errors">' + chk.errors.map((e) => '<div class="warn-line danger">⛔ ' + e + "</div>").join("") + "</div>";
  const feeEst = 2 * Math.max(1, chk.qty * 0.005);
  let html = '<div class="drp-grid">';
  html += '<div><small>' + T("الدخول المتوقع", "Est. entry") + "</small><b>$" + fmt(chk.est) + "</b></div>";
  if (chk.useBracket && chk.rr > 0) {
    html += '<div><small>' + T("المخاطرة / الربح", "Risk / reward") + '</small><b><span class="down">$' + fmt(chk.risk) + '</span> / <span class="up">$' + fmt(chk.reward) + "</span></b></div>";
    html += '<div><small>' + T("% من الرصيد", "% of equity") + ' · R:R</small><b>' + fmt(chk.riskPct, 2) + "% · " + fmt(chk.rr, 2) + "R</b></div>";
    html += '<div><small>' + T("عمولة ذهاب وعودة", "Round-trip fees") + "</small><b>$" + fmt(feeEst) + "</b></div>";
  } else {
    html += '<div><small>' + T("قيمة الصفقة", "Order value") + "</small><b>$" + fmt(chk.qty * chk.est) + "</b></div>";
    html += '<div><small>' + T("عمولة ذهاب وعودة", "Round-trip fees") + "</small><b>$" + fmt(feeEst) + "</b></div>";
    html += '<div><small>' + T("أقصى خسارة", "Max loss") + '</small><b class="down">' + T("غير محدودة", "Undefined") + "</b></div>";
  }
  html += "</div>";
  if (chk.warnings.length) html += '<div class="drp-warn">' + chk.warnings.map((w) => '<div class="drp-w">' + (w.f ? TERM_FLAG_DEFS[w.f].icon + " " : "ℹ️ ") + esc(w.text) + "</div>").join("") + "</div>";
  else html += '<div class="drp-ok">✅ ' + T("فحص المخاطر قبل التنفيذ: تمام — الحجم والوقف والمدخل داخل الحدود.", "Pre-trade risk check: clean — size, stop and entry are within limits.") + "</div>";
  return html;
}
function termTicketInner(d) {
  const tk = d.ticket, t = termBuildSeries()[d.tick];
  const dis = d.phase !== "playing";
  return '<div class="card-head"><h3>' + T("🎫 تذكرة الأمر", "🎫 Order Ticket") + '</h3><span class="card-sub">' + T("ورقي — تجريبي", "Paper — simulated") + "</span></div>" +
    '<div class="desk-side-toggle"><button type="button" class="' + (tk.side === "buy" ? "active buy" : "") + '" data-action="desk-side" data-side="buy">' + T("شراء / لونج", "BUY / LONG") + '</button><button type="button" class="' + (tk.side === "sell" ? "active sell" : "") + '" data-action="desk-side" data-side="sell">' + T("بيع / شورت", "SELL / SHORT") + "</button></div>" +
    '<div class="desk-type-row"><div class="desk-seg"><button type="button" class="' + (tk.type === "market" ? "active" : "") + '" data-action="desk-type" data-type="market">MARKET</button><button type="button" class="' + (tk.type === "limit" ? "active" : "") + '" data-action="desk-type" data-type="limit">LIMIT</button></div>' +
    '<div class="desk-quotes"><button type="button" class="desk-quote" data-action="desk-quote" data-quote="bid">BID <b>' + fmt(t.bid) + '</b></button><button type="button" class="desk-quote" data-action="desk-quote" data-quote="ask">ASK <b>' + fmt(t.ask) + "</b></button></div></div>" +
    '<div class="desk-fields"><label class="field"><span>' + T("الكمية (أسهم)", "Quantity (shares)") + '</span><input id="deskQty" type="number" inputmode="numeric" min="1" step="1" value="' + Math.max(0, Math.floor(tk.qty) || 0) + '"></label>' +
    '<label class="field' + (tk.type === "market" ? " off" : "") + '"><span>' + T("سعر الحد ($)", "Limit price ($)") + '</span><input id="deskLimit" type="number" inputmode="decimal" min="0.01" step="0.01" value="' + termFieldVal(tk.limit) + '"' + (tk.type === "market" ? " disabled" : "") + "></label></div>" +
    '<div class="desk-quick">' + [100, 250, 500].map((q) => '<button type="button" data-action="desk-qty" data-qty="' + q + '">' + q + "</button>").join("") + '<button type="button" class="sizeby" data-action="desk-size">🎯 ' + T("حسب المخاطرة", "Size by risk") + "</button></div>" +
    '<button type="button" class="desk-bracket ' + (tk.bracket ? "on" : "off") + '" data-action="desk-bracket">' + (tk.bracket ? "🛡️ " + T("وقف + هدف مرفق (OCA) — مفعّل", "Stop + target attached (OCA) — ON") : "⚠️ " + T("بدون وقف ولا هدف — خطر", "No stop / no target — risky")) + "</button>" +
    '<div class="desk-fields two"><label class="field' + (tk.bracket ? "" : " off") + '"><span>🛑 ' + T("وقف الخسارة ($)", "Stop loss ($)") + '</span><input id="deskStop" type="number" inputmode="decimal" min="0" step="0.01" value="' + termFieldVal(tk.stop) + '"' + (tk.bracket ? "" : " disabled") + '></label><label class="field' + (tk.bracket ? "" : " off") + '"><span>🎯 ' + T("الهدف ($)", "Target ($)") + '</span><input id="deskTarget" type="number" inputmode="decimal" min="0" step="0.01" value="' + termFieldVal(tk.target) + '"' + (tk.bracket ? "" : " disabled") + "></label></div>" +
    '<div class="desk-riskrow"><label class="field slim"><span>' + T("حد المخاطرة %", "Risk cap %") + '</span><input id="deskRiskPct" type="number" inputmode="decimal" min="0.05" max="10" step="0.05" value="' + tk.riskPct + '"></label><div class="desk-risk-hint">' + T("زر «حسب المخاطرة» بيحدد الكمية اللي تخلي الخسارة عند الوقف ≈ النسبة دي من الرصيد — بدل التخمين.", "“Size by risk” sets quantity so a stop-out loss ≈ this % of equity — instead of guessing.") + "</div></div>" +
    '<div id="deskRiskPre" class="desk-riskpre">' + termRiskHTML(d) + "</div>" +
    '<button type="button" class="desk-submit ' + tk.side + '" data-action="desk-submit"' + (dis ? " disabled" : "") + '><span id="deskSubmitLabel">' + termSubmitLabel(d) + "</span></button>" +
    '<div id="deskOrderMsg" class="desk-msg' + (d.orderMsg ? " " + d.orderMsg.tone : "") + '">' + (d.orderMsg ? esc(d.orderMsg.text) : "") + "</div>" +
    '<div class="desk-ticket-foot">' + T("العمولة: $0.005/سهم بحد أدنى $1 لكل أمر. الصفقة الواحدة تقفل تلقائيًا عند الوقف أو الهدف (أول ما يتلمس) — والـ OCA يلغي الأمر التاني.", "Commission: $0.005/share, $1 minimum per order. A position exits automatically at stop or target (whichever is touched first) — OCA cancels the other order.") + "</div>";
}
function termRefreshTicket() {
  const d = ui.desk; if (!d || ui.view !== "desk") return;
  const el = $("#deskTicket"); if (el) el.innerHTML = termTicketInner(d);
  termPaint();
}

/* =========================================================
   POSITION / ORDERS / FILLS PANELS
   ========================================================= */
function termPosHTML(d) {
  const t = termBuildSeries()[d.tick];
  const eq = termEquity(d), un = termUnreal(d), net = eq - TERM_START;
  let body = "";
  if (d.pos) {
    const p = d.pos, mark = p.dir > 0 ? t.bid : t.ask;
    const rMult = p.dir > 0 ? (mark - p.entry) / (p.entry - p.stop || 1) : (p.entry - mark) / (p.stop - p.entry || 1);
    const stopRisk = p.stop != null ? Math.abs(mark - p.stop) * p.qty : 0;
    let prog = "";
    if (p.stop != null && p.target != null) {
      const pct = clamp(p.dir > 0 ? ((mark - p.stop) / (p.target - p.stop)) * 100 : ((p.stop - mark) / (p.stop - p.target)) * 100, 0, 100);
      prog = '<div class="pos-bar" style="direction:ltr"><i style="width:' + pct + '%"></i><span style="left:' + pct + '%"></span></div><div class="pos-barlbl"><span class="down">STOP $' + fmt(p.stop) + '</span><span>' + T("الموقع داخل الصفقة", "Where price sits") + '</span><span class="up">TGT $' + fmt(p.target) + "</span></div>";
    }
    body = '<div class="pos-live ' + (p.dir > 0 ? "long" : "short") + '"><div class="pos-top"><span class="pos-badge">' + (p.dir > 0 ? "LONG" : "SHORT") + " " + fmt0(p.qty) + '</span><b class="pos-pnl ' + (un >= 0 ? "up" : "down") + '">' + (un >= 0 ? "+" : "−") + "$" + fmt(Math.abs(un)) + " (" + (un >= 0 ? "+" : "−") + fmt(Math.abs((un / (p.entry * p.qty)) * 100), 2) + '%)</b></div>' +
      '<div class="pos-grid"><div><small>' + T("الدخول", "Entry") + '</small><b>$' + fmt(p.entry) + '</b></div><div><small>' + T("السعر الآن", "Mark") + '</small><b>$' + fmt(mark) + '</b></div><div><small>' + T("الوقف", "Stop") + '</small><b class="down">' + (p.stop != null ? "$" + fmt(p.stop) : "—") + '</b></div><div><small>' + T("الهدف", "Target") + '</small><b class="up">' + (p.target != null ? "$" + fmt(p.target) : "—") + "</b></div></div>" + prog +
      '<div class="pos-meta">' + (p.stop != null ? T("المضاعف <bdi dir=\"ltr\">R</bdi> الآن: ", "R now: ") + '<b class="' + (rMult >= 0 ? "up" : "down") + '"><bdi dir="ltr">' + (rMult >= 0 ? "+" : "−") + fmt(Math.abs(rMult), 2) + "R</bdi></b> · " + T("المخاطرة المتبقية حتى الوقف: ", "Open risk to stop: ") + '<b><bdi dir="ltr">$' + fmt(stopRisk) + "</bdi></b>" : T("⚠️ الصفقة بدون وقف — راقبها وأغلقها يدويًا.", "⚠️ Position has no stop — watch it and close manually.")) + "</div>" +
      (p.flags.length ? '<div class="pos-flags">' + p.flags.map((f) => '<span title="' + esc(T(TERM_FLAG_DEFS[f].tipAr, TERM_FLAG_DEFS[f].tipEn)) + '">' + TERM_FLAG_DEFS[f].icon + " " + T(TERM_FLAG_DEFS[f].ar, TERM_FLAG_DEFS[f].en) + "</span>").join("") + "</div>" : "") +
      '<button class="btn danger small full" type="button" data-action="desk-flatten">✋ ' + T("إغلاق الصفقة فورًا بسعر السوق (F)", "Flatten now at market (F)") + "</button></div>";
  } else if (d.working) {
    const w = d.working;
    body = '<div class="pos-live working"><div class="pos-top"><span class="pos-badge lmt">' + (w.side === "buy" ? "BUY" : "SELL") + " LMT " + fmt0(w.qty) + '</span><b class="pos-pnl">$' + fmt(w.limit) + '</b></div>' +
      '<div class="pos-grid"><div><small>' + T("النوع", "Type") + "</small><b>LIMIT " + (w.side === "buy" ? "BUY" : "SELL") + '</b></div><div><small>' + T("وُضع عند", "Placed at") + "</small><b>" + fmt(termBuildSeries()[w.restingFrom].last) + '</b></div><div><small>' + T("الوقف", "Stop") + '</small><b class="down">' + (w.stop ? "$" + fmt(w.stop) : "—") + '</b></div><div><small>' + T("الهدف", "Target") + '</small><b class="up">' + (w.target ? "$" + fmt(w.target) : "—") + "</b></div></div>" +
      '<div class="pos-meta">' + T("الأمر مستني السعر يوصل: شراء يتنفذ لما Ask ≤ الحد، وبيع لما Bid ≥ الحد. أي تغيّر في السعر الحالي: Bid $", "Order waits for price to reach it: a buy fills when ask ≤ limit, a sell when bid ≥ limit. Current: bid $") + fmt(t.bid) + " / ask $" + fmt(t.ask) + ".</div>" +
      '<button class="btn ghost small full" type="button" data-action="desk-cancel">✖ ' + T("إلغاء الأمر المعلق (C)", "Cancel working order (C)") + "</button></div>";
  } else {
    body = '<div class="pos-flat"><div class="pos-flat-ic">🎯</div><b>' + T("مسطّح — مفيش صفقة مفتوحة", "Flat — no open position") + "</b><span>" + T("استنى إعدادًا واضحًا: اختراق مع حجم، تراجع لمنطقة VWAP/EMA مع تأكيد، أو ارتداد واضح. متدخلش لمجرد الملل.", "Wait for a clear setup: a volume break, a pullback to VWAP/EMA with confirmation, or a clean bounce. Don't enter out of boredom.") + "</span></div>";
  }
  return '<div class="card-head"><h3>' + T("📌 المركز والحساب", "📌 Position & Account") + '</h3><span class="card-sub">' + (d.pos ? (d.pos.dir > 0 ? "LONG" : "SHORT") : d.working ? "WORKING" : "FLAT") + "</span></div>" + body +
    '<div class="pos-acct"><div><small>' + T("الرصيد (Equity)", "Equity") + '</small><b>$' + fmt(eq) + '</b></div><div><small>' + T("صافي الجلسة", "Session P&L") + '</small><b class="' + (net >= 0 ? "up" : "down") + '">' + (net >= 0 ? "+" : "−") + "$" + fmt(Math.abs(net)) + '</b></div><div><small>' + T("المتحقق", "Realized") + '</small><b class="' + (d.realized >= 0 ? "up" : "down") + '">' + (d.realized >= 0 ? "+" : "−") + "$" + fmt(Math.abs(d.realized)) + '</b></div><div><small>' + T("صفقات مقفولة", "Closed trades") + "</small><b>" + d.trades.length + "</b></div></div>";
}
function termFillsHTML(d) {
  if (!d.fills.length) return '<div class="desk-empty">' + T("لسه مفيش تنفيذ — أول أمر هتلاقيه هنا بجانب العمولة والنتيجة.", "No executions yet — your first order will appear here with its fee and result.") + "</div>";
  return '<div class="desk-fills">' + d.fills.slice(0, 9).map((f) => {
    const side = (f.side === "buy" ? T("شراء", "BUY") : T("بيع", "SELL")) + ' <bdi dir="ltr">' + fmt0(f.qty) + " @ $" + fmt(f.px) + "</bdi>";
    const ic = f.kind === "entry" ? "🟢" : f.kind === "exit" ? "🔴" : "⚪";
    const amt = f.kind === "exit" ? '<b class="' + (f.pnl > 0 ? "up" : f.pnl < 0 ? "down" : "") + '">' + (f.pnl > 0 ? "+" : f.pnl < 0 ? "−" : "") + "$" + fmt(Math.abs(f.pnl)) + "</b>" : f.kind === "entry" ? '<b class="down">−$' + fmt(f.fee) + "</b>" : '<b class="muted-txt">—</b>';
    return '<div class="fill-row ' + f.kind + '"><span class="fr-time">' + f.time + '</span><span class="fr-ic">' + ic + '</span><div class="fr-main"><b>' + esc(f.text) + "</b><small>" + side + (f.kind !== "cancel" ? " · " + T("عمولة", "fee") + ' <bdi dir="ltr">$' + fmt(f.fee) + "</bdi>" : "") + "</small></div>" + amt + "</div>";
  }).join("") + "</div>";
}

/* =========================================================
   MAIN DESK VIEW
   ========================================================= */
function renderDesk() {
  if (!ui.desk) ui.desk = termNewDesk();
  const d = ui.desk;
  if (d.phase === "done") return renderDeskSummary(d);
  const t = termBuildSeries()[d.tick];
  const head = '<section class="page-head"><div><span class="pill soft">' + T("💹 مكتب التداول — محاكاة تنفيذ", "💹 Trading Desk — Execution Sim") + "</span><h1>" + T("تداول مباشر على شارت حي — بمخاطر محسوبة", "Trade a live chart in real time — with calculated risk") + "</h1><p>" + T("منصة تنفيذ محاكاة كاملة: شارت شموع 10 ثوانٍ مع EMA 9 وVWAP، كتاب أوامر Level 2، شريط صفقات، تذكرة أوامر بوقف وهدف مرفق (OCA)، واختصارات لوحة مفاتيح. الجلسة 30 دقيقة افتراضية (09:45–10:15 نيويورك) بتتنفذ في حوالي دقيقتين — والبيانات مولّدة محليًا وليست أسعارًا حقيقية.", "A complete simulated execution desk: 10-second candles with EMA 9 and VWAP, a Level 2 order book, a Time & Sales tape, an order ticket with attached stop and target (OCA), and keyboard hotkeys. The session is 30 virtual minutes (09:45–10:15 NY) replayed in about two minutes — all data is generated locally, not real quotes.") + ' <button class="hs-inline-link" type="button" data-action="topic-select" data-topic="layout">' + T("🖥️ شوف ترتيب الشاشة الموصى به", "🖥️ See the recommended screen layout") + '</button></p></div><div class="mini-score"><b id="deskNetTop" class="' + (termEquity(d) - TERM_START >= 0 ? "up" : "down") + '">' + (termEquity(d) - TERM_START >= 0 ? "+$" : "−$") + fmt(Math.abs(termEquity(d) - TERM_START)) + '</b><span>' + T("صافي الجلسة الورقية", "Paper session P&L") + "</span></div></section>";
  const bar = '<div class="desk-bar"><div class="desk-feed"><span class="desk-dot' + (d.paused ? " off" : "") + '" id="deskLiveDot"></span><b>SCLP</b><span class="desk-co">Scalp Bio Labs Inc. · $4.96</span><span class="desk-paper">PAPER · SIM</span></div>' +
    '<div class="desk-timeline"><span class="desk-clock" id="deskClock">' + termTime(d.tick) + '</span><div class="desk-prog"><i id="deskProgFill" style="width:' + ((d.tick + 1) / TERM_TICKS * 100) + '%"></i></div><small id="deskTickLbl">' + (d.tick + 1) + " / " + TERM_TICKS + '</small></div><div class="desk-ctrl"><div class="desk-speed">' + [1, 2, 4].map((s) => '<button type="button" class="' + (d.speed === s ? "active" : "") + '" data-action="desk-speed" data-speed="' + s + '">' + s + "×</button>").join("") + '</div><button type="button" class="desk-btn" id="deskPauseBtn" data-action="desk-pause">' + (d.paused ? "▶ " + T("متابعة", "Resume") : "⏸ " + T("إيقاف", "Pause")) + '</button><button type="button" class="desk-btn" data-action="desk-end">⏹ ' + T("إنهاء الجلسة", "End session") + '</button><button type="button" class="desk-btn ghost" data-action="desk-new">↺ ' + T("جلسة جديدة", "New session") + "</button></div></div>";
  const chartCard = '<article class="card desk-chart-card"><div class="dm-metrics" id="deskMetrics">' + termMetricsHTML(d) + '</div><div class="desk-legend"><span><i style="background:#5aa9ff"></i>EMA 9</span><span><i style="background:#f5c451"></i>VWAP</span><span><i class="dash" style="background:#5aa9ff"></i>' + T("دخول", "Entry") + '</span><span><i class="dash" style="background:#ff5c7a"></i>Stop</span><span><i class="dash" style="background:#22e3a5"></i>Target</span><span class="desk-candle-note">' + T("SCLP · شموع 10 ثوانٍ · محاكاة", "SCLP · 10-second candles · SIM") + '</span></div><div class="chart-wrap desk-chart-wrap" id="deskChartWrap">' + termChartSVG(d) + "</div></article>";
  const cols = '<div class="desk-cols"><article class="card desk-ladder-card"><div class="card-head"><h3>📊 ' + T("كتاب الأوامر", "Level 2 Book") + '</h3><span class="card-sub">DOM · ' + T("اضغط سعرًا لتعبئته", "click a price to load it") + '</span></div><div id="deskLadder">' + termLadderHTML(d) + '</div><div class="desk-hint">' + T("اضغط صف Ask = أمر شراء محدد عند سعر البيع · صف Bid = أمر بيع محدد عند سعر الشراء. الحجم الكبير (≥ 1,200) بيتظلل.", "Click an ask row = buy limit at the offer · a bid row = sell limit at the bid. Large size (≥ 1,200) is highlighted.") + "</div></article>" +
    '<article class="card desk-tape-card"><div class="card-head"><h3>⚡ ' + T("شريط الصفقات", "Time & Sales") + '</h3><span class="card-sub">T&S</span></div><div id="deskTape">' + termTapeHTML(d) + "</div></article></div>";
  const fillsCard = '<article class="card desk-fills-card"><div class="card-head"><h3>🧾 ' + T("سجل التنفيذ", "Execution Log") + '</h3><span class="card-sub">' + T("آخر الأحداث", "latest events") + '</span></div><div id="deskFills">' + termFillsHTML(d) + "</div></article>";
  const hotkeys = '<div class="card desk-hotkeys"><h3>⌨️ ' + T("اختصارات سريعة", "Hotkeys") + '</h3><div class="hk-grid"><span><kbd>B</kbd> ' + T("شراء سوق", "Buy market") + '</span><span><kbd>S</kbd> ' + T("بيع/شورت سوق", "Sell / short market") + '</span><span><kbd>F</kbd> ' + T("إغلاق الصفقة", "Flatten position") + '</span><span><kbd>C</kbd> ' + T("إلغاء أمر معلق", "Cancel working order") + '</span><span><kbd>Space</kbd> ' + T("إيقاف / متابعة", "Pause / resume") + '</span><span><kbd>+</kbd> <kbd>−</kbd> ' + T("سرعة الجلسة", "Session speed") + "</span></div><p>" + T("B و S بيستخدموا نفس الكمية والوقف والهدف المضبوطين في التذكرة — لكن دائمًا بأمر سوق.", "B and S use the quantity, stop and target set in the ticket — but always as market orders.") + "</p></div>";
  return head + bar + '<div class="desk-grid"><div class="desk-main">' + chartCard + cols + fillsCard + '</div><aside class="desk-side"><article class="card desk-ticket" id="deskTicket">' + termTicketInner(d) + '</article><article class="card desk-poscard" id="deskPos">' + termPosHTML(d) + "</article>" + hotkeys + "</aside></div>";
}

/* Incremental update each tick (keeps ticket inputs focused) */
function updateRiskPreview() {
  const d = ui.desk; if (!d || d.phase !== "playing") return;
  const pre = $("#deskRiskPre"); if (pre) pre.innerHTML = termRiskHTML(d);
  const lab = $("#deskSubmitLabel"); if (lab) lab.textContent = termSubmitLabel(d);
}
function termPaint() {
  const d = ui.desk; if (!d || ui.view !== "desk" || d.phase !== "playing") return;
  const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };
  const t = termBuildSeries()[d.tick];
  set("#deskMetrics", termMetricsHTML(d));
  set("#deskChartWrap", termChartSVG(d));
  set("#deskLadder", termLadderHTML(d));
  set("#deskTape", termTapeHTML(d));
  set("#deskPos", termPosHTML(d));
  set("#deskFills", termFillsHTML(d));
  updateRiskPreview();
  const c = $("#deskClock"); if (c) c.textContent = termTime(d.tick);
  const p = $("#deskProgFill"); if (p) p.style.width = ((d.tick + 1) / TERM_TICKS) * 100 + "%";
  const tk = $("#deskTickLbl"); if (tk) tk.textContent = (d.tick + 1) + " / " + TERM_TICKS;
  const top = $("#deskNetTop"); if (top) { const net = termEquity(d) - TERM_START; top.textContent = (net >= 0 ? "+$" : "−$") + fmt(Math.abs(net)); top.className = net >= 0 ? "up" : "down"; }
  const pb = $("#deskPauseBtn"); if (pb) pb.innerHTML = d.paused ? "▶ " + T("متابعة", "Resume") : "⏸ " + T("إيقاف", "Pause");
  const dot = $("#deskLiveDot"); if (dot) dot.classList.toggle("off", d.paused);
  const msg = $("#deskOrderMsg"); if (msg) { msg.className = "desk-msg" + (d.orderMsg ? " " + d.orderMsg.tone : ""); msg.textContent = d.orderMsg ? d.orderMsg.text : ""; }
  $$(".desk-speed button").forEach((b) => b.classList.toggle("active", +b.dataset.speed === d.speed));
  $$(".desk-quote").forEach((q) => { const b = q.querySelector("b"); if (b) b.textContent = q.dataset.quote === "bid" ? fmt(t.bid) : fmt(t.ask); });
}

/* =========================================================
   END-OF-SESSION REVIEW
   ========================================================= */
function renderDeskSummary(d) {
  const s = termSummary(d);
  const flagKeys = Object.keys(TERM_FLAG_DEFS).filter((k) => s.flags[k]);
  const r2 = (v) => '<bdi dir="ltr">' + (v > 0 ? "+$" + fmt(v) : v < 0 ? "−$" + fmt(-v) : "$0.00") + "</bdi>";
  const noTrades = s.trades === 0;
  let headline, sub;
  if (noTrades) {
    headline = T("👀 جلسة بدون تنفيذ", "👀 No trades executed");
    sub = T("المشاهدة وعدم الدخول بلا سبب مش خسارة، لكن التدريب الحقيقي محتاج تنفيذ. جرّب جلسة جديدة ونفّذ 3 صفقات على الأقل بوقف مرفق.", "Watching and staying out is fine, but real practice needs execution. Start a new session and take at least 3 trades with an attached stop.");
  } else if (s.disc >= 85) {
    headline = T("🎯 انضباط ممتاز — الخطة قادت التنفيذ", "🎯 Excellent discipline — the plan led execution");
    sub = T("ده اللي بتبني عليه: قواعد ثابتة مش ردود فعل. نتيجة الجلسة " + r2(s.net) + " — والأهم إن سلوكك كان منضبط.", "This is what to build on: consistent rules, not reactions. Session P&L was " + r2(s.net) + " — and what matters most is that your behaviour was disciplined.");
  } else if (s.disc >= 70) {
    headline = T("👍 جلسة جيدة — فيه هفوة أو اتنين", "👍 Good session — one or two slips");
    sub = T("الانضباط " + s.disc + "%. راجع المخالفات تحت، واجعل القاعدة اللي اتكسرت هدف الجلسة الجاية.", "Discipline " + s.disc + "%. Review the flags below and make the broken rule your target next session.");
  } else {
    headline = T("⚠️ الانضباط محتاج شغل", "⚠️ Discipline needs work");
    sub = T("النتيجة المالية " + r2(s.net) + "، لكن عدد المخالفات " + s.flagTotal + " — في السكالبينج ده أخطر من الخسارة نفسها. اقرأ التحليل تحت وجرّب تاني.", "P&L was " + r2(s.net) + ", but there were " + s.flagTotal + " rule flags — in scalping that is more dangerous than the loss itself. Read the review and try again.");
  }
  const finishTxt = d.trades.length ? T("السعر عند نهاية الجلسة $" + fmt(termBuildSeries()[d.tick].last), "Price at session end $" + fmt(termBuildSeries()[d.tick].last)) : T("الجلسة انتهت عند $" + fmt(termBuildSeries()[d.tick].last), "Session ended at $" + fmt(termBuildSeries()[d.tick].last));
  const head = '<section class="page-head"><div><span class="pill soft">' + T("💹 مكتب التداول — مراجعة الجلسة", "💹 Trading Desk — Session Review") + "</span><h1>" + T("مراجعة الأداء بعد 30 دقيقة من التداول الورقي", "Performance review after 30 minutes of paper trading") + "</h1><p>" + T("الجلسة انتهت وتم إغلاق أي مركز مفتوح تلقائيًا. راجع أرقامك ومخالفاتك — التقييم هنا على الانضباط أولًا، والربح ثانيًا.", "The session ended and any open position was closed automatically. Review your numbers and rule flags — discipline is graded first, profit second.") + "</p></div></section>";
  const cell = (lbl, val, cls) => '<div><small>' + lbl + '</small><b class="' + (cls || "") + '"><bdi dir="ltr">' + val + "</bdi></b></div>";
  const hero = '<article class="card summary-card desk-summary"><div class="summary-hero"><div class="score-ring" style="--p:' + s.disc + '"><div><b dir="ltr">' + s.grade + '</b><small>' + (noTrades ? T("بدون صفقات", "No trades") : s.disc + "% " + T("التزام", "discipline")) + '</small></div></div><div><h2>' + headline + '</h2><p>' + sub + '</p><p class="desk-sum-note">' + finishTxt + ' · ' + T("الرصيد النهائي", "Final equity") + ' <bdi dir="ltr">$' + fmt(TERM_START + s.net) + "</bdi></p></div></div>" +
    '<div class="desk-sum-grid">' +
    cell(T("صافي الجلسة", "Net P&L"), r2(s.net) + ' <em>(' + (s.ret >= 0 ? "+" : "−") + fmt(Math.abs(s.ret), 2) + "%)</em>", s.net > 0 ? "up" : s.net < 0 ? "down" : "") +
    cell(T("عدد الصفقات", "Trades"), s.trades) + cell(T("نسبة الربح", "Win rate"), fmt(s.winRate, 0) + "%") +
    cell(T("متوسط الربح", "Avg win"), s.wins ? "$" + fmt(s.avgWin) : "—", "up") + cell(T("متوسط الخسارة", "Avg loss"), s.losses ? "$" + fmt(s.avgLoss) : "—", "down") +
    cell(T("معامل الربح", "Profit factor"), s.profitFactor === Infinity ? "∞" : fmt(s.profitFactor, 2)) +
    cell(T("أقصى تراجع", "Max drawdown"), "$" + fmt(s.maxDD) + " <em>(" + fmt(s.maxDDPct, 2) + "%)</em>", "down") +
    cell(T("العمولات", "Fees"), "$" + fmt(s.fees)) +
    cell(T("التوقع لكل صفقة", "Expectancy / trade"), s.trades ? r2(s.net / s.trades) : "—") +
    cell(T("التقييم", "Grade"), s.grade) + "</div></article>";
  let flagsHTML;
  if (flagKeys.length) {
    flagsHTML = '<div class="desk-flag-list">' + flagKeys.map((k) => { const f = TERM_FLAG_DEFS[k]; return '<div class="desk-flag"><span class="df-ic">' + f.icon + '</span><div><b>' + T(f.ar, f.en) + " ×" + s.flags[k] + "</b><p>" + T(f.tipAr, f.tipEn) + "</p></div></div>"; }).join("") + "</div>";
  } else {
    const okTxt = noTrades
      ? T("نفّذ 3 صفقات على الأقل بوقف مرفق عشان الجلسة تتحسب منضبطة وتاخد XP.", "Take at least 3 trades with an attached stop for the session to count as disciplined and earn XP.")
      : s.trades < 3
        ? T("كل صفقاتك كانت ضمن حدود المخاطرة، لكن محتاج 3 صفقات على الأقل في الجلسة عشان تتحسب منضبطة وتاخد +25 XP.", "Every trade stayed within the risk limits, but you need at least 3 trades in a session for it to count as disciplined and earn +25 XP.")
        : T("كل صفقاتك كانت ضمن حدود المخاطرة: وقف مرفق، حجم ≤ 1% من الرصيد، بدون مطاردة أو دخول انتقامي.", "Every trade stayed within the risk limits: attached stop, size ≤ 1% of equity, no chasing or revenge entries.");
    flagsHTML = '<div class="feedback ' + (noTrades ? "warn" : "ok") + '"><b>' + (noTrades ? "ℹ️ " + T("مفيش مخالفات — ومفيش صفقات.", "No flags — and no trades.") : "✅ " + T("صفر مخالفات!", "Zero rule flags!")) + "</b> " + okTxt + "</div>";
  }
  let tradesHTML = "";
  if (d.trades.length) {
    const rows = d.trades.map((tr, i) => {
      const fl = tr.flags.length ? tr.flags.map((f) => '<span title="' + esc(T(TERM_FLAG_DEFS[f].ar, TERM_FLAG_DEFS[f].en)) + '">' + TERM_FLAG_DEFS[f].icon + "</span>").join(" ") : "—";
      const reason = tr.reason === "stop" ? T("وقف", "Stop") : tr.reason === "target" ? T("هدف", "Target") : tr.reason === "flatten" ? T("إغلاق يدوي", "Manual") : T("نهاية الجلسة", "Session end");
      return '<tr><td class="num">' + (i + 1) + '</td><td class="num">' + tr.inTime + '</td><td><span class="pos-badge ' + (tr.dir > 0 ? "long" : "short") + '">' + (tr.dir > 0 ? "LONG" : "SHORT") + '</span></td><td class="num">' + fmt0(tr.qty) + '</td><td class="num">$' + fmt(tr.entry) + '</td><td class="num">$' + fmt(tr.exit) + '</td><td>' + reason + '</td><td class="num">$' + fmt(tr.fee) + '</td><td class="num ' + (tr.net > 0 ? "up" : tr.net < 0 ? "down" : "") + '"><b>' + r2(tr.net) + '</b></td><td class="flag-cell">' + fl + "</td></tr>";
    }).join("");
    tradesHTML = '<h3 class="review-title">' + T("🧾 سجل الصفقات", "🧾 Trade log") + '</h3><div class="table-wrap"><table class="tbl desk-tbl"><thead><tr><th>#</th><th>' + T("الوقت", "Time") + "</th><th>" + T("الاتجاه", "Side") + "</th><th>" + T("الكمية", "Qty") + "</th><th>" + T("الدخول", "Entry") + "</th><th>" + T("الخروج", "Exit") + "</th><th>" + T("سبب الخروج", "Exit reason") + "</th><th>" + T("العمولة", "Fees") + "</th><th>" + T("الصافي", "Net") + "</th><th>" + T("مخالفات", "Flags") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  }
  const st = state.desk || {};
  const best = d.trades.reduce((a, b) => (!a || b.net > a.net ? b : a), null);
  const worst = d.trades.reduce((a, b) => (!a || b.net < a.net ? b : a), null);
  const lessonTxt = d.trades.length
    ? T("أفضل صفقة: " + r2(best.net) + " · أسوأ صفقة: " + r2(worst.net) + ". في السكالبينج المتسق، صفقة واحدة كبيرة مش هي السر — السر في تكرار صفقات صغيرة بمخاطرة ثابتة (≤ 1%) ووقف مرفق دايمًا. لاحظ إن المخالفات بتخصم من تقييم الانضباط حتى لو الجلسة رابحة.", "Best trade: " + r2(best.net) + " · Worst trade: " + r2(worst.net) + ". Consistent scalping is not about one big winner — it is about repeating small, fixed-risk trades (≤ 1%) that always carry a stop. Notice that flags cut your discipline grade even when the session is profitable.")
    : T("في السكالبينج مش كل يوم فيه إعداد. عدم الدخول لما الشروط مش مكتملة مهارة، بس التمرين محتاج تنفيذ — جرّب الجلسة الجاية والتزم بوقف مرفق وحجم محسوب.", "Not every session offers a valid setup. Staying out when conditions are not met is a skill, but practice needs execution — try the next session with an attached stop and calculated size.");
  const stateLine = '<div class="desk-state-line">' + T("جلسات مكتملة: ", "Sessions completed: ") + "<b>" + fmt0(st.sessions || 0) + "</b> · " + T("أفضل جلسة: ", "Best session: ") + '<b class="' + ((st.bestPnl || 0) >= 0 ? "up" : "down") + '">' + r2(st.bestPnl || 0) + "</b> · " + T("جلسة منضبطة 100%: ", "100% disciplined session: ") + "<b>" + (st.clean ? "✓ +25 XP" : "—") + "</b></div>";
  return head + hero + '<h3 class="review-title">' + T("🚩 مخالفات القواعد", "🚩 Rule flags") + "</h3>" + flagsHTML + tradesHTML +
    '<div class="callout info"><div class="callout-title">' + T("💡 الدرس", "💡 Lesson") + "</div><p>" + lessonTxt + "</p></div>" + stateLine +
    '<div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="desk-new">' + T("🔁 جلسة جديدة", "🔁 New session") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="sim">' + T("🎮 محاكي الصفقة", "🎮 Trade Simulator") + '</button><button class="btn ghost" type="button" data-action="go-lesson" data-module="m8" data-lesson="m8l6">' + T("📖 درس الأوامر المرتبطة", "📖 Attached orders lesson") + '</button><button class="btn ghost" type="button" data-action="nav" data-view="orderflow">' + T("📊 قراءة الأوامر", "📊 Order Flow") + "</button></div>";
}

/* =========================================================
   ACTIONS + HOTKEYS
   ========================================================= */
function termAction(action, el) {
  if (action === "desk-new") { termStop(); ui.desk = termNewDesk(); render(); return; }
  const d = ui.desk; if (!d) return;
  if (action === "desk-speed") { d.speed = +el.dataset.speed || 1; termSyncTimer(); termPaint(); return; }
  if (action === "desk-pause") { if (d.phase !== "playing") return; d.paused = !d.paused; termSyncTimer(); termPaint(); return; }
  if (action === "desk-end") { if (d.phase === "playing") termFinish(); return; }
  if (d.phase !== "playing") return;
  if (action === "desk-side") { d.ticket.side = el.dataset.side === "sell" ? "sell" : "buy"; d.orderMsg = null; termRefreshTicket(); return; }
  if (action === "desk-type") {
    d.ticket.type = el.dataset.type === "limit" ? "limit" : "market";
    if (d.ticket.type === "limit" && !(d.ticket.limit > 0)) { const t = termBuildSeries()[d.tick]; d.ticket.limit = d.ticket.side === "buy" ? t.ask : t.bid; }
    d.orderMsg = null; termRefreshTicket(); return;
  }
  if (action === "desk-quote") { const t = termBuildSeries()[d.tick]; d.ticket.type = "limit"; d.ticket.limit = el.dataset.quote === "bid" ? t.bid : t.ask; d.orderMsg = null; termRefreshTicket(); return; }
  if (action === "desk-qty") { d.ticket.qty = +el.dataset.qty || 100; d.orderMsg = null; termRefreshTicket(); return; }
  if (action === "desk-bracket") { d.ticket.bracket = !d.ticket.bracket; d.orderMsg = null; termRefreshTicket(); return; }
  if (action === "desk-price") {
    const px = parseFloat(el.dataset.price); if (!(px > 0)) return;
    const side = el.dataset.side === "bid" ? "sell" : "buy";
    d.ticket.side = side; d.ticket.type = "limit"; d.ticket.limit = px;
    d.orderMsg = { tone: "info", text: (side === "buy" ? T("تم تعبئة أمر شراء محدد", "Loaded BUY limit") : T("تم تعبئة أمر بيع محدد", "Loaded SELL limit")) + " @ $" + fmt(px) };
    termRefreshTicket(); return;
  }
  if (action === "desk-size") {
    const tk = d.ticket, t = termBuildSeries()[d.tick];
    if (!tk.bracket) { showToast("⚠️ " + T("فعّل الوقف أولًا عشان نقدر نحسب الحجم.", "Enable the stop first so we can size the trade.")); return; }
    let est = tk.type === "limit" ? tk.limit : (tk.side === "buy" ? t.ask : t.bid);
    if (tk.type === "limit" && (tk.side === "buy" ? t.ask <= est : t.bid >= est)) est = tk.side === "buy" ? t.ask : t.bid;
    const riskPS = Math.abs(est - tk.stop);
    const stopOk = tk.side === "buy" ? tk.stop < est : tk.stop > est;
    if (!(riskPS >= 0.01) || !stopOk) { showToast("⛔ " + T("عدّل الوقف أولًا (لازم يكون في الاتجاه الصحيح وبمسافة سنت على الأقل).", "Fix the stop first (must sit on the correct side, at least a cent away).")); return; }
    const bp = TERM_START + d.realized, budget = bp * (tk.riskPct / 100);
    let qty = Math.floor(budget / riskPS);
    qty = Math.min(qty, Math.floor(bp / est));
    if (qty < 1) { showToast("⚠️ " + T("حد المخاطرة صغير جدًا لمسافة الوقف دي.", "Risk cap is too small for this stop distance.")); return; }
    tk.qty = qty;
    d.orderMsg = { tone: "info", text: "🎯 " + T("حجم حسب المخاطرة: " + fmt0(qty) + " سهم ≈ $" + fmt(qty * riskPS) + " مخاطرة (" + fmt((qty * riskPS / bp) * 100, 2) + "% من الرصيد).", "Risk-based size: " + fmt0(qty) + " shares ≈ $" + fmt(qty * riskPS) + " risk (" + fmt((qty * riskPS / bp) * 100, 2) + "% of equity).") };
    termRefreshTicket(); return;
  }
  if (action === "desk-submit") { termSubmit(d); return; }
  if (action === "desk-cancel") { termCancelWorking(d); return; }
  if (action === "desk-flatten") { termFlatten(d); return; }
}
function termTogglePause() { const d = ui.desk; if (!d || d.phase !== "playing") return; d.paused = !d.paused; termSyncTimer(); termPaint(); }
function termChangeSpeed(dir) { const d = ui.desk; if (!d || d.phase !== "playing") return; const sp = [1, 2, 4]; let i = sp.indexOf(d.speed); if (i < 0) i = 0; i = clamp(i + dir, 0, sp.length - 1); if (sp[i] === d.speed) return; d.speed = sp[i]; termSyncTimer(); termPaint(); showToast("⏩ " + T("سرعة الجلسة: ", "Session speed: ") + d.speed + "×"); }
function termHotkey(e) {
  const d = ui.desk; if (!d || d.phase !== "playing" || ui.view !== "desk") return false;
  if ($("#modalRoot").innerHTML.trim()) return false;
  const tag = ((e.target && e.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) return false;
  if (e.ctrlKey || e.metaKey || e.altKey) return false;
  const k = e.key.toLowerCase();
  if (k === "b" || k === "s") { d.ticket.side = k === "b" ? "buy" : "sell"; d.ticket.type = "market"; termSubmit(d); termRefreshTicket(); return true; }
  if (k === "f") { termFlatten(d); return true; }
  if (k === "c") { termCancelWorking(d); return true; }
  if (e.key === " " || e.code === "Space") { termTogglePause(); return true; }
  if (k === "+" || k === "=") { termChangeSpeed(1); return true; }
  if (k === "-" || k === "_") { termChangeSpeed(-1); return true; }
  return false;
}
function termInput(id, value) {
  const d = ui.desk; if (!d || d.phase !== "playing") return false;
  const num = parseFloat(value);
  if (id === "deskQty") { d.ticket.qty = isFinite(num) ? Math.floor(num) : 0; d.orderMsg = null; updateRiskPreview(); return true; }
  if (id === "deskLimit") { d.ticket.limit = isFinite(num) ? num : 0; d.orderMsg = null; updateRiskPreview(); return true; }
  if (id === "deskStop") { d.ticket.stop = isFinite(num) ? num : 0; d.orderMsg = null; updateRiskPreview(); return true; }
  if (id === "deskTarget") { d.ticket.target = isFinite(num) ? num : 0; d.orderMsg = null; updateRiskPreview(); return true; }
  if (id === "deskRiskPct") { d.ticket.riskPct = isFinite(num) ? clamp(num, 0, 100) : 0; d.orderMsg = null; updateRiskPreview(); return true; }
  return false;
}
