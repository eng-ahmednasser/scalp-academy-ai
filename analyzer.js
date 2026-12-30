/* =========================================================
   Scalp Academy — Stock Analyzer + Open-source Toolkit (v3.1)
   Live data: CNBC public quote + chart endpoints (fetched in
   the browser). All indicators and scores are computed
   client-side and are educational only — not financial advice.
   ========================================================= */

/* ---------------- Stock universe (quick picks + name aliases) ---------------- */
const QUICK_SMALL = ["SOUN", "SOFI", "IONQ", "RGTI", "QBTS", "BBAI", "OPEN", "UPST", "AFRM", "HOOD", "MARA", "RIOT", "LCID", "RIVN", "PLTR", "AI", "SPCE", "CHPT"];
const QUICK_LARGE = ["NVDA", "TSLA", "AAPL", "MSFT", "COIN", "RKLB"];
const STOCK_UNIVERSE = [
  { sym: "SOUN", nameAr: "ساوند هوند إيه آي", nameEn: "SoundHound AI", aliases: ["soundhound", "sound hound", "soun", "ساوند", "ساوند هوند", "ساوند هاوند", "سوند"] },
  { sym: "SOFI", nameAr: "سوفاي تكنولوجيز", nameEn: "SoFi Technologies", aliases: ["sofi", "سوفاي", "سوفي"] },
  { sym: "IONQ", nameAr: "آيون كيو", nameEn: "IonQ", aliases: ["ionq", "ion q", "آيون", "ايون"] },
  { sym: "RGTI", nameAr: "ريجيتي", nameEn: "Rigetti Computing", aliases: ["rigetti", "rgti", "ريجيتي"] },
  { sym: "QBTS", nameAr: "دي-ويف كوانتوم", nameEn: "D-Wave Quantum", aliases: ["d-wave", "dwave", "d wave", "qbts", "دي ويف"] },
  { sym: "BBAI", nameAr: "بيج بير إيه آي", nameEn: "BigBear.ai", aliases: ["bigbear", "big bear", "bbai", "بيج بير"] },
  { sym: "OPEN", nameAr: "أوبن دور", nameEn: "Opendoor Technologies", aliases: ["opendoor", "open door", "أوبن دور", "اوبن دور"] },
  { sym: "UPST", nameAr: "أبستارت", nameEn: "Upstart Holdings", aliases: ["upstart", "upst", "أبستارت", "ابستارت"] },
  { sym: "AFRM", nameAr: "أفيرم", nameEn: "Affirm Holdings", aliases: ["affirm", "afrm", "أفيرم", "افيرم"] },
  { sym: "HOOD", nameAr: "روبن هود", nameEn: "Robinhood Markets", aliases: ["robinhood", "robin hood", "hood", "روبن هود", "روبنهود"] },
  { sym: "MARA", nameAr: "مارا هولدنجز", nameEn: "MARA Holdings", aliases: ["mara", "مارا"] },
  { sym: "RIOT", nameAr: "رايوت", nameEn: "Riot Platforms", aliases: ["riot", "riot platforms", "رايوت", "ريوت"] },
  { sym: "LCID", nameAr: "لوسيد", nameEn: "Lucid Group", aliases: ["lucid", "lcid", "لوسيد"] },
  { sym: "RIVN", nameAr: "ريفيان", nameEn: "Rivian Automotive", aliases: ["rivian", "rivn", "ريفيان"] },
  { sym: "PLTR", nameAr: "بالانتير", nameEn: "Palantir Technologies", aliases: ["palantir", "pltr", "بالانتير", "بلانتير"] },
  { sym: "AI", nameAr: "سي 3 إيه آي", nameEn: "C3.ai", aliases: ["c3.ai", "c3 ai", "c3ai", "سي 3"] },
  { sym: "SPCE", nameAr: "فيرجن جالاكتيك", nameEn: "Virgin Galactic", aliases: ["virgin galactic", "spce", "فيرجن"] },
  { sym: "CHPT", nameAr: "تشارجبوينت", nameEn: "ChargePoint Holdings", aliases: ["chargepoint", "charge point", "chpt", "تشارجبوينت", "شارج بوينت"] },
  { sym: "RKLB", nameAr: "روكيت لاب", nameEn: "Rocket Lab", aliases: ["rocket lab", "rocketlab", "rklb", "روكيت لاب"] },
  { sym: "COIN", nameAr: "كوين بيس", nameEn: "Coinbase Global", aliases: ["coinbase", "coin base", "coin", "كوين بيس", "كوينبيس"] },
  { sym: "NVDA", nameAr: "إنفيديا", nameEn: "NVIDIA", aliases: ["nvidia", "nvda", "إنفيديا", "انفيديا", "نفيديا"] },
  { sym: "TSLA", nameAr: "تسلا", nameEn: "Tesla", aliases: ["tesla", "tsla", "تسلا"] },
  { sym: "AAPL", nameAr: "آبل", nameEn: "Apple", aliases: ["apple", "aapl", "آبل", "أبل", "ابل"] },
  { sym: "MSFT", nameAr: "مايكروسوفت", nameEn: "Microsoft", aliases: ["microsoft", "msft", "مايكروسوفت"] },
  { sym: "AMD", nameAr: "إيه إم دي", nameEn: "AMD", aliases: ["amd"] },
  { sym: "META", nameAr: "ميتا", nameEn: "Meta Platforms", aliases: ["meta", "facebook", "ميتا", "فيسبوك"] },
  { sym: "AMZN", nameAr: "أمازون", nameEn: "Amazon", aliases: ["amazon", "amzn", "أمازون", "امازون"] },
  { sym: "GOOGL", nameAr: "ألفابت (جوجل)", nameEn: "Alphabet (Google)", aliases: ["google", "alphabet", "googl", "جوجل", "ألفابت"] },
  { sym: "NFLX", nameAr: "نتفليكس", nameEn: "Netflix", aliases: ["netflix", "nflx", "نتفليكس"] },
  { sym: "ORCL", nameAr: "أوراكل", nameEn: "Oracle", aliases: ["oracle", "orcl", "أوراكل", "اوراكل"] },
  { sym: "ARM", nameAr: "آرم هولدنجز", nameEn: "Arm Holdings", aliases: ["arm holdings", "arm", "آرم"] },
  { sym: "SMCI", nameAr: "سوبر مايكرو", nameEn: "Super Micro Computer", aliases: ["super micro", "supermicro", "smci", "سوبر مايكرو"] },
  { sym: "INTC", nameAr: "إنتل", nameEn: "Intel", aliases: ["intel", "intc", "إنتل", "انتل"] },
  { sym: "UBER", nameAr: "أوبر", nameEn: "Uber Technologies", aliases: ["uber", "أوبر", "اوبر"] },
  { sym: "BABA", nameAr: "علي بابا", nameEn: "Alibaba", aliases: ["alibaba", "baba", "علي بابا", "على بابا"] },
  { sym: "MSTR", nameAr: "ستراتيجي (مايكروستراتيجي)", nameEn: "Strategy (MicroStrategy)", aliases: ["microstrategy", "strategy", "mstr", "مايكروستراتيجي"] }
];

/* ---------------- AI providers (BYO key, OpenAI-compatible) ---------------- */
const AI_PROVIDERS = {
  openrouter: {
    label: "OpenRouter", url: "https://openrouter.ai/api/v1/chat/completions", defaultModel: "z-ai/glm-5.3:free",
    models: ["z-ai/glm-5.3:free", "nvidia/nemotron-3.5-lightning:free", "openai/gpt-4o-mini", "openai/gpt-5-nano", "openai/gpt-5-mini", "google/gemini-2.5-flash-lite", "google/gemini-3-flash-preview"]
  },
  openai: { label: "OpenAI", url: "https://api.openai.com/v1/chat/completions", defaultModel: "gpt-4o-mini", models: ["gpt-4o-mini", "gpt-5-nano", "gpt-5-mini"] },
  groq: { label: "Groq", url: "https://api.groq.com/openai/v1/chat/completions", defaultModel: "openai/gpt-oss-120b", models: ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "llama-3.3-70b-versatile"] },
  custom: { label: "Custom (OpenAI-compatible)", url: "", defaultModel: "", models: [] }
};

/* ---------------- Small helpers ---------------- */
function pnum(v) {
  if (v == null) return NaN;
  if (typeof v === "number") return v;
  let s = String(v).trim().replace(/[,%$+]/g, "");
  if (!s || /^(UNCH|N\/A|NA|NONE|--|-)$/i.test(s)) return NaN;
  let mult = 1;
  const m = s.match(/([MBTK])$/i);
  if (m) { mult = { M: 1e6, B: 1e9, T: 1e12, K: 1e3 }[m[1].toUpperCase()]; s = s.slice(0, -1); }
  const n = parseFloat(s);
  return isFinite(n) ? n * mult : NaN;
}
function px(v) { return (v == null || !isFinite(v)) ? "—" : "$" + (Math.abs(v) >= 1 ? fmt(v, 2) : fmt(v, 3)); }
function mVol(v) {
  if (v == null) return "—"; v = Number(v); if (!isFinite(v)) return "—";
  if (v >= 1e9) return fmt(v / 1e9, 2) + "B";
  if (v >= 1e6) return fmt(v / 1e6, 2) + "M";
  if (v >= 1e3) return fmt(v / 1e3, 1) + "K";
  return fmt0(v);
}
function moneyShort(v) {
  if (v == null) return "—"; v = Number(v); if (!isFinite(v)) return "—";
  if (v >= 1e9) return "$" + fmt(v / 1e9, 2) + "B";
  if (v >= 1e6) return "$" + fmt(v / 1e6, 2) + "M";
  if (v >= 1e3) return "$" + fmt(v / 1e3, 0) + "K";
  return "$" + fmt(v, 0);
}
function meanOf(a) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i]; return a.length ? s / a.length : NaN; }
function stdevOf(a) { const m = meanOf(a); let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - m) * (a[i] - m); return a.length > 1 ? Math.sqrt(s / (a.length - 1)) : 0; }
function toneColor(tone) { return ({ good: "#22e3a5", neutral: "#5aa9ff", warn: "#f5c451", danger: "#ff5c7a" })[tone] || "#5aa9ff"; }
function marketStatusLabel(s) {
  const map = { REG_MKT: T("السوق مفتوح", "Market open"), PRE_MKT: T("قبل الافتتاح", "Pre-market"), POST_MKT: T("بعد الإغلاق", "After-hours"), CLOSED: T("السوق مغلق", "Closed") };
  return map[s] || s || "";
}

/* ---------------- ET time helpers ---------------- */
let ET_FMT = null;
try { ET_FMT = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }); } catch (e) { ET_FMT = null; }
function etParts(ms) {
  if (!ET_FMT) {
    const d = new Date(ms); const hh = String(d.getHours()).padStart(2, "0"), mm = String(d.getMinutes()).padStart(2, "0");
    return { date: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"), hh, mm, hm: hh + ":" + mm };
  }
  const o = {}; ET_FMT.formatToParts(new Date(ms)).forEach((p) => { o[p.type] = p.value; });
  const hh = o.hour === "24" ? "00" : o.hour;
  return { date: o.year + "-" + o.month + "-" + o.day, hh, mm: o.minute, hm: hh + ":" + o.minute };
}

/* ---------------- Fetch helpers ---------------- */
function fetchJSON(url, ms) {
  return new Promise((resolve, reject) => {
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const to = setTimeout(() => { if (ctrl) ctrl.abort(); reject(new Error("timeout")); }, ms || 14000);
    fetch(url, { signal: ctrl ? ctrl.signal : undefined, credentials: "omit", cache: "no-store" })
      .then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then((j) => { clearTimeout(to); resolve(j); })
      .catch((e) => { clearTimeout(to); reject(e); });
  });
}
const cnbcQuoteUrl = (sym) => "https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol?symbols=" + encodeURIComponent(sym) + "&requestMethod=itv&noform=1&partnerId=2&fund=1&exthrs=1&output=json&events=1";
const cnbcChartUrl = (sym, range) => "https://ts-api.cnbc.com/harmony/app/charts/" + range + ".json?symbol=" + encodeURIComponent(sym) + "&lang=en&region=US&tz=America/New_York";

function normalizeQuery(raw) { return String(raw == null ? "" : raw).trim().replace(/^\$/, ""); }
function searchYahooSymbol(name) {
  const target = "https://query1.finance.yahoo.com/v1/finance/search?q=" + encodeURIComponent(name) + "&quotesCount=8&newsCount=0";
  const url = "https://api.allorigins.win/raw?url=" + encodeURIComponent(target);
  return fetchJSON(url, 9000).then((j) => {
    const qs = (j && j.quotes) || [];
    const ok = qs.find((x) => x && x.symbol && (x.quoteType === "EQUITY" || !x.quoteType) && /^[A-Z][A-Z0-9.\-]{0,5}$/.test(x.symbol));
    return ok ? ok.symbol : "";
  }).catch(() => "");
}
function resolveSymbol(raw) {
  const s = normalizeQuery(raw);
  if (!s) return Promise.resolve("");
  const low = s.toLowerCase();
  const upper = s.toUpperCase();
  let hit = STOCK_UNIVERSE.find((u) => u.sym === upper);
  if (hit) return Promise.resolve(hit.sym);
  hit = STOCK_UNIVERSE.find((u) => u.aliases.indexOf(low) !== -1);
  if (hit) return Promise.resolve(hit.sym);
  if (low.length >= 4) hit = STOCK_UNIVERSE.find((u) => u.aliases.some((al) => al.length >= 4 && (low.indexOf(al) !== -1 || al.indexOf(low) !== -1)));
  if (hit) return Promise.resolve(hit.sym);
  if (/^[A-Za-z][A-Za-z0-9.\-]{0,5}$/.test(s)) return Promise.resolve(upper);
  return searchYahooSymbol(s).then((sym) => {
    if (!sym) throw new Error(T("مش عرفت أطابق الاسم ده مع رمز سهم. اكتب رمز السهم مباشرة (مثلاً SOUN أو NVDA).", "Could not match that name to a ticker. Type the ticker directly (e.g. SOUN or NVDA)."));
    return sym;
  }).catch((e) => {
    if (e && /Could not match|مش عرفت/.test(e.message)) throw e;
    throw new Error(T("بحث الأسماء محتاج إنترنت وممكن يكون مش متاح دلوقتي — اكتب رمز السهم مباشرة (مثلاً SOUN أو NVDA).", "Name search needs internet and may be unavailable right now — type the ticker directly (e.g. SOUN or NVDA)."));
  });
}

/* ---------------- Indicators ---------------- */
function smaAt(values, n, offset) {
  const end = values.length - (offset || 0);
  if (end < n) return null;
  let s = 0; for (let i = end - n; i < end; i++) s += values[i];
  return s / n;
}
function rsi14w(c) {
  if (c.length < 16) return null;
  let gain = 0, loss = 0;
  for (let i = 1; i <= 14; i++) { const d = c[i] - c[i - 1]; if (d >= 0) gain += d; else loss -= d; }
  let ag = gain / 14, al = loss / 14;
  for (let i = 15; i < c.length; i++) { const d = c[i] - c[i - 1]; ag = (ag * 13 + (d > 0 ? d : 0)) / 14; al = (al * 13 + (d < 0 ? -d : 0)) / 14; }
  if (al === 0) return ag === 0 ? 50 : 100;
  return 100 - 100 / (1 + ag / al);
}
function atr14w(bars) {
  if (bars.length < 15) return null;
  const trs = [];
  for (let i = 1; i < bars.length; i++) trs.push(Math.max(bars[i].h - bars[i].l, Math.abs(bars[i].h - bars[i - 1].c), Math.abs(bars[i].l - bars[i - 1].c)));
  let a = 0; for (let i = 0; i < 14; i++) a += trs[i]; a /= 14;
  for (let i = 14; i < trs.length; i++) a = (a * 13 + trs[i]) / 14;
  return a;
}

/* ---------------- Quote / bar parsing ---------------- */
function parseQuote(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (raw.code === 1 && !raw.last) return null;
  const sym = raw.symbol || raw.shortName;
  const last = pnum(raw.last);
  if (!sym || !isFinite(last) || last <= 0) return null;
  return {
    symbol: String(sym).toUpperCase(), name: raw.name || raw.altName || raw.onAirName || raw.shortName || String(sym),
    last, change: pnum(raw.change), changePct: pnum(raw.change_pct), open: pnum(raw.open), high: pnum(raw.high), low: pnum(raw.low),
    prevClose: pnum(raw.previous_day_closing), volume: pnum(raw.volume), avgVol10: pnum(raw.tendayavgvol),
    yrHi: pnum(raw.yrhiprice), yrLo: pnum(raw.yrloprice), yrHiDate: raw.yrhidate || "", yrLoDate: raw.yrlodate || "",
    mktCap: pnum(raw.mktcapView), sharesOut: pnum(raw.sharesout), exchange: raw.exchange || "", status: raw.curmktstatus || "",
    lastTime: raw.last_time || "", pe: pnum(raw.pe), fpe: pnum(raw.fpe), eps: pnum(raw.eps), beta: pnum(raw.beta),
    roe: pnum(raw.ROETTM), netMargin: pnum(raw.NETPROFTTM), revenue: pnum(raw.revenuettm), cash: pnum(raw.cashmrq),
    earningsRaw: (raw.EventData && raw.EventData.next_earnings_date) || ""
  };
}
function parseCnbcQuotePayload(j) {
  const list = j && j.FormattedQuoteResult && j.FormattedQuoteResult.FormattedQuote;
  const q = Array.isArray(list) ? list[0] : list;
  if (!q || q.code === 1 || !q.symbol || pnum(q.last) == null || !isFinite(pnum(q.last))) return null;
  return q;
}
function parseDailyJson(j) {
  const bars = (((j || {}).barData || {}).priceBars) || [];
  return bars.map((b) => ({ date: String(b.tradeTime || "").slice(0, 8), o: +b.open, h: +b.high, l: +b.low, c: +b.close, v: +b.volume || 0 }))
    .filter((b) => /^\d{8}$/.test(b.date) && isFinite(b.o) && isFinite(b.h) && isFinite(b.l) && isFinite(b.c) && b.c > 0)
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
function parseIntradayJson(j) {
  const bars = (((j || {}).barData || {}).priceBars) || [];
  return bars.map((b) => ({ ms: +b.tradeTimeinMills, o: +b.open, h: +b.high, l: +b.low, c: +b.close, v: +b.volume || 0 }))
    .filter((b) => isFinite(b.ms) && isFinite(b.o) && isFinite(b.h) && isFinite(b.l) && isFinite(b.c) && b.c > 0)
    .sort((a, b) => a.ms - b.ms);
}
function parseDailyMeta(j) {
  const bd = (j && j.barData) || {};
  return { name: bd.companyName || "", exchange: bd.exchange || "" };
}
/* Build a quote-shaped object from the chart bars, used when the CNBC quote endpoint
   is unreachable but the chart endpoints work. Values are real (from the bars) — only
   the company profile fields (market cap, P/E, earnings date…) stay empty. */
function synthQuoteFromBars(sym, bars, ibars, meta) {
  if (!bars || !bars.length) return null;
  const lastBar = bars[bars.length - 1];
  let lastTime = "";
  if (ibars && ibars.length) {
    const lastMs = ibars[ibars.length - 1].ms;
    const p = etParts(lastMs); const dkey = p.date.replace(/-/g, "");
    if (dkey >= lastBar.date) {
      const day = ibars.filter((b) => etParts(b.ms).date.replace(/-/g, "") === dkey);
      if (day.length >= 2) {
        let o = day[0].o, h = day[0].h, l = day[0].l, v = 0;
        for (const b of day) { if (b.h > h) h = b.h; if (b.l < l) l = b.l; v += (isFinite(b.v) ? b.v : 0); }
        const c = day[day.length - 1].c;
        lastTime = new Date(lastMs).toISOString();
        if (dkey > lastBar.date) bars.push({ date: dkey, o, h, l, c, v, syn: true });
        else { lastBar.o = o; lastBar.h = h; lastBar.l = l; lastBar.c = c; if (v > 0) lastBar.v = v; }
      }
    }
  }
  const n = bars.length; const cur = bars[n - 1], prev = n > 1 ? bars[n - 2] : null;
  const last = cur.c;
  const vols = []; for (let i = n - 2; i >= 0 && vols.length < 10; i--) vols.push(bars[i].v);
  const avg10 = vols.length ? meanOf(vols) : NaN;
  let yh = -Infinity, yl = Infinity, yhd = "", yld = "";
  for (const b of bars) { if (b.h > yh) { yh = b.h; yhd = b.date; } if (b.l < yl) { yl = b.l; yld = b.date; } }
  return {
    symbol: String(sym).toUpperCase(), name: (meta && meta.name) || String(sym).toUpperCase(),
    last, change: prev ? last - prev.c : NaN, changePct: prev && prev.c > 0 ? (last / prev.c - 1) * 100 : NaN,
    open: cur.o, high: Math.max(cur.h, last), low: Math.min(cur.l, last), prevClose: prev ? prev.c : NaN,
    volume: cur.v, avgVol10: avg10, yrHi: yh, yrLo: yl, yrHiDate: yhd, yrLoDate: yld,
    mktCap: NaN, sharesOut: NaN, exchange: (meta && meta.exchange) || "", status: "", lastTime,
    pe: NaN, fpe: NaN, eps: NaN, beta: NaN, roe: NaN, netMargin: NaN, revenue: NaN, cash: NaN, earningsRaw: ""
  };
}
function normDaily(rows) {
  return (rows || []).map((r) => Array.isArray(r) ? { date: String(r[0]), o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5] || 0 } : r)
    .filter((b) => b && /^\d{8}$/.test(String(b.date)) && isFinite(b.o) && isFinite(b.h) && isFinite(b.l) && isFinite(b.c) && b.c > 0)
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
}
function normIntraday(rows) {
  return (rows || []).map((r) => Array.isArray(r) ? { ms: +r[0], o: +r[1], h: +r[2], l: +r[3], c: +r[4], v: +r[5] || 0 } : r)
    .filter((b) => b && isFinite(b.ms) && isFinite(b.o) && isFinite(b.h) && isFinite(b.l) && isFinite(b.c) && b.c > 0)
    .sort((a, b) => a.ms - b.ms);
}
function earningsInfo(q) {
  const raw = q.earningsRaw || "";
  const m = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!m) return { iso: "", est: false, days: null, label: T("غير معروف", "Unknown") };
  const mo = +m[1], d = +m[2], y = +m[3];
  const iso = y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  const tp = etParts(Date.now()).date.split("-").map(Number);
  const days = Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(tp[0], tp[1] - 1, tp[2])) / 86400000);
  const est = /est/i.test(raw);
  return { iso, est, days, label: prettyDate(iso) + (est ? T(" (تقديري)", " (est.)") : "") };
}
function buildSessions(ibars, qET) {
  const reg = [];
  for (const b of ibars) {
    const p = etParts(b.ms); const mins = +p.hh * 60 + +p.mm;
    if (mins >= 570 && mins < 960) reg.push({ ms: b.ms, o: b.o, h: b.h, l: b.l, c: b.c, v: b.v, date: p.date, hm: p.hm, mins });
  }
  reg.sort((a, b) => a.ms - b.ms);
  const groups = []; let cur = null;
  for (const b of reg) { if (!cur || cur.date !== b.date) { cur = { date: b.date, bars: [] }; groups.push(cur); } cur.bars.push(b); }
  if (groups.length && qET) {
    const g = groups[groups.length - 1]; const qm = +qET.hh * 60 + +qET.mm;
    if (g.date === qET.date && qm >= 570 && qm < 960) {
      const kept = g.bars.filter((b) => b.mins <= qm + 5);
      if (kept.length >= 2) g.bars = kept;
    }
  }
  return groups.filter((g) => g.bars.length >= 2).slice(-4);
}

/* =========================================================
   ANALYSIS PIPELINE
   buildAnalysis(raw) → D (all numbers + localized text)
   ========================================================= */
function verdictFor(score, extended) {
  if (score >= 70) return extended ? { tone: "warn", ar: "قوي لكن ممتد — لا تطارد", en: "Strong but extended — don't chase" } : { tone: "good", ar: "قوي صعوديًا", en: "Strong bullish" };
  if (score >= 55) return extended ? { tone: "warn", ar: "إيجابي لكن ممتد — انتظر تراجع", en: "Constructive but extended — wait for a pullback" } : { tone: "good", ar: "إيجابي (بنّاء)", en: "Constructive" };
  if (score >= 42) return { tone: "neutral", ar: "محايد — بدون أفضلية واضحة", en: "Neutral — no clear edge" };
  if (score >= 28) return { tone: "warn", ar: "ضعيف", en: "Weak" };
  return { tone: "danger", ar: "سلبي", en: "Bearish" };
}

function buildAnalysis(raw) {
  const q = parseQuote(raw.quote);
  const D = { ready: false, raw, lang: ui.lang, source: raw.source || "live", capturedAt: raw.capturedAt || null, fetchedAt: Date.now(), q, qET: null, warnings: [], notes: [], factors: [], checklist: [], levels: [], error: "" };
  if (!q) { D.error = T("مقدرتش أقرأ بيانات السهم من المصدر.", "Could not read the stock data from the source."); return D; }
  const bars = normDaily(raw.daily);
  if (bars.length < 5) { D.error = T("مفيش بيانات تاريخية كفاية لتحليل السهم ده.", "Not enough historical data to analyse this stock."); return D; }
  const ibars = normIntraday(raw.intraday);

  const tms = q.lastTime ? Date.parse(q.lastTime) : NaN;
  const qET = isFinite(tms) ? etParts(tms) : null; D.qET = qET;
  const qMins = qET ? (+qET.hh * 60 + +qET.mm) : null;
  const qDate = qET ? qET.date.replace(/-/g, "") : "";

  /* Merge today's live quote bar into the daily series when usable */
  let hasToday = false;
  if (qET && qMins >= 570 && q.open > 0 && q.high > 0 && q.low > 0) {
    const lastBar = bars[bars.length - 1];
    if (qDate > lastBar.date) { bars.push({ date: qDate, o: q.open, h: Math.max(q.high, q.last), l: Math.min(q.low, q.last), c: q.last, v: q.volume > 0 ? q.volume : 0, syn: true }); hasToday = true; }
    else if (qDate === lastBar.date) { lastBar.c = q.last; lastBar.h = Math.max(lastBar.h, q.high, q.last); lastBar.l = Math.min(lastBar.l, q.low, q.last); if (q.volume > 0) lastBar.v = Math.max(lastBar.v, q.volume); hasToday = true; }
  }
  const partialVol = hasToday && qMins != null && qMins < 945;
  D.hasToday = hasToday; D.partialVol = partialVol; D.barCount = bars.length;

  const n = bars.length, closes = bars.map((b) => b.c), last = q.last;
  const sma20 = smaAt(closes, 20), sma50 = smaAt(closes, 50), sma200 = smaAt(closes, 200);
  const sma50p = smaAt(closes, 50, 10), sma200p = smaAt(closes, 200, 20);
  const rsi = rsi14w(closes);
  const atr = atr14w(bars); const atrPct = atr != null ? (atr / last) * 100 : null;
  const roc5 = n > 5 ? (last / closes[n - 6] - 1) * 100 : null;
  const roc20 = n > 20 ? (last / closes[n - 21] - 1) * 100 : null;
  const rets = []; for (let i = Math.max(1, n - 20); i < n; i++) rets.push(Math.log(closes[i] / closes[i - 1]));
  const rv20 = rets.length > 5 ? stdevOf(rets) * Math.sqrt(252) * 100 : null;
  const prior = hasToday ? bars.slice(0, -1) : bars.slice();
  const last20 = prior.slice(-20);
  const avgVol20 = last20.length >= 5 ? meanOf(last20.map((b) => b.v)) : null;
  const adv = avgVol20 != null ? avgVol20 * last : null;
  const todayVol = hasToday ? bars[n - 1].v : (q.volume > 0 ? q.volume : null);
  const rvol = (avgVol20 != null && avgVol20 > 0 && todayVol != null) ? todayVol / avgVol20 : null;
  const hi20 = Math.max.apply(null, bars.slice(-20).map((b) => b.h));
  const lo20 = Math.min.apply(null, bars.slice(-20).map((b) => b.l));
  const yrHi = isFinite(q.yrHi) ? q.yrHi : Math.max.apply(null, bars.map((b) => b.h));
  const yrLo = isFinite(q.yrLo) ? q.yrLo : Math.min.apply(null, bars.map((b) => b.l));
  let pivot = null;
  if (hasToday && n >= 2) {
    const pv = bars[n - 2]; const p = (pv.h + pv.l + pv.c) / 3;
    pivot = { p, r1: 2 * p - pv.l, s1: 2 * p - pv.h, h: pv.h, l: pv.l, c: pv.c };
  }

  /* ---------- Intraday session metrics ---------- */
  let intra = null;
  const sessions = buildSessions(ibars, qET);
  if (sessions.length) {
    const s = sessions[sessions.length - 1], sb = s.bars;
    let pv = 0, tv = 0; const vwapSeries = [];
    for (const b of sb) { const tp = (b.h + b.l + b.c) / 3; if (b.v > 0) { pv += tp * b.v; tv += b.v; } vwapSeries.push(tv > 0 ? pv / tv : tp); }
    const vwap = vwapSeries[vwapSeries.length - 1];
    const dayHigh = Math.max.apply(null, sb.map((b) => b.h)), dayLow = Math.min.apply(null, sb.map((b) => b.l));
    const f3 = sb.slice(0, Math.min(3, sb.length)), f6 = sb.slice(0, Math.min(6, sb.length));
    const or15 = { h: Math.max.apply(null, f3.map((b) => b.h)), l: Math.min.apply(null, f3.map((b) => b.l)) };
    const or30 = sb.length >= 6 ? { h: Math.max.apply(null, f6.map((b) => b.h)), l: Math.min.apply(null, f6.map((b) => b.l)) } : null;
    const sKey = s.date.replace(/-/g, "");
    const di = bars.findIndex((b) => b.date === sKey);
    let sPrevClose = null;
    if (di > 0) sPrevClose = bars[di - 1].c; else if (di === 0 && isFinite(q.prevClose)) sPrevClose = q.prevClose;
    if (sPrevClose == null && qET && s.date === qET.date && isFinite(q.prevClose)) sPrevClose = q.prevClose;
    const pos = dayHigh > dayLow ? clamp((last - dayLow) / (dayHigh - dayLow), 0, 100 / 100) : 0.5;
    const vwapRef = vwapSeries[Math.max(0, vwapSeries.length - 7)];
    intra = {
      sessions, date: s.date, bars: sb, vwapSeries, vwap, dayHigh, dayLow, dayOpen: sb[0].o, or15, or30, pos,
      vsVwap: vwap > 0 ? ((last - vwap) / vwap) * 100 : null, vwapSlope: vwap - vwapRef,
      sessionChange: sPrevClose ? (last / sPrevClose - 1) * 100 : null, prevClose: sPrevClose,
      sessionLabel: prettyDate(s.date) + " · " + sb[0].hm + "–" + sb[sb.length - 1].hm + " ET"
    };
  }
  const earnings = earningsInfo(q);
  D.earnings = earnings;

  /* ---------- Transparent factor scoring ---------- */
  const factors = [];
  const addFac = (ar, en, weight, score, note) => factors.push({ name: T(ar, en), ar, en, weight, score: clamp(Math.round(score), 0, 100), note });

  /* 1) Short-term trend (20%) */
  let trendScore = 50, trendNote = T("تاريخ غير كافي لحساب SMA20/50.", "Not enough history for SMA20/50.");
  if (sma20 != null && sma50 != null) {
    trendScore = 0;
    if (last > sma20) trendScore += 30; else if (last > sma20 * 0.985) trendScore += 12;
    if (sma20 > sma50) trendScore += 35;
    if (last > sma50) trendScore += 15;
    if (sma50p != null) { if (sma50 > sma50p) trendScore += 20; else if (sma50 > sma50p * 0.995) trendScore += 10; } else trendScore += 10;
    trendNote = T("السعر " + (last > sma20 ? "فوق" : "تحت") + " SMA20 (" + bdi(px(sma20)) + ") · SMA20 " + (sma20 > sma50 ? "فوق" : "تحت") + " SMA50 (" + bdi(px(sma50)) + ") · SMA50 " + (sma50p != null && sma50 > sma50p ? "صاعدة" : "مش صاعدة") + " خلال 10 جلسات",
      "Price " + (last > sma20 ? "above" : "below") + " SMA20 (" + bdi(px(sma20)) + ") · SMA20 " + (sma20 > sma50 ? "above" : "below") + " SMA50 (" + bdi(px(sma50)) + ") · SMA50 " + (sma50p != null && sma50 > sma50p ? "rising" : "not rising") + " over 10 sessions");
  }
  addFac("الاتجاه قصير المدى (SMA20/50)", "Short-term trend (SMA20/50)", 20, trendScore, trendNote);

  /* 2) Long-term structure (10%) */
  let ltScore = 50, ltNote = T("أقل من 200 جلسة — SMA200 غير متاح، فالعامل محايد (50).", "Fewer than 200 sessions — SMA200 unavailable, so the factor is neutral (50).");
  if (sma200 != null) {
    ltScore = last > sma200 ? 65 : 10;
    if (sma200p != null) { if (sma200 > sma200p) ltScore += 25; } else ltScore += 12;
    if (sma50 != null && sma50 > sma200) ltScore += 10;
    ltNote = T("السعر " + (last > sma200 ? "فوق" : "تحت") + " SMA200 (" + bdi(px(sma200)) + ") · SMA200 " + (sma200p != null && sma200 > sma200p ? "صاعدة" : "مش صاعدة") + " · SMA50 " + (sma50 != null && sma50 > sma200 ? "فوق" : "تحت") + " SMA200",
      "Price " + (last > sma200 ? "above" : "below") + " SMA200 (" + bdi(px(sma200)) + ") · SMA200 " + (sma200p != null && sma200 > sma200p ? "rising" : "not rising") + " · SMA50 " + (sma50 != null && sma50 > sma200 ? "above" : "below") + " SMA200");
  }
  addFac("الاتجاه طويل المدى (SMA200)", "Long-term structure (SMA200)", 10, ltScore, ltNote);

  /* 3) Momentum: RSI14 + ROC (15%) */
  let momScore = 50, momNote = T("تاريخ غير كافي لحساب RSI(14).", "Not enough history for RSI(14).");
  if (rsi != null) {
    momScore = rsi < 25 ? 20 : rsi < 35 ? 30 : rsi < 45 ? 48 : rsi <= 55 ? 60 : rsi <= 68 ? 90 : rsi <= 75 ? 80 : rsi <= 82 ? 65 : 50;
    if (roc5 != null && roc5 > 0) momScore += 5;
    if (roc20 != null && roc20 > 0) momScore += 5;
    momNote = T("RSI(14) = " + bdi(fmt(rsi, 1)) + " · ROC 5 جلسات " + bdi((roc5 != null ? (roc5 >= 0 ? "+" : "−") + fmt(Math.abs(roc5), 2) + "%" : "—")) + " · ROC 20 جلسة " + bdi((roc20 != null ? (roc20 >= 0 ? "+" : "−") + fmt(Math.abs(roc20), 2) + "%" : "—")),
      "RSI(14) = " + bdi(fmt(rsi, 1)) + " · ROC 5 sessions " + bdi(roc5 != null ? (roc5 >= 0 ? "+" : "−") + fmt(Math.abs(roc5), 2) + "%" : "—") + " · ROC 20 sessions " + bdi(roc20 != null ? (roc20 >= 0 ? "+" : "−") + fmt(Math.abs(roc20), 2) + "%" : "—"));
  }
  addFac("الزخم (RSI14 + ROC)", "Momentum (RSI14 + ROC)", 15, momScore, momNote);

  /* 4) Intraday structure: VWAP + opening range + day position (20%) */
  let intraScore = 50, intraNote = T("مفيش بيانات جلسة لحظية متاحة — العامل محايد (50).", "No intraday session data available — factor neutral (50).");
  if (intra) {
    intraScore = 0;
    if (intra.vsVwap != null) { if (intra.vsVwap > 0) intraScore += 35; else if (intra.vsVwap > -0.5) intraScore += 20; }
    if (intra.vwapSlope > 0) intraScore += 10;
    if (last > intra.or15.h) intraScore += 20; else if (last >= intra.or15.l) intraScore += 10;
    intraScore += intra.pos * 25;
    if (intra.sessionChange != null && intra.sessionChange > 0) intraScore += 10;
    intraNote = T("السعر " + (intra.vsVwap != null && intra.vsVwap >= 0 ? "فوق" : "تحت") + " VWAP (" + bdi(px(intra.vwap)) + ") بنسبة " + bdi((intra.vsVwap != null ? (intra.vsVwap >= 0 ? "+" : "−") + fmt(Math.abs(intra.vsVwap), 2) + "%" : "—")) + " · موقع " + bdi(fmt(intra.pos * 100, 0) + "%") + " من مدى الجلسة · " + (last > intra.or15.h ? "فوق" : last >= intra.or15.l ? "داخل" : "تحت") + " نطاق أول 15 دقيقة (" + bdi(px(intra.or15.l) + "–" + px(intra.or15.h)) + ")",
      "Price " + (intra.vsVwap != null && intra.vsVwap >= 0 ? "above" : "below") + " VWAP (" + bdi(px(intra.vwap)) + ") by " + bdi(intra.vsVwap != null ? (intra.vsVwap >= 0 ? "+" : "−") + fmt(Math.abs(intra.vsVwap), 2) + "%" : "—") + " · at " + bdi(fmt(intra.pos * 100, 0) + "%") + " of the session range · " + (last > intra.or15.h ? "above" : last >= intra.or15.l ? "inside" : "below") + " the first 15-min range (" + bdi(px(intra.or15.l) + "–" + px(intra.or15.h)) + ")");
  }
  addFac("داخل الجلسة (VWAP / الافتتاح)", "Intraday (VWAP / opening range)", 20, intraScore, intraNote);

  /* 5) Liquidity (15%) */
  let liqScore = 50, shareScore = null, dollarScore = null, liqNote = T("بيانات الحجم غير كافية.", "Volume data is insufficient.");
  if (avgVol20 != null && isFinite(avgVol20)) {
    shareScore = avgVol20 >= 20e6 ? 100 : avgVol20 >= 10e6 ? 86 : avgVol20 >= 5e6 ? 72 : avgVol20 >= 2e6 ? 56 : avgVol20 >= 1e6 ? 42 : avgVol20 >= 0.5e6 ? 26 : 12;
    dollarScore = adv >= 100e6 ? 100 : adv >= 50e6 ? 86 : adv >= 20e6 ? 72 : adv >= 10e6 ? 58 : adv >= 5e6 ? 44 : adv >= 2e6 ? 30 : adv >= 1e6 ? 20 : 10;
    liqScore = Math.max(shareScore, dollarScore);
    liqNote = T("متوسط حجم 20 جلسة " + bdi(mVol(avgVol20)) + " سهم (~" + bdi(moneyShort(adv)) + " يوميًا)", "20-session avg volume " + bdi(mVol(avgVol20)) + " shares (~" + bdi(moneyShort(adv)) + "/day)");
  }
  addFac("السيولة", "Liquidity", 15, liqScore, liqNote);

  /* 6) Volatility fit (10%) */
  let volScore = 50, volNote = T("ATR غير متاح.", "ATR unavailable.");
  if (atrPct != null) {
    volScore = atrPct < 0.8 ? 15 : atrPct < 1.5 ? 45 : atrPct < 2.5 ? 78 : atrPct <= 6 ? 100 : atrPct <= 9 ? 82 : atrPct <= 13 ? 62 : 42;
    volNote = T("ATR(14) = " + bdi(px(atr)) + " = " + bdi(fmt(atrPct, 2) + "%") + " من السعر · تقلب محقق 20 يوم " + bdi((rv20 != null ? fmt(rv20, 1) + "%" : "—")),
      "ATR(14) = " + bdi(px(atr)) + " = " + bdi(fmt(atrPct, 2) + "%") + " of price · 20-day realized vol " + bdi(rv20 != null ? fmt(rv20, 1) + "%" : "—"));
  }
  addFac("ملاءمة التقلب (ATR%)", "Volatility fit (ATR%)", 10, volScore, volNote);

  /* 7) Relative volume (10%) */
  let rvScore = 50, rvNote = T("مفيش حجم نسبي متاح.", "Relative volume unavailable.");
  if (rvol != null) {
    rvScore = rvol >= 3 ? 100 : rvol >= 2 ? 88 : rvol >= 1.5 ? 78 : rvol >= 1 ? 65 : rvol >= 0.7 ? 48 : rvol >= 0.4 ? 32 : 18;
    rvNote = T("حجم اليوم ÷ متوسط 20 جلسة = " + bdi(fmt(rvol, 2) + "×") + (partialVol ? " (حجم اليوم جزئي)" : ""), "Today's volume ÷ 20-session average = " + bdi(fmt(rvol, 2) + "×") + (partialVol ? " (today's volume is partial)" : ""));
  }
  addFac("الحجم النسبي (RVOL)", "Relative volume (RVOL)", 10, rvScore, rvNote);

  D.factors = factors;
  const weighted = factors.reduce((s, f) => s + (f.score * f.weight) / 100, 0);
  const score = Math.round(weighted);
  const overVwap = intra && intra.vsVwap != null && intra.vsVwap > 8;
  const farSma20 = sma20 != null && (last - sma20) / sma20 > 0.35;
  const extended = (rsi != null && rsi > 78) || overVwap || farSma20;
  const vd = verdictFor(score, extended);
  D.score = score; D.weighted = weighted; D.extended = extended; D.verdict = { tone: vd.tone, label: T(vd.ar, vd.en), ar: vd.ar, en: vd.en };
  D.t = { last, sma20, sma50, sma200, sma50p, sma200p, rsi, atr, atrPct, roc5, roc20, rv20, avgVol20, todayVol, adv, rvol, hi20, lo20, yrHi, yrLo, pivot, shareScore, dollarScore, liqScore };
  D.intra = intra;

  /* ---------- Warnings & notes ---------- */
  const warn = (tone, text) => D.warnings.push({ tone, text });
  if (rsi != null && rsi > 75) warn(rsi > 82 ? "danger" : "warn", T("RSI(14) = " + bdi(fmt(rsi, 1)) + " — في منطقة التشبع الشرائي. الدخول هنا مطاردة للسعر، والمخاطرة/المكافأة أسوأ من انتظار تراجع.", "RSI(14) = " + bdi(fmt(rsi, 1)) + " — overbought territory. Entering here is chasing; risk/reward is worse than waiting for a pullback."));
  if (overVwap) warn("warn", T("السعر أعلى من VWAP بنسبة " + bdi(fmt(intra.vsVwap, 1) + "%") + " — امتداد كبير داخل الجلسة؛ لو ناوي تدخل، استنى ارتداد ناحية VWAP بدل المطاردة.", "Price is " + bdi(fmt(intra.vsVwap, 1) + "%") + " above VWAP — a large intraday extension; if you plan to enter, wait for a pullback toward VWAP instead of chasing."));
  if (farSma20) warn("warn", T("السعر أعلى من SMA20 بنسبة " + bdi(fmt((last / sma20 - 1) * 100, 1) + "%") + " — امتداد كبير عن المتوسط؛ تصحيحات الأسهم الصغيرة بتبقى عنيفة.", "Price is " + bdi(fmt((last / sma20 - 1) * 100, 1) + "%") + " above SMA20 — a large extension; small-cap pullbacks tend to be violent."));
  if (sma20 != null && sma50 != null) {
    if (last < sma20 && last < sma50) warn("warn", T("السعر تحت SMA20 (" + bdi(px(sma20)) + ") وSMA50 (" + bdi(px(sma50)) + ") — الاتجاه قصير المدى هابط، والشراء هنا ضد الاتجاه.", "Price is below SMA20 (" + bdi(px(sma20)) + ") and SMA50 (" + bdi(px(sma50)) + ") — the short-term trend is down, and buying here fights it."));
    if (sma20 < sma50 && sma200 != null && sma50 < sma200) warn("warn", T("ترتيب المتوسطات هبوطي كامل (" + bdi("SMA20 < SMA50 < SMA200") + ") — الأداء على المدى الطويل ضعيف.", "A full bearish moving-average stack (" + bdi("SMA20 < SMA50 < SMA200") + ") — long-term performance is weak."));
    if (sma200 != null && last < sma200) warn("warn", T("السعر تحت SMA200 (" + bdi(px(sma200)) + ") — الاتجاه طويل المدى مش في صالح المشترين.", "Price is below SMA200 (" + bdi(px(sma200)) + ") — the long-term trend is not in buyers' favour."));
  }
  if (avgVol20 != null) {
    if (liqScore < 40) warn("danger", T("سيولة ضعيفة: متوسط الحجم " + bdi(mVol(avgVol20)) + " سهم وقيمة تداول ~" + bdi(moneyShort(adv)) + " يوميًا — السبريد والانزلاق ممكن ياكلوا الربح، وتنفيذ حجم كبير صعب.", "Thin liquidity: average volume " + bdi(mVol(avgVol20)) + " shares and ~" + bdi(moneyShort(adv)) + " traded per day — spread and slippage can eat the profit, and large size is hard to fill."));
    else if (liqScore < 55) warn("warn", T("سيولة متوسطة/منخفضة: متوسط الحجم " + bdi(mVol(avgVol20)) + " سهم (~" + bdi(moneyShort(adv)) + ") — خد حجمك بحذر وراقب السبريد.", "Moderate/low liquidity: average volume " + bdi(mVol(avgVol20)) + " shares (~" + bdi(moneyShort(adv)) + ") — size carefully and watch the spread."));
  }
  if (atrPct != null) {
    if (atrPct > 9) warn("warn", T("تقلب عالي: ATR(14) = " + bdi(px(atr) + " (" + fmt(atrPct, 1) + "%)") + " — حركة عنيفة؛ قلل الحجم ووسّع الوقف المنطقي أو تجاوز.", "High volatility: ATR(14) = " + bdi(px(atr) + " (" + fmt(atrPct, 1) + "%)") + " — violent moves; cut size, widen the logical stop or pass."));
    else if (atrPct < 1.2) warn("warn", T("تقلب منخفض: ATR(14) = " + bdi(px(atr) + " (" + fmt(atrPct, 2) + "%)") + " — حركة صغيرة، والتكاليف هتكون نسبة كبيرة من أي ربح.", "Low volatility: ATR(14) = " + bdi(px(atr) + " (" + fmt(atrPct, 2) + "%)") + " — small moves, so costs will be a large share of any profit."));
  }
  if (rvol != null && rvol < 0.6 && !partialVol) warn("warn", T("الحجم النسبي " + bdi(fmt(rvol, 2) + "×") + " — حجم اليوم أقل من المعتاد؛ الحركة ممكن تكون ضعيفة.", "Relative volume is " + bdi(fmt(rvol, 2) + "×") + " — today's volume is below usual; the move may be weak."));
  if (hasToday && isFinite(q.prevClose) && q.prevClose > 0 && q.open > 0) {
    const gap = (q.open / q.prevClose - 1) * 100;
    if (Math.abs(gap) > 5) warn("warn", T("فجوة " + bdi(fmt(Math.abs(gap), 1) + "%") + (gap > 0 ? " للأعلى" : " للأسفل") + " عند الافتتاح — أول 15–30 دقيقة ممكن تكون متقلبة وغير مستقرة.", "A " + bdi(fmt(Math.abs(gap), 1) + "%") + (gap > 0 ? " gap up" : " gap down") + " at the open — the first 15–30 minutes can be volatile and unstable."));
  }
  if (earnings.iso && earnings.days != null && earnings.days >= 0) {
    if (earnings.days <= 7) warn("danger", T("أرباح قريبة جدًا: " + bdi(earnings.label) + " (بعد " + bdi(fmt0(earnings.days)) + " يوم) — فجوة سعرية محتملة والمخاطرة مختلفة تمامًا عن السكالب العادي. الأفضل تتجنب أو تصغّر الحجم جدًا.", "Earnings are very close: " + bdi(earnings.label) + " (in " + bdi(fmt0(earnings.days)) + " days) — a price gap is possible and the risk is completely different from a normal scalp. Best to avoid or trade tiny size."));
    else if (earnings.days <= 14) warn("warn", T("أرباح قريبة: " + bdi(earnings.label) + " (بعد " + bdi(fmt0(earnings.days)) + " يوم) — ممكن تبدأ تقلبات وتوقعات قبلها؛ خطط لخروجك.", "Earnings are approaching: " + bdi(earnings.label) + " (in " + bdi(fmt0(earnings.days)) + " days) — positioning and volatility can build; plan your exit."));
    else D.notes.push(T("أرباح قادمة: " + bdi(earnings.label) + " (بعد " + bdi(fmt0(earnings.days)) + " يوم) — خطط لخروجك قبلها أو صغّر الحجم وقتها.", "Upcoming earnings: " + bdi(earnings.label) + " (in " + bdi(fmt0(earnings.days)) + " days) — plan to exit before them or cut size around them."));
  }
  if (bars.length < 200) warn(bars.length < 60 ? "danger" : "warn", T("تاريخ السهم " + bdi(String(bars.length)) + " جلسة بس — أقل من 200 جلسة، فـ SMA200 والقراءات طويلة المدى غير موثوقة.", "The stock has only " + bdi(String(bars.length)) + " sessions of history — fewer than 200, so SMA200 and long-term reads are unreliable."));
  if (last < 1) warn("danger", T("سعر السهم أقل من " + bdi("$1") + " (penny stock) — سبريد أوسع، قواعد إدراج مختلفة، وتقلب أعلى.", "The stock is below " + bdi("$1") + " (penny stock) — wider spreads, different listing rules and higher volatility."));
  if (partialVol) D.notes.push(T("الحجم اليومي في البيانات جزئي (الجلسة لسه جارية أو جلسة نصف يوم) — الحجم النسبي الحقيقي أعلى، فخد عامل الحجم وRVOL بحذر.", "Today's volume in the data is partial (the session is still open or it was a half day) — true relative volume is higher, so treat the volume and RVOL factors with caution."));
  if (!hasToday && qET) D.notes.push(T("آخر جلسة مسجلة في الشموع اللحظية هي " + prettyDate(intra ? intra.date : qET.date) + "، والاقتباس الحالي عمره " + bdi(qET.hm) + " ET — يعني السوق لسه مفتحش أو البيانات اللحظية متأخرة.", "The latest session in the intraday bars is " + prettyDate(intra ? intra.date : qET.date) + " while the quote timestamp is " + bdi(qET.hm) + " ET — the market has not opened yet or intraday data is lagging."));
  if (!intra) D.notes.push(T("مفيش شموع لحظية متاحة للتحليل — عامل «داخل الجلسة» اتحسب محايد (50).", "No intraday bars were available — the intraday factor was set to neutral (50)."));

  /* ---------- Summary text ---------- */
  const pl = [];
  if (sma20 != null && sma50 != null) {
    if (last > sma20 && sma20 > sma50) pl.push(T("الاتجاه قصير المدى صاعد: السعر فوق SMA20 (" + bdi(px(sma20)) + ") وSMA20 فوق SMA50 (" + bdi(px(sma50)) + ").", "The short-term trend is up: price is above SMA20 (" + bdi(px(sma20)) + ") and SMA20 is above SMA50 (" + bdi(px(sma50)) + ")."));
    else if (last < sma20 && sma20 < sma50) pl.push(T("الاتجاه قصير المدى هابط: السعر تحت SMA20 (" + bdi(px(sma20)) + ") وSMA20 تحت SMA50 (" + bdi(px(sma50)) + ").", "The short-term trend is down: price is below SMA20 (" + bdi(px(sma20)) + ") and SMA20 is below SMA50 (" + bdi(px(sma50)) + ")."));
    else pl.push(T("الاتجاه قصير المدى مختلط: السعر " + (last > sma20 ? "فوق" : "تحت") + " SMA20 (" + bdi(px(sma20)) + ") وSMA20 " + (sma20 > sma50 ? "فوق" : "تحت") + " SMA50 (" + bdi(px(sma50)) + ").", "The short-term trend is mixed: price is " + (last > sma20 ? "above" : "below") + " SMA20 (" + bdi(px(sma20)) + ") and SMA20 is " + (sma20 > sma50 ? "above" : "below") + " SMA50 (" + bdi(px(sma50)) + ")."));
  }
  if (rsi != null) {
    const zone = rsi >= 70 ? T("تشبع شرائي", "overbought") : rsi >= 55 ? T("زخم إيجابي", "positive momentum") : rsi > 45 ? T("محايد", "neutral") : rsi > 30 ? T("ضعف", "weak") : T("تشبع بيعي", "oversold");
    pl.push(T("RSI(14) عند " + bdi(fmt(rsi, 1)) + " (" + zone + ").", "RSI(14) is " + bdi(fmt(rsi, 1)) + " (" + zone + ")."));
  }
  if (intra && intra.vsVwap != null) {
    pl.push(T("في آخر جلسة (" + prettyDate(intra.date) + ") السعر " + (intra.vsVwap >= 0 ? "فوق" : "تحت") + " VWAP (" + bdi(px(intra.vwap)) + ") بنسبة " + bdi(fmt(Math.abs(intra.vsVwap), 2) + "%") + " و" + (intra.pos >= 0.7 ? "قرب أعلى اليوم" : intra.pos <= 0.3 ? "قرب أدنى اليوم" : "في منتصف مدى اليوم") + ".",
      "In the latest session (" + prettyDate(intra.date) + ") price is " + (intra.vsVwap >= 0 ? "above" : "below") + " VWAP (" + bdi(px(intra.vwap)) + ") by " + bdi(fmt(Math.abs(intra.vsVwap), 2) + "%") + " and " + (intra.pos >= 0.7 ? "near the day's high" : intra.pos <= 0.3 ? "near the day's low" : "mid-range") + "."));
  }
  if (avgVol20 != null) pl.push(T("متوسط التداول اليومي " + bdi(mVol(avgVol20)) + " سهم (~" + bdi(moneyShort(adv)) + ").", "Average daily volume is " + bdi(mVol(avgVol20)) + " shares (~" + bdi(moneyShort(adv)) + ")."));
  D.summary = pl.join(" ") + " " + T("النتيجة المنهجية " + bdi(score + "/100") + ": " + D.verdict.label + ".", "Systematic score " + bdi(score + "/100") + ": " + D.verdict.label + ".");

  /* ---------- Scalping suitability checklist ---------- */
  const cl = (status, label, text) => D.checklist.push({ status, label, text });
  if (last >= 1) cl("ok", T("السعر فوق $1", "Price above $1"), T(bdi(px(last)) + " — مش penny stock.", bdi(px(last)) + " — not a penny stock."));
  else cl("bad", T("السعر فوق $1", "Price above $1"), T(bdi(px(last)) + " — أقل من دولار؛ مخاطر وسبريد أعلى.", bdi(px(last)) + " — below $1; higher risk and spread."));
  if (avgVol20 != null) {
    if (avgVol20 >= 2e6) cl("ok", T("متوسط الحجم اليومي", "Average daily volume"), T(bdi(mVol(avgVol20)) + " سهم — سيولة كويسة للتنفيذ.", bdi(mVol(avgVol20)) + " shares — good liquidity for execution."));
    else if (avgVol20 >= 0.5e6) cl("warn", T("متوسط الحجم اليومي", "Average daily volume"), T(bdi(mVol(avgVol20)) + " سهم — متوسط/منخفض؛ راقب السبريد.", bdi(mVol(avgVol20)) + " shares — moderate/low; watch the spread."));
    else cl("bad", T("متوسط الحجم اليومي", "Average daily volume"), T(bdi(mVol(avgVol20)) + " سهم — سيولة ضعيفة للسكالبينج.", bdi(mVol(avgVol20)) + " shares — too thin for scalping."));
    if (adv >= 10e6) cl("ok", T("قيمة التداول اليومية", "Daily dollar volume"), T("~" + bdi(moneyShort(adv)) + " يوميًا — كافية للأسهم الصغيرة.", "~" + bdi(moneyShort(adv)) + " per day — enough for small caps."));
    else if (adv >= 2e6) cl("warn", T("قيمة التداول اليومية", "Daily dollar volume"), T("~" + bdi(moneyShort(adv)) + " يوميًا — خد حجم صغير وراقب الانزلاق.", "~" + bdi(moneyShort(adv)) + " per day — keep size small and watch slippage."));
    else cl("bad", T("قيمة التداول اليومية", "Daily dollar volume"), T("~" + bdi(moneyShort(adv)) + " يوميًا — سيولة ضعيفة؛ الانزلاق هيكون كبير.", "~" + bdi(moneyShort(adv)) + " per day — thin; slippage will be large."));
  }
  if (atrPct != null) {
    if (atrPct >= 1.5 && atrPct <= 8) cl("ok", T("التقلب (ATR%)", "Volatility (ATR%)"), T("ATR = " + bdi(fmt(atrPct, 2) + "%") + " — حركة كافية للسكالب من غير ما تكون هستيرية.", "ATR = " + bdi(fmt(atrPct, 2) + "%") + " — enough movement to scalp without being wild."));
    else if ((atrPct >= 1 && atrPct < 1.5) || (atrPct > 8 && atrPct <= 12)) cl("warn", T("التقلب (ATR%)", "Volatility (ATR%)"), T("ATR = " + bdi(fmt(atrPct, 2) + "%") + (atrPct < 1.5 ? " — حركة صغيرة؛ التكاليف هتكون نسبة كبيرة." : " — تقلب عالي؛ صغّر الحجم."), "ATR = " + bdi(fmt(atrPct, 2) + "%") + (atrPct < 1.5 ? " — small moves; costs will be a big share." : " — high volatility; reduce size.")));
    else cl("bad", T("التقلب (ATR%)", "Volatility (ATR%)"), T("ATR = " + bdi(fmt(atrPct, 2) + "%") + (atrPct < 1 ? " — هادي جدًا للسكالب." : " — عنيف جدًا؛ مخاطرة عالية."), "ATR = " + bdi(fmt(atrPct, 2) + "%") + (atrPct < 1 ? " — too quiet to scalp." : " — too violent; high risk.")));
  }
  if (rvol != null) {
    const rvf = partialVol ? T(" (جزئي)", " (partial)") : "";
    if (rvol >= 1.2) cl("ok", T("الحجم النسبي (RVOL)", "Relative volume (RVOL)"), T(bdi(fmt(rvol, 2) + "×") + " — السيولة أعلى من المعتاد" + rvf + ".", bdi(fmt(rvol, 2) + "×") + " — busier than usual" + rvf + "."));
    else if (rvol >= 0.6) cl("warn", T("الحجم النسبي (RVOL)", "Relative volume (RVOL)"), T(bdi(fmt(rvol, 2) + "×") + " — حجم عادي/أقل شوية" + rvf + "؛ الحركة ممكن تكون أبطأ.", bdi(fmt(rvol, 2) + "×") + " — normal/slightly quiet" + rvf + "; moves may be slower."));
    else cl("bad", T("الحجم النسبي (RVOL)", "Relative volume (RVOL)"), T(bdi(fmt(rvol, 2) + "×") + " — حجم ضعيف" + rvf + "؛ مفيش اهتمام كافي للحركة.", bdi(fmt(rvol, 2) + "×") + " — weak volume" + rvf + "; not enough interest for a move."));
  }
  if (sma20 != null && sma50 != null) {
    if (last > sma20 && sma20 > sma50 && (sma200 == null || last > sma200)) cl("ok", T("اتجاه السعر", "Price trend"), T("فوق SMA20 وSMA50" + (sma200 != null ? " وSMA200" : "") + " — الاتجاه في صالح المشترين.", "Above SMA20, SMA50" + (sma200 != null ? " and SMA200" : "") + " — trend favours buyers."));
    else if (last < sma20 && last < sma50) cl("bad", T("اتجاه السعر", "Price trend"), T("تحت SMA20 وSMA50 — الشراء هنا ضد الاتجاه.", "Below SMA20 and SMA50 — buying here fights the trend."));
    else cl("warn", T("اتجاه السعر", "Price trend"), T("إشارات متضاربة بين السعر والمتوسطات — استنى وضوح.", "Mixed signals between price and the moving averages — wait for clarity."));
  }
  if (intra && intra.vsVwap != null) {
    if (intra.vsVwap > 0) cl("ok", T("فوق VWAP", "Above VWAP"), T("السعر " + bdi(fmt(intra.vsVwap, 2) + "%") + " فوق VWAP — المشترون مسيطرين داخل الجلسة.", "Price is " + bdi(fmt(intra.vsVwap, 2) + "%") + " above VWAP — buyers are in control intraday."));
    else if (intra.vsVwap > -0.5) cl("warn", T("فوق VWAP", "Above VWAP"), T("السعر " + bdi(fmt(Math.abs(intra.vsVwap), 2) + "%") + " تحت VWAP — قريب من المتوسط، استنى تأكيد.", "Price is " + bdi(fmt(Math.abs(intra.vsVwap), 2) + "%") + " below VWAP — near the average, wait for confirmation."));
    else cl("bad", T("فوق VWAP", "Above VWAP"), T("السعر " + bdi(fmt(Math.abs(intra.vsVwap), 2) + "%") + " تحت VWAP — البائعون مسيطرين داخل الجلسة.", "Price is " + bdi(fmt(Math.abs(intra.vsVwap), 2) + "%") + " below VWAP — sellers are in control intraday."));
  } else cl("info", T("فوق VWAP", "Above VWAP"), T("مفيش بيانات لحظية لحساب VWAP.", "No intraday data to compute VWAP."));
  if (earnings.iso && earnings.days != null && earnings.days >= 0) {
    if (earnings.days > 7) cl("ok", T("مفيش أرباح خلال 7 أيام", "No earnings within 7 days"), T("أقرب أرباح: " + bdi(earnings.label) + " (بعد " + bdi(fmt0(earnings.days)) + " يوم).", "Next earnings: " + bdi(earnings.label) + " (in " + bdi(fmt0(earnings.days)) + " days)."));
    else cl("warn", T("مفيش أرباح خلال 7 أيام", "No earnings within 7 days"), T("أرباح " + bdi(earnings.label) + " (بعد " + bdi(fmt0(earnings.days)) + " يوم) — فجوة محتملة.", "Earnings " + bdi(earnings.label) + " (in " + bdi(fmt0(earnings.days)) + " days) — gap risk."));
  } else cl("info", T("مفيش أرباح خلال 7 أيام", "No earnings within 7 days"), T("تاريخ الأرباح القادم مش متاح من المصدر.", "Next earnings date is not available from the source."));
  if (bars.length >= 200) cl("ok", T("تاريخ كافٍ للمؤشرات", "Enough history for indicators"), T(bdi(String(bars.length)) + " جلسة — SMA200 متاح.", bdi(String(bars.length)) + " sessions — SMA200 available."));
  else if (bars.length >= 60) cl("warn", T("تاريخ كافٍ للمؤشرات", "Enough history for indicators"), T(bdi(String(bars.length)) + " جلسة — SMA200 غير متاح.", bdi(String(bars.length)) + " sessions — SMA200 unavailable."));
  else cl("bad", T("تاريخ كافٍ للمؤشرات", "Enough history for indicators"), T(bdi(String(bars.length)) + " جلسة بس — قراءات غير موثوقة.", "Only " + bdi(String(bars.length)) + " sessions — unreliable reads."));
  const okN = D.checklist.filter((c) => c.status === "ok").length, warnN = D.checklist.filter((c) => c.status === "warn").length, badN = D.checklist.filter((c) => c.status === "bad").length;
  let cTone, cTxt;
  if (badN >= 2 || okN <= 3) { cTone = "bad"; cTxt = T("⛔ حسب القواعد دي، السهم مش مناسب لاسكالبينج لحظي دلوقتي — المخاطر أو السيولة أو الاتجاه مش في صالحك.", "⛔ By these rules, this stock is not suitable for intraday scalping right now — risk, liquidity or trend is not on your side."); }
  else if (badN === 0 && okN >= 7) { cTone = "good"; cTxt = T("✅ حسب القواعد دي، السهم مناسب للمراقبة ضمن خطة واضحة (حجم، وقف، أهداف) — ده مش إشارة دخول بحد ذاته.", "✅ By these rules, the stock is suitable to watch within a clear plan (size, stop, targets) — this is not an entry signal by itself."); }
  else if (badN >= 1) { cTone = "warn"; cTxt = T("⚠️ فيه " + bdi(String(badN)) + " عامل راسب على الأقل — لو لسه مهتم، احترم النقط الحمراء فوق.", "⚠️ At least " + bdi(String(badN)) + " item(s) failed — if you are still interested, respect the red flags above."); }
  else { cTone = "warn"; cTxt = T("⚠️ مناسب بحذر — فيه شروط مش مثالية؛ راجع النقط اللي عليها تحذير قبل أي قرار.", "⚠️ Suitable with caution — some conditions are not ideal; review the warned items before deciding."); }
  D.check = { okN, warnN, badN, tone: cTone, summary: cTxt };

  /* ---------- Key levels (sorted high → low) ---------- */
  const lv = [];
  const addLv = (label, v) => { if (v != null && isFinite(v) && v > 0) lv.push({ label, v }); };
  addLv(T("أعلى 52 أسبوع", "52-week high"), yrHi);
  addLv(T("أعلى 20 جلسة", "20-day high"), hi20);
  if (pivot) { addLv("R1", pivot.r1); addLv(T("Pivot", "Pivot"), pivot.p); addLv("S1", pivot.s1); }
  addLv("SMA200", sma200); addLv("SMA50", sma50); addLv("SMA20", sma20);
  if (intra) { addLv(T("نطاق 15 دقيقة (أعلى)", "OR15 high"), intra.or15.h); addLv(T("أعلى الجلسة", "Session high"), intra.dayHigh); addLv(T("VWAP", "VWAP"), intra.vwap); addLv(T("أدنى الجلسة", "Session low"), intra.dayLow); addLv(T("نطاق 15 دقيقة (أدنى)", "OR15 low"), intra.or15.l); }
  addLv(T("افتتاح الجلسة", "Session open"), intra ? intra.dayOpen : (hasToday ? q.open : NaN));
  addLv(T("إغلاق أمس", "Previous close"), hasToday ? q.prevClose : NaN);
  addLv(T("أدنى 20 جلسة", "20-day low"), lo20);
  addLv(T("أدنى 52 أسبوع", "52-week low"), yrLo);
  lv.sort((a, b) => b.v - a.v);
  D.levels = lv;

  D.ready = true;
  return D;
}

/* =========================================================
   ANALYZER VIEW — search, loading flow, output rendering
   ========================================================= */
function analyzerErrMsg(kind, arg) {
  if (kind === "notfound") return T("الرمز " + arg + " مش موجود في بيانات CNBC (أو مش سهم أمريكي مدعوم). راجع الرمز أو اختار سهم من القايمة.", "Symbol " + arg + " was not found in CNBC data (or is not a supported US stock). Check the ticker or pick one from the list.");
  if (kind === "timeout") return T("مصدر البيانات أخد وقت أطول من المتوقع. جرّب تاني.", "The data source took too long to respond. Try again.");
  if (kind === "nohist") return T("مفيش بيانات تاريخية كفاية لتحليل السهم ده.", "Not enough historical data to analyse this stock.");
  if (kind === "badresp") return T("مقدرتش أقرأ بيانات السهم من المصدر.", "Could not read the stock data from the source.");
  if (kind === "snap") return T("حصلت مشكلة في قراءة اللقطة المحفوظة.", "There was a problem reading the bundled snapshot.");
  if (kind === "network") return T("تعذّر الوصول للبيانات الحية من البيئة الحالية. لو التطبيق مفتوح جوه نافذة معاينة مدمجة (زي OpenCode) فهي بتمنع الاتصال الخارجي — افتح index.html في Chrome أو Edge. أو اختر لقطة محفوظة من تحت (شغّالة بدون إنترنت).", "Could not reach live data from this environment. If the app is running inside an embedded preview pane (e.g. OpenCode), it blocks external requests — open index.html in Chrome or Edge. Or pick a bundled snapshot below (they work offline).");
  return arg || "";
}
function ensureAnalyzerData() {
  const A = ui.analyzer;
  if (A.data && A.data.lang !== ui.lang) {
    try { A.data = buildAnalysis(A.data.raw); } catch (e) { A.data = null; A.status = "error"; A.errKind = ""; A.error = String((e && e.message) || e); }
    A.ai.error = "";
  }
  if (A.status === "error" && A.errKind) A.error = analyzerErrMsg(A.errKind, A.errArg);
}

/* ---------------- Bundled offline snapshots (stock_snapshots.js) ---------------- */
function snapshotList() {
  if (typeof STOCK_SNAPSHOTS !== "undefined" && STOCK_SNAPSHOTS) return STOCK_SNAPSHOTS;
  if (typeof STOCK_SNAPSHOT !== "undefined" && STOCK_SNAPSHOT && STOCK_SNAPSHOT.symbol) { const o = {}; o[STOCK_SNAPSHOT.symbol] = STOCK_SNAPSHOT; return o; }
  return {};
}
function offlineSymbols() {
  const snaps = snapshotList(), seen = {}, out = [];
  STOCK_UNIVERSE.forEach((u) => { if (snaps[u.sym] && !seen[u.sym]) { seen[u.sym] = 1; out.push(u.sym); } });
  Object.keys(snaps).forEach((s) => { if (!seen[s]) { seen[s] = 1; out.push(s); } });
  return out;
}
function snapshotFor(sym) {
  const snaps = snapshotList(); const s = String(sym || "").toUpperCase();
  return (s && snaps[s]) ? snaps[s] : null;
}
function snapshotCapturedAt(snap) {
  return (snap && snap.capturedAt) || (typeof SNAPSHOT_CAPTURED_AT !== "undefined" ? SNAPSHOT_CAPTURED_AT : null);
}
function buildSnapshotData(snap) {
  const D = buildAnalysis({ quote: snap.quote, daily: snap.daily, intraday: snap.intraday, source: "snapshot", capturedAt: snapshotCapturedAt(snap) });
  if (!D.ready) throw new Error(D.error || "snapshot");
  return D;
}

function startLiveFetch(sym, rid) {
  const A = ui.analyzer;
  refreshAnalyzerOut();
  const settle = (p) => p.then((v) => ({ ok: true, v }), (e) => ({ ok: false, e }));
  const qP = settle(fetchJSON(cnbcQuoteUrl(sym), 14000).then(parseCnbcQuotePayload));
  const dP = settle(fetchJSON(cnbcChartUrl(sym, "1M"), 14000).then((j) => ({ bars: parseDailyJson(j), meta: parseDailyMeta(j) })));
  const iP = settle(fetchJSON(cnbcChartUrl(sym, "5D"), 14000).then(parseIntradayJson));
  Promise.all([qP, dP, iP]).then((res) => {
    if (rid !== A.reqId) return;
    const rq = res[0], rd = res[1], ri = res[2];
    try {
      const daily = (rd.ok && rd.v && rd.v.bars) || [];
      const qNotFound = rq.ok && !rq.v;
      if (daily.length < 5) {
        if (qNotFound) { const e0 = new Error("notfound"); e0.code = "notfound"; throw e0; }
        if (!rd.ok) throw (rd.e || new Error("network"));
        if (rq.ok && rq.v) { const e0 = new Error(T("مفيش بيانات تاريخية كفاية لتحليل السهم ده.", "Not enough historical data to analyse this stock.")); e0.code = "nohist"; throw e0; }
        const e0 = new Error("notfound"); e0.code = "notfound"; throw e0;
      }
      const ibars = (ri.ok && ri.v) || [];
      let quote = rq.ok ? parseQuote(rq.v) : null;
      let derived = false;
      if (!quote) { quote = synthQuoteFromBars(sym, daily, ibars, rd.v.meta || {}); derived = !!quote; }
      if (!quote) { const e0 = new Error("notfound"); e0.code = "notfound"; throw e0; }
      const D = buildAnalysis({ quote, daily, intraday: ibars, source: "live", capturedAt: null });
      if (derived) D.notes.push(T("واجهة الاقتباس الحي مش متاحة حاليًا — السعر والمدى والحجم ومدى 52 أسبوع محسوبين من الشموع اليومية واللحظية.", "The live quote endpoint was unavailable — price, range, volume and the 52-week range were derived from the daily and intraday bars."));
      if (!D.ready) throw new Error(D.error || T("البيانات غير كافية لتحليل السهم ده.", "Not enough data to analyse this stock."));
      A.data = D; A.status = "done"; A.error = ""; A.errKind = ""; A.errArg = ""; A.source = "live"; A.fallback = false;
      refreshAnalyzerOut();
    } catch (e) {
      const code = e && e.code;
      const msg = (e && e.message) ? e.message : String(e || "");
      /* Network / missing-source errors: if we have a bundled snapshot for this ticker,
         show it automatically with a clear "not live" banner. */
      if (code !== "notfound" && code !== "nohist") {
        const snap = snapshotFor(sym);
        if (snap) {
          try {
            const D = buildSnapshotData(snap);
            A.data = D; A.status = "done"; A.error = ""; A.errKind = ""; A.errArg = ""; A.source = "snapshot"; A.fallback = true; A.symbol = D.q.symbol; A.queryInput = D.q.symbol;
            const inp = $("#stockInput"); if (inp) inp.value = D.q.symbol;
            refreshAnalyzerOut();
            showToast(T("الجلب الحي مش متاح من هنا — عرضنا لقطة محفوظة لـ " + D.q.symbol + " (مش بيانات حية).", "Live fetch is not available here — showing a bundled " + D.q.symbol + " snapshot (not live data)."));
            return;
          } catch (e2) { /* fall through to the error state */ }
        }
      }
      A.status = "error"; A.data = null; A.fallback = false;
      A.errKind = code === "notfound" ? "notfound" : code === "nohist" ? "nohist" : (/timeout|abort/i.test(msg) ? "timeout" : "network");
      A.errArg = code === "notfound" ? sym : "";
      A.error = analyzerErrMsg(A.errKind, A.errArg);
      refreshAnalyzerOut();
    }
  });
}

function analyzerGo() {
  const inp = $("#stockInput"); const raw = inp ? inp.value : ui.analyzer.queryInput;
  const s = normalizeQuery(raw); const A = ui.analyzer;
  A.queryInput = inp ? inp.value : s;
  if (!s) { showToast(T("اكتب رمز أو اسم سهم الأول.", "Type a ticker or stock name first.")); if (inp) inp.focus(); return; }
  const rid = ++A.reqId;
  A.status = "loading"; A.symbol = s.toUpperCase(); A.source = "live"; A.error = ""; A.errKind = ""; A.errArg = ""; A.data = null; A.fallback = false; A.ai.output = ""; A.ai.error = "";
  refreshAnalyzerOut();
  resolveSymbol(s).then((sym) => {
    if (rid !== A.reqId) return;
    A.queryInput = sym; A.symbol = sym; const i2 = $("#stockInput"); if (i2) i2.value = sym;
    startLiveFetch(sym, rid);
  }).catch((e) => {
    if (rid !== A.reqId) return;
    A.status = "error"; A.errKind = ""; A.errArg = ""; A.error = (e && e.message) ? e.message : String(e); A.data = null; refreshAnalyzerOut();
  });
}

function analyzerQuick(sym) {
  if (!sym) return;
  const A = ui.analyzer; const inp = $("#stockInput");
  ui.analyzer.queryInput = sym; if (inp) inp.value = sym;
  const rid = ++A.reqId;
  A.status = "loading"; A.symbol = sym; A.source = "live"; A.error = ""; A.errKind = ""; A.errArg = ""; A.data = null; A.fallback = false; A.ai.output = ""; A.ai.error = "";
  startLiveFetch(sym, rid);
}

/* Show a bundled snapshot (explicit ticker, or the current ticker if it has one, else SOUN) */
function analyzerSnapshot(sym) {
  const A = ui.analyzer;
  const snaps = snapshotList();
  const want = String(sym || "").toUpperCase();
  const cur = String(A.symbol || "").toUpperCase();
  const s = want ? want : (cur && snaps[cur] ? cur : "SOUN");
  if (!snaps[s]) {
    if (offlineSymbols().length) { showToast(T("مفيش لقطة محفوظة للرمز " + s + " — اختر رمز من اللقطات المتاحة.", "No bundled snapshot for " + s + " — pick one of the available tickers.")); return; }
    showToast(T("اللقطة المحفوظة مش متاحة في النسخة دي.", "The bundled snapshot is not available in this build.")); return;
  }
  A.reqId++;
  try {
    const D = buildSnapshotData(snaps[s]);
    A.data = D; A.status = "done"; A.error = ""; A.errKind = ""; A.errArg = ""; A.source = "snapshot"; A.fallback = false; A.symbol = D.q.symbol; A.queryInput = D.q.symbol;
    A.ai.output = ""; A.ai.error = "";
    const inp = $("#stockInput"); if (inp) inp.value = D.q.symbol;
    refreshAnalyzerOut();
    showToast(T("عرضنا لقطة محفوظة لـ " + D.q.symbol + " — مش بيانات حية.", "Showing a bundled " + D.q.symbol + " snapshot — not live data."));
  } catch (e) {
    A.status = "error"; A.errKind = "snap"; A.errArg = ""; A.error = analyzerErrMsg("snap"); A.data = null; refreshAnalyzerOut();
  }
}
function analyzerDemo() { analyzerSnapshot("SOUN"); }

function refreshAnalyzerOut() { const box = $("#stockOut"); if (box) box.innerHTML = analyzerOutHTML(); }

function offlineChipsHTML() {
  const syms = offlineSymbols();
  if (!syms.length) return "";
  return '<div class="st-offline"><span class="so-label">📦 ' + T("لقطات محفوظة متاحة بدون إنترنت — اضغط على رمز لعرضه:", "Bundled snapshots available offline — tap a ticker to view it:") + '</span><div class="quick-chips offline-chips">' + syms.map((s) => '<button type="button" class="chip stock-chip off" data-action="analyzer-snap" data-sym="' + s + '">' + s + '</button>').join("") + '</div></div>';
}
function fallbackBannerHTML() {
  return '<div class="st-fallback" role="status"><div class="sf-ic" aria-hidden="true">📡</div><div class="sf-txt"><b>' + T("الجلب الحي مش متاح من البيئة الحالية", "Live fetch is not available here") + '</b><p>' + T("اللي قدامك لقطة محفوظة (مش بيانات حية). ده بيحصل لو التطبيق مفتوح جوه نافذة معاينة مدمجة بتمنع الاتصال الخارجي، أو لو الشبكة/مانع الإعلانات حجبوا الطلبات. لبيانات حية افتح index.html في Chrome أو Edge.", "What you see is a bundled snapshot (not live data). This happens when the app runs inside an embedded preview pane that blocks external requests, or when the network/an ad blocker stops them. For live data, open index.html in Chrome or Edge.") + '</p></div><div class="sf-acts"><button class="btn ghost small" type="button" data-action="analyzer-go">' + T("🔁 حاول الجلب الحي تاني", "🔁 Retry live fetch") + '</button></div></div>';
}

function analyzerOutHTML() {
  const A = ui.analyzer;
  if (A.status === "loading") {
    return '<div class="card st-state st-loading"><div class="spinner big" aria-hidden="true"></div><h3>' + T("جاري تحميل بيانات " + esc(A.symbol || "") + "…", "Loading " + esc(A.symbol || "") + " data…") + '</h3><p>' + T("بنجيب الاقتباس والشموع اليومية واللحظية من CNBC. لو الجلب الحي مش متاح من الشبكة الحالية، هتظهر لقطة محفوظة للرمز تلقائيًا (لو متوفرة).", "Fetching the quote, daily and intraday bars from CNBC. If live fetch is not available on this network, a bundled snapshot for the ticker is shown automatically (when available).") + '</p></div>';
  }
  if (A.status === "error") {
    return '<div class="card st-state st-error"><div class="se-ic">⚠️</div><h3>' + T("مقدرناش نكمّل التحليل", "We could not complete the analysis") + '</h3><p>' + esc(A.error || "") + '</p><div class="lesson-nav-btns"><button class="btn primary" type="button" data-action="analyzer-go">' + T("🔁 حاول تاني", "🔁 Try again") + '</button><button class="btn ghost" type="button" data-action="analyzer-demo">' + T("🧪 لقطة SOUN المحفوظة", "🧪 Bundled SOUN snapshot") + '</button></div>' + offlineChipsHTML() + '<p class="muted tiny">' + T("التحليل الحي محتاج طلبات شبكة لـ quote.cnbc.com و ts-api.cnbc.com. اللقطات المحفوظة بتشتغل بدون إنترنت لكنها مش بيانات حية.", "Live analysis needs network requests to quote.cnbc.com and ts-api.cnbc.com. The bundled snapshots work offline but are not live data.") + '</p></div>';
  }
  const D = A.data;
  if (A.status === "done" && D && D.ready) {
    return (A.fallback && D.source === "snapshot" ? fallbackBannerHTML() : "") + quoteHeaderHTML(D) + '<div class="st-main-grid">' + verdictHTML(D) + factorsHTML(D) + '</div>' + warningsHTML(D) + chartCardHTML(D) + '<div class="st-two-grid">' + levelsHTML(D) + checklistHTML(D) + '</div>' + aiPanelHTML(D) + footNoteHTML(D);
  }
  const feats = [
    ["📊", T("اقتباس ومعلومات الشركة", "Quote & company info"), T("السعر، التغير، الحجم، القيمة السوقية، مكرر الربحية، بيتا، مدى 52 أسبوع، وموعد الأرباح القادم.", "Price, change, volume, market cap, P/E, beta, 52-week range and next earnings date.")],
    ["🧮", T("مؤشرات محسوبة قدامك", "Indicators computed transparently"), T("SMA 20/50/200، RSI(14)، ATR%، ROC، الحجم النسبي، VWAP، ونطاق أول 15/30 دقيقة — وكلها مشروحة بأرقامها.", "SMA 20/50/200, RSI(14), ATR%, ROC, relative volume, VWAP and the first 15/30-min range — all with their numbers.")],
    ["🎯", T("نتيجة منهجية 0–100", "Systematic 0–100 score"), T("كل عامل ووزنه ظاهرين، مع قراءة مكتوبة وتنبيهات وقائمة تحقق لملاءمة السكالبينج — مش توصية شراء أو بيع.", "Every factor and weight is shown, with a written read, alerts and a scalping-suitability checklist — not a buy/sell recommendation.")],
    ["📈", T("شارت الجلسة والمستويات", "Session chart & key levels"), T("شموع 5 دقائق لآخر جلسة مع VWAP، وجدول مستويات (دعم/مقاومة، متوسطات، 52 أسبوع، Pivot).", "5-minute bars for the latest session with VWAP, plus a levels table (support/resistance, MAs, 52-week, pivots).")],
    ["🤖", T("تحليل AI اختياري", "Optional AI read"), T("حط مفتاح API بتاعك (أو انسخ البرومبت) عشان موديل AI يكتب قراءة تعليمية منظمة. المفتاح مش بيتحفظ.", "Add your own API key (or copy the prompt) to get a structured educational read from an AI model. The key is never saved.")]
  ];
  return '<div class="card st-state st-empty"><div class="se-ic">📊</div><h3>' + T("ابدأ بتحليل سهم", "Start with a stock") + '</h3><p>' + T("اختار رمز من فوق أو اكتب اسم شركة (مثلاً SoundHound، Apple، تسلا) واضغط «حلّل السهم». ولو مفيش إنترنت، اختار رمز من اللقطات المحفوظة تحت.", "Pick a ticker above or type a company name (e.g. SoundHound, Apple, Tesla) and press “Analyse stock”. If you are offline, pick a ticker from the bundled snapshots below.") + '</p><div class="st-feats">' +
    feats.map((f) => '<div class="st-feat"><span aria-hidden="true">' + f[0] + '</span><div><b>' + f[1] + '</b><small>' + f[2] + '</small></div></div>').join("") + '</div></div>' +
    (offlineSymbols().length ? '<div class="card st-offline-card">' + offlineChipsHTML() + '<p class="muted tiny">' + T("لو الجلب الحي مش متاح والرمز له لقطة محفوظة، التطبيق بيعرضها تلقائيًا ويعلّم عليها «لقطة محفوظة — مش بيانات حية» (بتاريخ 25 ديسمبر 2026).", "If live fetch is unavailable and the ticker has a snapshot, the app shows it automatically and labels it “Bundled snapshot — not live” (captured 25 December 2026).") + '</p></div>' : "");
}

function renderAnalyzer() {
  ensureAnalyzerData();
  const A = ui.analyzer;
  const inputVal = A.queryInput == null ? "" : A.queryInput;
  const chipGroup = (title, syms) => '<div class="quick-row"><span class="qr-label">' + title + '</span><div class="quick-chips">' + syms.map((sym) => '<button type="button" class="chip stock-chip" data-action="analyzer-quick" data-sym="' + sym + '">' + sym + '</button>').join("") + '</div></div>';
  const dl = '<datalist id="stockList">' + STOCK_UNIVERSE.map((u) => '<option value="' + u.sym + '">' + esc(T(u.nameAr, u.nameEn)) + '</option>').join("") + '</datalist>';
  const why = T("قبل ما تحط فلوسك في سهم، محتاج صورة سريعة ومنظمة: الاتجاه، الزخم، السيولة، التقلب، والمستويات المهمة. الأداة دي بتجيب بيانات السهم وتحسب قراءة فنية منظمة في ثواني — عشان تبدأ تحليلك من أرقام مش من إحساس أو من تريند على السوشيال ميديا.",
    "Before you put money into a stock you need a fast, organised picture: trend, momentum, liquidity, volatility and key levels. This tool pulls the stock's data and computes a structured technical read in seconds — so you start from numbers, not a feeling or a social-media trend.");
  const how = T("اكتب رمز السهم (مثلاً SOUN) أو اسم الشركة واختاره من القايمة، أو اضغط على رمز سريع. الأداة بتجيب الاقتباس والشموع اليومية واللحظية من واجهات CNBC العامة، وتحسب المتوسطات وRSI وATR وVWAP والنتيجة المرجحة وقائمة التحقق. جرّب «لقطة تجريبية» لو مفيش إنترنت. وفيه لقطات محفوظة لـ 36 سهمًا من القائمة بتشتغل بدون إنترنت، ولو الجلب الحي فشل لرمز له لقطة بيتم عرضها تلقائيًا مع تنبيه واضح إنها مش بيانات حية. وبعد التحليل تقدر تضيف مفتاح API لموديل AI يكتب قراءة تعليمية إضافية.",
    "Type the ticker (e.g. SOUN) or the company name and pick it from the list, or press a quick ticker. The tool fetches the quote plus daily and intraday bars from CNBC's public endpoints, then computes moving averages, RSI, ATR, VWAP, the weighted score and the checklist. Try the “demo snapshot” offline. Bundled snapshots for 36 tickers on the list work without internet, and if live fetch fails for a ticker that has a snapshot it is shown automatically with a clear “not live” banner. After the analysis you can add an AI model API key for an extra educational read.");
  const based = T("المؤشرات كلاسيكية ومحسوبة في المتصفح: SMA(20/50/200)، RSI(14) بطريقة Wilder، ATR(14)، ROC، الحجم النسبي، VWAP من شموع 5 دقائق، ونطاق أول 15/30 دقيقة. النتيجة وزن علني لكل عامل (اتجاه 20%، مدى طويل 10%، زخم 15%، داخل الجلسة 20%، سيولة 15%، تقلب 10%، حجم نسبي 10%). القواعد مستوحاة من مسار الأكاديمية: الفلتر، السيولة، التقلب، وإدارة المخاطر.",
    "The indicators are classic and computed in the browser: SMA(20/50/200), Wilder RSI(14), ATR(14), ROC, relative volume, VWAP from 5-minute bars, and the first 15/30-minute range. The score has public weights for each factor (trend 20%, long-term 10%, momentum 15%, intraday 20%, liquidity 15%, volatility 10%, relative volume 10%). The rules are inspired by the academy path: filter, liquidity, volatility and risk management.");
  return '<section class="page-head"><div><span class="pill soft">' + T("🔬 محلل الأسهم", "🔬 Stock Analyzer") + '</span><h1>' + T("افهم السهم قبل ما تفكر تدخل", "Understand the stock before you think about entering") + '</h1><p>' + T("اكتب رمز سهم أو اسم شركة، وهتشوف بياناته الحية، قراءة فنية منظمة بنتيجة شفافة من 0 إلى 100، تنبيهات، قائمة فحص للسكالبينج، ومستويات مهمة — مع إمكانية تحليل إضافي بالذكاء الاصطناعي بمفتاحك.", "Enter a ticker or company name to see live data, an organised technical read with a transparent 0–100 score, alerts, a scalping checklist and key levels — plus an optional AI read using your own key.") + '</p></div></section>' +
    toolAboutHTML(why, how, based) +
    '<div class="card st-search">' +
    '<div class="st-search-row"><input id="stockInput" class="st-input" type="text" list="stockList" placeholder="' + T("رمز أو اسم السهم — مثلاً SOUN أو SoundHound", "Ticker or stock name — e.g. SOUN or SoundHound") + '" value="' + esc(inputVal) + '" autocomplete="off" spellcheck="false" maxlength="40" aria-label="' + T("رمز أو اسم السهم", "Ticker or stock name") + '">' + dl +
    '<button class="btn primary" type="button" data-action="analyzer-go">' + T("🔍 حلّل السهم", "🔍 Analyse stock") + '</button>' +
    '<button class="btn ghost" type="button" data-action="analyzer-demo">' + T("🧪 لقطة تجريبية (بدون إنترنت)", "🧪 Demo snapshot (offline)") + '</button></div>' +
    chipGroup(T("أسهم صغيرة متقلبة:", "Volatile small caps:"), QUICK_SMALL) + chipGroup(T("أسهم أكبر:", "Large caps:"), QUICK_LARGE) +
    '<p class="muted tiny">' + T("💡 البيانات الحية بتيجي من واجهات CNBC العامة مباشرة لمتصفحك؛ ممكن تتأخر أو تختلف عن منصتك. لو الجلب الحي مش متاح (معاينة مدمجة بتمنع الشبكة أو مانع إعلانات) هتظهر لقطة محفوظة للرمز تلقائيًا إن كانت متوفرة. التحليل تعليمي ومش توصية.", "💡 Live data comes from CNBC's public endpoints straight to your browser; it may be delayed or differ from your platform. If live fetch is unavailable (an embedded preview that blocks the network, or an ad blocker), a bundled snapshot for the ticker is shown automatically when available. The analysis is educational, not a recommendation.") + '</p></div>' +
    '<div id="stockOut" class="stock-out">' + analyzerOutHTML() + '</div>' +
    toolRelatedHTML(["risk", "cost", "scaleout"]);
}

/* ---------------- Result cards ---------------- */
function quoteHeaderHTML(D) {
  const q = D.q;
  const chg = isFinite(q.change) ? q.change : (isFinite(q.prevClose) ? q.last - q.prevClose : NaN);
  const chgPct = isFinite(q.changePct) ? q.changePct : (isFinite(q.prevClose) && q.prevClose > 0 ? (q.last / q.prevClose - 1) * 100 : NaN);
  const up = isFinite(chgPct) ? chgPct >= 0 : true;
  const chgTxt = (isFinite(chg) ? (chg >= 0 ? "+$" + fmt(chg, 2) : "−$" + fmt(-chg, 2)) : "—") + (isFinite(chgPct) ? " (" + (chgPct >= 0 ? "+" : "−") + fmt(Math.abs(chgPct), 2) + "%)" : "");
  const src = D.source === "snapshot"
    ? '<span class="src-pill snap">🧪 ' + T("لقطة محفوظة — مش بيانات حية", "Bundled snapshot — not live") + (D.capturedAt ? " · " + esc(prettyDate(D.capturedAt)) : "") + '</span>'
    : '<span class="src-pill live">● ' + T("بيانات حية من CNBC", "Live data from CNBC") + (D.qET ? " · " + esc(D.qET.hm) + " ET" : "") + '</span>';
  const eTxt = D.earnings.iso ? bdi(D.earnings.label) + (D.earnings.days != null && D.earnings.days >= 0 ? '<span class="sq-sub"> (' + T("بعد " + bdi(fmt0(D.earnings.days)) + " يوم", "in " + bdi(fmt0(D.earnings.days)) + "d") + ')</span>' : "") : T("غير معروف", "Unknown");
  const stats = [
    [T("افتتاح", "Open"), bdi(px(q.open))],
    [T("مدى اليوم", "Day range"), q.low > 0 && q.high > 0 ? bdi(px(q.low) + " – " + px(q.high)) : "—"],
    [T("الحجم", "Volume"), q.volume > 0 ? bdi(mVol(q.volume)) : "—"],
    [T("متوسط الحجم (20 جلسة)", "Avg volume (20d)"), D.t.avgVol20 != null ? bdi(mVol(D.t.avgVol20)) : "—"],
    [T("القيمة السوقية", "Market cap"), q.mktCap != null ? bdi(moneyShort(q.mktCap)) : "—"],
    [T("مكرر الربحية P/E", "P/E (TTM)"), isFinite(q.pe) ? bdi(fmt(q.pe, 2)) : "—"],
    [T("بيتا", "Beta"), isFinite(q.beta) ? bdi(fmt(q.beta, 2)) : "—"],
    [T("أرباح قادمة", "Next earnings"), eTxt],
    [T("مدى 52 أسبوع", "52-week range"), q.yrLo > 0 && q.yrHi > 0 ? bdi(px(q.yrLo) + " – " + px(q.yrHi)) : "—"],
    [T("إيرادات TTM", "Revenue TTM"), q.revenue != null ? bdi(moneyShort(q.revenue)) : "—"]
  ];
  return '<div class="card st-quote">' +
    '<div class="sq-top"><div class="sq-id"><div class="sq-sym" dir="ltr">' + esc(q.symbol) + '</div><div class="sq-name"><b dir="ltr">' + esc(q.name) + '</b><span>' + esc([q.exchange, marketStatusLabel(q.status)].filter(Boolean).join(" · ")) + '</span></div></div><div>' + src + '</div></div>' +
    '<div class="sq-price-row"><div class="sq-price ' + (up ? "up" : "down") + '">' + bdi("$" + (Math.abs(q.last) >= 1 ? fmt(q.last, 2) : fmt(q.last, 3))) + '</div><div class="sq-chg ' + (up ? "up" : "down") + '">' + bdi(chgTxt) + '</div></div>' +
    '<div class="sq-grid">' + stats.map((st) => '<div class="sq"><small>' + st[0] + '</small><b>' + st[1] + '</b></div>').join("") + '</div></div>';
}

function verdictHTML(D) {
  const v = D.verdict;
  return '<div class="card stock-verdict ' + v.tone + '">' +
    '<div class="sv-top"><div class="score-ring st-ring" style="--p:' + D.score + ';--c:' + toneColor(v.tone) + '"><div><b>' + D.score + '</b><small>/ 100</small></div></div>' +
    '<div class="sv-text"><span class="pill soft">' + T("قراءة منهجية — مش توصية", "Systematic read — not a recommendation") + '</span><h2>' + D.verdict.label + '</h2><p class="sv-summary">' + D.summary + '</p>' +
    (D.extended ? '<p class="sv-ext">⚠️ ' + T("السهم ممتد حاليًا (RSI مرتفع جدًا أو السعر بعيد عن VWAP/SMA20) — النتيجة هنا مش دعوة للدخول.", "The stock is currently extended (RSI very high or price far from VWAP/SMA20) — the score is not an invitation to enter.") + '</p>' : '') +
    '</div></div>' +
    '<div class="sv-foot">' + T("النتيجة من 0 إلى 100 = مجموع (درجة كل عامل × وزنه). أعلى = ظروف أفضل للمشترين داخل الجلسة، مش ضمان لاتجاه.", "The 0–100 score = sum(factor score × its weight). Higher = better conditions for intraday buyers, not a guarantee of direction.") + '</div></div>';
}

function factorsHTML(D) {
  return '<div class="card st-factors"><div class="card-head"><h3>' + T("🧩 كيف اتكوّنت النتيجة؟", "🧩 How the score is built") + '</h3><span class="card-sub">' + T("كل عامل من 100 × وزنه", "Each factor out of 100 × its weight") + '</span></div>' +
    D.factors.map((f) => {
      const cls = f.score >= 60 ? "good" : f.score < 40 ? "low" : "mid";
      return '<div class="fac-row"><div class="fac-head"><b>' + f.name + '</b><span class="fac-w">' + bdi(fmt(f.weight, 0) + "%") + '</span><span class="fac-s ' + cls + '">' + bdi(fmt(f.score, 0) + "/100") + '</span></div><div class="fac-bar"><i class="' + cls + '" style="width:' + clamp(f.score, 0, 100).toFixed(0) + '%"></i></div><p>' + f.note + '</p></div>';
    }).join("") + '</div>';
}

function warningsHTML(D) {
  const w = D.warnings || [], notes = D.notes || [];
  let h = '<div class="card st-warn-card"><div class="card-head"><h3>' + T("⚠️ تنبيهات ومخاطر لازم تشوفها", "⚠️ Warnings and risks to check") + '</h3><span class="card-sub">' + (w.length ? bdi(String(w.length)) + " " + T("تنبيه", "alerts") : T("مفيش تنبيهات حرجة", "No critical alerts")) + '</span></div>';
  h += w.length
    ? '<div class="warn-box st-warn-list">' + w.map((x) => '<div class="warn-line ' + x.tone + '">' + (x.tone === "danger" ? "⛔ " : "⚠️ ") + x.text + '</div>').join("") + '</div>'
    : '<div class="ok-box">' + T("✅ القواعد الحالية مش لاقية مخاطر حرجة في البيانات المتاحة. ده مش ضمان — السيولة والسبريد والأخبار ممكن يتغيروا في أي لحظة.", "✅ The current rules found no critical risks in the available data. That is not a guarantee — liquidity, spreads and news can change at any time.") + '</div>';
  if (notes.length) h += '<div class="st-notes">' + notes.map((n) => '<div class="st-note">ℹ️ ' + n + '</div>').join("") + '</div>';
  return h + '</div>';
}

/* ---------------- Intraday SVG chart ---------------- */
function chartCardHTML(D) {
  const intra = D.intra;
  if (!intra || intra.bars.length < 2) return '<div class="card st-chart-card"><div class="card-head"><h3>' + T("📈 شارت آخر جلسة", "📈 Latest session chart") + '</h3></div><p class="muted small" style="margin:0">' + T("بيانات الجلسة اللحظية (5 دقائق) غير متاحة حاليًا، فمفيش شارت للرسم.", "Intraday (5-minute) session bars are not available right now, so there is no chart to draw.") + '</p></div>';
  const svg = stockChartSVG(D);
  return '<div class="card st-chart-card"><div class="card-head"><h3>' + T("📈 آخر جلسة — شموع 5 دقائق مع VWAP", "📈 Latest session — 5-min bars with VWAP") + '</h3><span class="card-sub">' + esc(intra.sessionLabel) + '</span></div>' +
    '<div class="st-chart-scroll" dir="ltr">' + svg + '</div>' +
    '<div class="st-legend"><span><i style="background:#5aa9ff"></i>' + T("السعر", "Price") + '</span><span><i class="dash" style="background:#f5c451"></i>' + bdi("VWAP " + px(intra.vwap)) + '</span>' +
    (intra.prevClose != null ? '<span><i class="dash" style="background:#8d9bb5"></i>' + T("إغلاق الجلسة السابقة", "Previous close") + ' ' + bdi(px(intra.prevClose)) + '</span>' : "") +
    '<span><i class="band"></i>' + T("نطاق أول 15 دقيقة", "First 15-min range") + ' ' + bdi(px(intra.or15.l) + " – " + px(intra.or15.h)) + '</span>' +
    '<span><i style="background:rgba(34,227,165,0.55)"></i>' + T("حجم", "Volume") + '</span></div>' +
    '<p class="muted tiny st-chart-note">' + T("الشموع بوقت نيويورك (ET). VWAP محسوب تراكميًا من شموع 5 دقائق للجلسة، وأول 15 دقيقة = أول 3 شموع. جلسة قصيرة (نصف يوم) بتظهر بعدد شموع أقل.", "Bars are in New York time (ET). VWAP is cumulative from the session's 5-minute bars; first 15 minutes = first 3 bars. A short (half-day) session shows fewer bars.") + '</p></div>';
}

function stockChartSVG(D) {
  const intra = D.intra;
  if (!intra) return "";
  const sb = intra.bars, n = sb.length;
  if (n < 2) return "";
  const W = 760, H = 300, padT = 16, padX = 10, axisW = 50, priceH = 172, volTop = 222, volH = 36;
  const x0 = padX, x1 = W - axisW;
  const xAt = (i) => x0 + ((x1 - x0) * i) / (n - 1);
  const f1 = (v) => v.toFixed(1);
  let mn = Infinity, mx = -Infinity;
  for (const b of sb) { if (b.l < mn) mn = b.l; if (b.h > mx) mx = b.h; }
  if (intra.prevClose != null) { mn = Math.min(mn, intra.prevClose); mx = Math.max(mx, intra.prevClose); }
  if (!(mx > mn)) { mx += 0.02; mn -= 0.02; }
  const padP = (mx - mn) * 0.07; mn -= padP; mx += padP;
  const yAt = (p) => padT + priceH * (1 - (p - mn) / (mx - mn));
  const baseY = f1(padT + priceH);

  let out = '<svg class="st-chart" viewBox="0 0 ' + W + " " + H + '" direction="ltr" role="img" aria-label="' + esc(T("شارت الجلسة الأخيرة مع VWAP", "Latest session chart with VWAP")) + '">';
  out += '<defs><linearGradient id="stAreaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(90,169,255,0.30)"/><stop offset="1" stop-color="rgba(90,169,255,0.02)"/></linearGradient></defs>';

  /* horizontal grid + price axis labels (skip a label that would sit under the last-price tag) */
  const tagY = clamp(yAt(sb[n - 1].c) - 9.5, 1, H - 21);
  for (let k = 0; k <= 3; k++) {
    const p = mn + (mx - mn) * (k / 3), yy = yAt(p);
    out += '<line x1="' + x0 + '" y1="' + f1(yy) + '" x2="' + x1 + '" y2="' + f1(yy) + '" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>';
    if (Math.abs((yy + 3.5) - (tagY + 12)) < 12) continue;
    out += '<text x="' + (W - 6) + '" y="' + f1(yy + 3.5) + '" text-anchor="end" font-size="10" fill="#7f8fa9">' + esc((Math.abs(p) >= 1 ? fmt(p, 2) : fmt(p, 3))) + '</text>';
  }

  /* first 15-min opening range band */
  const orX = xAt(Math.min(2, n - 1));
  out += '<rect x="' + x0 + '" y="' + f1(yAt(intra.or15.h)) + '" width="' + f1(Math.max(2, orX - x0)) + '" height="' + f1(Math.max(1, yAt(intra.or15.l) - yAt(intra.or15.h))) + '" fill="rgba(90,169,255,0.10)" stroke="rgba(90,169,255,0.30)" stroke-width="1"/>';

  /* area + price line */
  const line = sb.map((b, i) => f1(xAt(i)) + "," + f1(yAt(b.c))).join(" ");
  const area = f1(xAt(0)) + "," + baseY + " " + line + " " + f1(xAt(n - 1)) + "," + baseY;
  out += '<polygon points="' + area + '" fill="url(#stAreaGrad)"/>';
  out += '<polyline points="' + line + '" fill="none" stroke="#5aa9ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';

  /* VWAP line */
  const vwap = intra.vwapSeries.map((v, i) => f1(xAt(i)) + "," + f1(yAt(v))).join(" ");
  out += '<polyline points="' + vwap + '" fill="none" stroke="#f5c451" stroke-width="1.6" stroke-dasharray="5 4" stroke-linejoin="round"/>';

  /* previous close */
  if (intra.prevClose != null) {
    const yy = yAt(intra.prevClose);
    out += '<line x1="' + x0 + '" y1="' + f1(yy) + '" x2="' + x1 + '" y2="' + f1(yy) + '" stroke="#8d9bb5" stroke-width="1" stroke-dasharray="3 4"/>';
  }

  /* volume bars */
  let vmax = 1; for (const b of sb) if (b.v > vmax) vmax = b.v;
  const bw = Math.max(1.4, ((x1 - x0) / n) * 0.62);
  out += '<line x1="' + x0 + '" y1="' + (volTop - 6) + '" x2="' + x1 + '" y2="' + (volTop - 6) + '" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>';
  sb.forEach((b, i) => {
    const hgt = Math.max(1, (volH * b.v) / vmax), yy = volTop + volH - hgt;
    out += '<rect x="' + f1(xAt(i) - bw / 2) + '" y="' + f1(yy) + '" width="' + f1(bw) + '" height="' + f1(hgt) + '" rx="1" fill="' + (b.c >= b.o ? "rgba(34,227,165,0.45)" : "rgba(255,92,122,0.45)") + '"/>';
  });

  /* x-axis time labels */
  const idxs = [0, Math.floor((n - 1) / 3), Math.floor((2 * (n - 1)) / 3), n - 1];
  idxs.forEach((i, k) => {
    const anchor = k === 0 ? "start" : k === idxs.length - 1 ? "end" : "middle";
    out += '<text x="' + f1(xAt(i)) + '" y="276" text-anchor="' + anchor + '" font-size="10.5" fill="#7f8fa9">' + esc(sb[i].hm) + '</text>';
  });

  /* last price guide + marker + tag on the price axis */
  const lb = sb[n - 1], lx = xAt(n - 1), ly = yAt(lb.c);
  const lastUp = intra.prevClose != null ? lb.c >= intra.prevClose : lb.c >= lb.o;
  const lc = lastUp ? "#22e3a5" : "#ff5c7a";
  out += '<line x1="' + x0 + '" y1="' + f1(ly) + '" x2="' + f1(lx) + '" y2="' + f1(ly) + '" stroke="rgba(255,255,255,0.16)" stroke-width="1" stroke-dasharray="2 3"/>';
  out += '<circle cx="' + f1(lx) + '" cy="' + f1(ly) + '" r="3.6" fill="' + lc + '"/>';
  out += '<rect x="' + (W - 49) + '" y="' + f1(tagY) + '" width="46" height="19" rx="5" fill="' + lc + '"/>';
  out += '<text x="' + (W - 26) + '" y="' + f1(tagY + 13.2) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#06131f">' + esc(px(lb.c)) + '</text>';
  out += '</svg>';
  return out;
}

/* ---------------- Key levels ---------------- */
function levelsHTML(D) {
  if (!D.levels.length) return '<div class="card st-levels"><div class="card-head"><h3>' + T("📍 مستويات مهمة", "📍 Key levels") + '</h3></div><p class="muted small" style="margin:0">' + T("مفيش مستويات كفاية في البيانات المتاحة.", "Not enough levels in the available data.") + '</p></div>';
  const last = D.q.last;
  return '<div class="card st-levels"><div class="card-head"><h3>' + T("📍 مستويات مهمة", "📍 Key levels") + '</h3><span class="card-sub">' + T("الأعلى سعرًا في الأعلى · المسافة من السعر الحالي", "Highest first · distance from last price") + '</span></div><div class="kl-grid">' +
    D.levels.map((l) => {
      const diff = (l.v / last - 1) * 100;
      const cls = l.v > last * 1.0005 ? "above" : l.v < last * 0.9995 ? "below" : "near";
      return '<div class="kl-item ' + cls + '"><small>' + l.label + '</small><b>' + bdi(px(l.v)) + '</b><span>' + bdi((diff >= 0 ? "+" : "−") + fmt(Math.abs(diff), 2) + "%") + '</span></div>';
    }).join("") + '</div><p class="muted tiny st-kl-note">' + T("🔶 فوق السعر = مقاومة محتملة · 🟢 تحت السعر = دعم محتمل. المستويات مناطق مراقبة مش أوامر تنفيذ.", "🔶 Above price = potential resistance · 🟢 below price = potential support. Levels are watch zones, not execution orders.") + '</p></div>';
}

/* ---------------- Scalping suitability checklist ---------------- */
function checklistHTML(D) {
  const c = D.check;
  const icon = { ok: "✔", warn: "!", bad: "✖", info: "i" };
  return '<div class="card st-check"><div class="card-head"><h3>' + T("✅ فحص ملاءمة السكالبينج", "✅ Scalping suitability checklist") + '</h3><span class="card-sub">' + bdi(c.okN + " ✔ · " + c.warnN + " ! · " + c.badN + " ✖") + '</span></div>' +
    '<div class="cl-grid">' + D.checklist.map((it) => '<div class="cl-item ' + it.status + '"><span class="cl-ic" aria-hidden="true">' + icon[it.status] + '</span><div><b>' + it.label + '</b><small>' + it.text + '</small></div></div>').join("") + '</div>' +
    '<div class="cl-verdict ' + c.tone + '">' + c.summary + '</div></div>';
}

/* ---------------- Source & disclaimer footnote ---------------- */
function footNoteHTML(D) {
  const srcTxt = D.source === "snapshot"
    ? T("دي لقطة محفوظة من بيانات CNBC العامة بتاريخ " + esc(prettyDate(D.capturedAt || "2026-12-24")) + " — للعرض والتعلم بدون إنترنت، مش بيانات حية.", "This is a bundled snapshot of CNBC public data captured on " + esc(prettyDate(D.capturedAt || "2026-12-24")) + " — for offline learning and demos, not live data.")
    : T("المصدر: واجهات CNBC العامة (quote.cnbc.com و ts-api.cnbc.com) — البيانات قد تكون متأخرة أو غير كاملة. الشموع اليومية بتغطي سنة تقريبًا، واللحظية 5 دقائق لآخر 4 جلسات.", "Source: CNBC public endpoints (quote.cnbc.com and ts-api.cnbc.com) — data may be delayed or incomplete. Daily bars cover about one year; intraday bars are 5-minute bars for the last 4 sessions.");
  return '<div class="st-foot"><p>📚 ' + srcTxt + '</p><p>' + T("المؤشرات (SMA، RSI، ATR، VWAP...) حسابات تقريبية في المتصفح لأغراض التعليم. القراءة المنهجية والتنبيهات وقائمة الفحص قواعد ثابتة — مش نصيحة مالية ولا توصية شراء أو بيع. راجع السيولة والسبريد والأخبار قبل أي قرار، والتداول فيه مخاطر عالية.", "Indicators (SMA, RSI, ATR, VWAP...) are approximate browser-side calculations for education. The systematic read, alerts and checklist are fixed rules — not financial advice or a buy/sell recommendation. Check liquidity, spreads and news before any decision; trading carries high risk.") + '</p></div>';
}

/* =========================================================
   OPTIONAL AI ANALYSIS (bring your own key — memory only)
   ========================================================= */
function syncAIFromDom() {
  const ai = ui.analyzer.ai;
  const p = $("#aiProvider"); if (p && AI_PROVIDERS[p.value]) ai.provider = p.value;
  const m = $("#aiModel"); if (m) ai.model = m.value.trim();
  const k = $("#aiKey"); if (k) ai.key = k.value;
  const b = $("#aiBase"); if (b) ai.base = b.value.trim();
}
function refreshAIPanel() { const box = $("#aiPanel"); if (box) box.innerHTML = aiPanelBodyHTML(); }

function aiPanelHTML() { return '<div class="card ai-panel" id="aiPanel">' + aiPanelBodyHTML() + '</div>'; }

function aiPanelBodyHTML() {
  const ai = ui.analyzer.ai; const prov = AI_PROVIDERS[ai.provider] || AI_PROVIDERS.openrouter;
  const modelVal = ai.model || prov.defaultModel || "";
  const opts = Object.keys(AI_PROVIDERS).map((k) => '<option value="' + k + '"' + (k === ai.provider ? " selected" : "") + '>' + esc(AI_PROVIDERS[k].label) + '</option>').join("");
  const dl = '<datalist id="aiModelList">' + (prov.models || []).map((m) => '<option value="' + esc(m) + '"></option>').join("") + '</datalist>';
  const out = ai.busy
    ? '<div class="ai-wait"><span class="spinner" aria-hidden="true"></span><span>' + T("جاري إرسال البيانات للموديل وانتظار الرد… (ممكن ياخد من 10 لـ 40 ثانية)", "Sending the data to the model and waiting for the reply… (can take 10–40 seconds)") + '</span></div>'
    : ai.error ? '<div class="warn-box"><div class="warn-line danger">⛔ ' + esc(ai.error) + '</div></div>'
    : ai.output ? '<div class="ai-out"><div class="ai-out-head"><b>' + T("🤖 قراءة الذكاء الاصطناعي", "🤖 AI read") + '</b><span class="card-sub">' + esc(ai.meta || modelVal) + ' · ' + T("تعليمي — مش توصية", "educational — not advice") + '</span></div><div class="ai-out-body" dir="auto">' + aiFormat(ai.output) + '</div></div>'
    : '<div class="ai-idle">' + T("لسه مفيش تحليل AI. لو عندك مفتاح API حطّه فوق واضغط «حلّل بالذكاء الاصطناعي»، أو انسخ البرومبت واستخدمه في أي شات AI من اختيارك.", "No AI analysis yet. If you have an API key, enter it above and press “Analyse with AI”, or copy the prompt and use it in any AI chat you like.") + '</div>';
  return '<div class="card-head"><h3>' + T("🤖 تحليل بالذكاء الاصطناعي (اختياري)", "🤖 AI analysis (optional)") + '</h3><span class="card-sub">' + T("بمفتاحك — من المتصفح مباشرة للمزوّد", "with your key — browser straight to the provider") + '</span></div>' +
    '<div class="ai-form">' +
    '<label class="field"><span>' + T("المزوّد", "Provider") + '</span><select id="aiProvider">' + opts + '</select></label>' +
    '<label class="field"><span>' + T("الموديل", "Model") + '</span><input id="aiModel" type="text" dir="ltr" list="aiModelList" value="' + esc(modelVal) + '" placeholder="' + esc(prov.defaultModel || "model-id") + '" autocomplete="off" spellcheck="false">' + dl + '</label>' +
    (ai.provider === "custom" ? '<label class="field ai-wide"><span>' + T("رابط الـ API (متوافق مع OpenAI)", "API base URL (OpenAI-compatible)") + '</span><input id="aiBase" type="url" dir="ltr" value="' + esc(ai.base || "") + '" placeholder="https://example.com/v1" autocomplete="off" spellcheck="false"></label>' : "") +
    '<label class="field ai-wide"><span>' + T("مفتاح الـ API", "API key") + '</span><input id="aiKey" type="password" dir="ltr" value="' + esc(ai.key || "") + '" placeholder="sk-..." autocomplete="off" spellcheck="false"></label>' +
    '</div>' +
    '<div class="ai-actions"><button class="btn primary" type="button" data-action="ai-run"' + (ai.busy ? " disabled" : "") + '>' + (ai.busy ? T("⏳ جاري التحليل…", "⏳ Analysing…") : T("🤖 حلّل بالذكاء الاصطناعي", "🤖 Analyse with AI")) + '</button>' +
    '<button class="btn ghost" type="button" data-action="ai-copy">' + T("📋 انسخ البرومبت", "📋 Copy prompt") + '</button>' +
    (ai.output ? '<button class="btn ghost" type="button" data-action="ai-clear">' + T("🗑️ امسح الرد", "🗑️ Clear reply") + '</button>' : "") + '</div>' +
    '<p class="ai-warn">🔐 ' + T("المفتاح بيفضل في ذاكرة الصفحة دي بس (مش بيتسجل في المتصفح) وبيتبعت مباشرة للمزوّد اللي اخترته. متستخدمش مفتاح حساس، والاستخدام على مسؤوليتك.", "The key lives in this page's memory only (not saved to browser storage) and is sent directly to the provider you choose. Do not use a sensitive key; use at your own risk.") + '</p>' +
    out;
}

function buildAIPrompt(D) {
  const q = D.q, t = D.t, iv = D.intra;
  const price = (v) => (v == null || !isFinite(v)) ? "n/a" : (Math.abs(v) >= 1 ? "$" + fmt(v, 2) : "$" + fmt(v, 3));
  const stamp = new Date(D.fetchedAt).toISOString().slice(0, 16).replace("T", " ");
  const L = [];
  const lines = D.levels.map((l) => l.label + " " + price(l.v)).join(" | ");
  if (isEn()) {
    const srcTxt = D.source === "snapshot" ? "bundled snapshot captured " + (D.capturedAt || "n/a") + " (NOT live)" : "live CNBC data fetched " + stamp + " UTC";
    L.push("You are an educational markets analyst. Produce a structured, educational read of the systematic data below — NOT financial advice.");
    L.push("");
    L.push("Stock: " + q.symbol + " — " + q.name + " (" + (q.exchange || "US") + "). Data: " + srcTxt + ".");
    L.push("- Price: " + price(q.last) + " | Change: " + (isFinite(q.changePct) ? fmt(q.changePct, 2) + "%" : "n/a") + " | Open: " + price(q.open) + " | Day high: " + price(q.high) + " | Day low: " + price(q.low) + " | Prev close: " + price(q.prevClose));
    L.push("- Volume: " + (q.volume > 0 ? fmt0(q.volume) : "n/a") + " | Avg volume (20 sessions): " + (t.avgVol20 != null ? fmt0(t.avgVol20) : "n/a") + " | Relative volume: " + (t.rvol != null ? fmt(t.rvol, 2) + "x" : "n/a") + (D.partialVol ? " (today's volume is PARTIAL)" : "") + " | Avg daily $ volume: " + moneyShort(t.adv));
    L.push("- Market cap: " + (q.mktCap != null ? moneyShort(q.mktCap) : "n/a") + " | P/E: " + (isFinite(q.pe) ? fmt(q.pe, 2) : "n/a") + " | Beta: " + (isFinite(q.beta) ? fmt(q.beta, 2) : "n/a") + " | 52w range: " + price(q.yrLo) + " – " + price(q.yrHi) + " | Next earnings: " + (D.earnings.iso ? D.earnings.iso + (D.earnings.est ? " (est.)" : "") + (D.earnings.days != null && D.earnings.days >= 0 ? " (in " + D.earnings.days + " days)" : "") : "unknown"));
    L.push("- SMA20: " + price(t.sma20) + " | SMA50: " + price(t.sma50) + " | SMA200: " + price(t.sma200) + " | RSI14: " + (t.rsi != null ? fmt(t.rsi, 1) : "n/a") + " | ATR14: " + price(t.atr) + " (" + (t.atrPct != null ? fmt(t.atrPct, 2) + "% of price" : "n/a") + ") | ROC5: " + (t.roc5 != null ? fmt(t.roc5, 2) + "%" : "n/a") + " | ROC20: " + (t.roc20 != null ? fmt(t.roc20, 2) + "%" : "n/a") + " | Realized vol (20d annualized): " + (t.rv20 != null ? fmt(t.rv20, 1) + "%" : "n/a"));
    if (iv) L.push("- Latest session (" + iv.date + ", 5-min bars, ET): VWAP " + price(iv.vwap) + " (price " + (iv.vsVwap >= 0 ? "+" : "") + fmt(iv.vsVwap, 2) + "% vs VWAP) | Open " + price(iv.dayOpen) + " | High " + price(iv.dayHigh) + " | Low " + price(iv.dayLow) + " | Position in day range " + fmt(iv.pos * 100, 0) + "% | OR15 " + price(iv.or15.l) + "–" + price(iv.or15.h) + (iv.or30 ? " | OR30 " + price(iv.or30.l) + "–" + price(iv.or30.h) : "") + " | Session change " + (iv.sessionChange != null ? fmt(iv.sessionChange, 2) + "%" : "n/a"));
    else L.push("- Intraday session data: not available.");
    L.push("- Pivot levels: " + (lines || "n/a"));
    L.push("- Systematic score: " + D.score + "/100 — " + D.verdict.en + "." + (D.extended ? " Flagged as EXTENDED (overheated)." : ""));
    L.push("- Factor scores (weight): " + D.factors.map((f) => f.en + " " + f.score + "/100 (" + f.weight + "%)").join("; "));
    L.push("- Rule flags: " + (D.warnings.length ? D.warnings.map((w) => w.text).join(" | ") : "none"));
    L.push("");
    L.push("Write your answer in English, concise, using headings and bullets:");
    L.push("1) Trend & momentum read (price vs SMA20/50/200, VWAP, RSI, ROC)");
    L.push("2) Liquidity & volatility: is this stock suitable for small-cap scalping, and why?");
    L.push("3) Key levels: support/resistance and the invalidation point for a long idea");
    L.push("4) Risks & catalysts (earnings, dilution/offering risk for small caps, gaps)");
    L.push("5) What would change this read? (specific price/volume conditions)");
    L.push("6) A short checklist of things to verify before any decision");
    L.push("Rules: educational only — not financial advice and not a buy/sell call. Do not invent data or news that is not given above; say when something is missing. Tie each conclusion to a number above. Mention that volatile small caps carry high risk.");
  } else {
    const srcTxt = D.source === "snapshot" ? "لقطة محفوظة بتاريخ " + (D.capturedAt || "غير معروف") + " (مش بيانات حية)" : "بيانات CNBC حية بتاريخ " + stamp + " UTC";
    L.push("أنت محلل أسواق تعليمي. قدّم قراءة منظمة وتعليمية للبيانات المنهجية اللي تحت — مش نصيحة مالية.");
    L.push("");
    L.push("السهم: " + q.symbol + " — " + q.name + " (" + (q.exchange || "US") + "). البيانات: " + srcTxt + ".");
    L.push("- السعر: " + price(q.last) + " | التغير: " + (isFinite(q.changePct) ? fmt(q.changePct, 2) + "%" : "غير متاح") + " | افتتاح: " + price(q.open) + " | أعلى اليوم: " + price(q.high) + " | أدنى اليوم: " + price(q.low) + " | إغلاق أمس: " + price(q.prevClose));
    L.push("- الحجم: " + (q.volume > 0 ? fmt0(q.volume) : "غير متاح") + " | متوسط الحجم (20 جلسة): " + (t.avgVol20 != null ? fmt0(t.avgVol20) : "غير متاح") + " | الحجم النسبي: " + (t.rvol != null ? fmt(t.rvol, 2) + "x" : "غير متاح") + (D.partialVol ? " (حجم اليوم جزئي)" : "") + " | متوسط قيمة التداول: " + moneyShort(t.adv));
    L.push("- القيمة السوقية: " + (q.mktCap != null ? moneyShort(q.mktCap) : "غير متاح") + " | مكرر الربحية: " + (isFinite(q.pe) ? fmt(q.pe, 2) : "غير متاح") + " | بيتا: " + (isFinite(q.beta) ? fmt(q.beta, 2) : "غير متاح") + " | مدى 52 أسبوع: " + price(q.yrLo) + " – " + price(q.yrHi) + " | الأرباح القادمة: " + (D.earnings.iso ? D.earnings.iso + (D.earnings.est ? " (تقديري)" : "") + (D.earnings.days != null && D.earnings.days >= 0 ? " (بعد " + D.earnings.days + " يوم)" : "") : "غير معروف"));
    L.push("- SMA20: " + price(t.sma20) + " | SMA50: " + price(t.sma50) + " | SMA200: " + price(t.sma200) + " | RSI14: " + (t.rsi != null ? fmt(t.rsi, 1) : "غير متاح") + " | ATR14: " + price(t.atr) + " (" + (t.atrPct != null ? fmt(t.atrPct, 2) + "% من السعر" : "غير متاح") + ") | ROC5: " + (t.roc5 != null ? fmt(t.roc5, 2) + "%" : "غير متاح") + " | ROC20: " + (t.roc20 != null ? fmt(t.roc20, 2) + "%" : "غير متاح") + " | تقلب محقق (20 يوم سنوي): " + (t.rv20 != null ? fmt(t.rv20, 1) + "%" : "غير متاح"));
    if (iv) L.push("- آخر جلسة (" + iv.date + "، شموع 5 دقائق، ET): VWAP " + price(iv.vwap) + " (السعر " + (iv.vsVwap >= 0 ? "+" : "") + fmt(iv.vsVwap, 2) + "% من VWAP) | افتتاح " + price(iv.dayOpen) + " | أعلى " + price(iv.dayHigh) + " | أدنى " + price(iv.dayLow) + " | الموقع في مدى اليوم " + fmt(iv.pos * 100, 0) + "% | OR15 " + price(iv.or15.l) + "–" + price(iv.or15.h) + (iv.or30 ? " | OR30 " + price(iv.or30.l) + "–" + price(iv.or30.h) : "") + " | تغير الجلسة " + (iv.sessionChange != null ? fmt(iv.sessionChange, 2) + "%" : "غير متاح"));
    else L.push("- بيانات الجلسة اللحظية: غير متاحة.");
    L.push("- المستويات: " + (lines || "غير متاح"));
    L.push("- النتيجة المنهجية: " + D.score + "/100 — " + D.verdict.ar + "." + (D.extended ? " العامل ممتد (Overextended)." : ""));
    L.push("- درجات العوامل (الوزن): " + D.factors.map((f) => f.ar + " " + f.score + "/100 (" + f.weight + "%)").join("؛ "));
    L.push("- التنبيهات: " + (D.warnings.length ? D.warnings.map((w) => w.text).join(" | ") : "مفيش"));
    L.push("");
    L.push("اكتب إجابتك بالعربية، مختصرة ومنظمة بعناوين ونقط:");
    L.push("1) قراءة الاتجاه والزخم (السعر مقابل SMA20/50/200 وVWAP وRSI وROC)");
    L.push("2) السيولة والتقلب: هل السهم مناسب لاسكالبينج الأسهم الصغيرة؟ وليه؟");
    L.push("3) المستويات المهمة: دعم ومقاومة، وأين تبطل الفكرة (Invalidation) لو الفكرة شراء");
    L.push("4) المخاطر والكتاليزرز (أرباح، احتمال تخفيف/إصدارات للأسهم الصغيرة، الفجوات)");
    L.push("5) إيه اللي يغيّر القراءة دي؟ (شروط محددة بالسعر والحجم)");
    L.push("6) قائمة قصيرة بحاجات تتحقق منها قبل أي قرار");
    L.push("قواعد: تعليمي فقط وليس نصيحة مالية ولا أمر شراء/بيع. ما تخترعش بيانات أو أخبار مش موجودة فوق؛ لو حاجة ناقصة قول كده. اربط كل استنتاج برقم من الأرقام فوق. واذكر إن الأسهم الصغيرة المتقلبة عالية المخاطر.");
  }
  return L.join("\n");
}

function aiFormat(text) {
  const lines = String(text).replace(/\r\n?/g, "\n").split("\n");
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>");
  let html = "", inList = false;
  const closeList = () => { if (inList) { html += "</ul>"; inList = false; } };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { closeList(); continue; }
    if (/^[-*•]\s+/.test(line)) { if (!inList) { html += "<ul>"; inList = true; } html += "<li>" + inline(line.replace(/^[-*•]\s+/, "")) + "</li>"; continue; }
    closeList();
    const h = line.match(/^#{1,6}\s+(.*)$/);
    if (h) { html += "<h4>" + inline(h[1].replace(/^#+\s*/, "")) + "</h4>"; continue; }
    if (/^([-*_])\1{2,}$/.test(line)) continue;
    const num = line.match(/^(\d+[\.\)])\s+(.*)$/);
    if (num) { html += '<p class="ai-num"><b>' + esc(num[1]) + "</b> " + inline(num[2]) + "</p>"; continue; }
    html += "<p>" + inline(line) + "</p>";
  }
  closeList();
  return html;
}

function aiErrMsg(status, j, raw, model) {
  let detail = "";
  if (j && j.error) detail = typeof j.error === "string" ? j.error : (j.error.message || "");
  if (!detail && raw) detail = String(raw).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 200);
  let base;
  if (status === 401 || status === 403) base = T("المفتاح مرفوض (" + status + ") — راجع المفتاح واختيار المزوّد.", "Key rejected (" + status + ") — check the key and the provider.");
  else if (status === 402) base = T("رصيد/حصة المزوّد خلصت (402).", "The provider reports no credits/quota (402).");
  else if (status === 404) base = T("الموديل أو الرابط مش موجود (404) — راجع اسم الموديل: " + model, "Model or endpoint not found (404) — check the model name: " + model);
  else if (status === 429) base = T("تجاوزت حد الطلبات أو الحصة المجانية (429) — استنى شوية أو جرّب موديل تاني.", "Rate limit or free quota exceeded (429) — wait a bit or try another model.");
  else if (status === 400 || status === 422) base = T("المزوّد رفض الطلب (" + status + ") — غالبًا اسم الموديل أو إعداداته.", "The provider rejected the request (" + status + ") — usually the model name or its settings.");
  else if (status >= 500) base = T("المزوّد عنده مشكلة مؤقتة (" + status + ") — جرّب تاني بعد شوية.", "The provider has a temporary problem (" + status + ") — try again shortly.");
  else base = T("فشل الطلب (" + status + ").", "Request failed (" + status + ").");
  return detail ? base + " · " + detail : base;
}

async function runAI() {
  const A = ui.analyzer, D = A.data, ai = A.ai;
  if (!D || !D.ready || ai.busy) return;
  syncAIFromDom();
  const prov = AI_PROVIDERS[ai.provider] || AI_PROVIDERS.openrouter;
  const key = String(ai.key || "").trim();
  const model = String(ai.model || prov.defaultModel || "").trim();
  let url = prov.url;
  if (ai.provider === "custom") {
    const base = String(ai.base || "").trim();
    if (!/^https:\/\/[^\s]+$/i.test(base)) { ai.error = T("اكتب رابط API صحيح بيبدأ بـ https:// ... (مثلاً https://example.com/v1)", "Enter a valid API URL starting with https:// ... (e.g. https://example.com/v1)"); ai.output = ""; refreshAIPanel(); return; }
    url = /\/chat\/completions\/?$/i.test(base) ? base : base.replace(/\/+$/, "") + "/chat/completions";
  }
  if (!key) { ai.error = T("اكتب مفتاح API الأول. المفتاح مش بيتحفظ ومش بيتبعت لأي حد غير المزوّد اللي اخترته.", "Enter your API key first. The key is not saved and is only sent to the provider you chose."); ai.output = ""; refreshAIPanel(); return; }
  if (!model) { ai.error = T("اكتب اسم الموديل (Model).", "Enter a model name."); ai.output = ""; refreshAIPanel(); return; }
  ai.busy = true; ai.error = ""; ai.output = "";
  refreshAIPanel();
  const sys = T("أنت محلل أسواق تعليمي داخل تطبيق «سكالب أكاديمي». بتشرح قراءة منهجية للبيانات المعطاة بأسلوب واضح ومنظم. ممنوع تقدم توصية شراء أو بيع أو تضمن أرباح. ردك تعليمي فقط، ولو البيانات ناقصة قول كده.",
    "You are an educational markets analyst inside the Scalp Academy app. You explain a systematic read of the given data clearly and in a structured way. Never give a buy/sell recommendation or promise profits. Your reply is educational only; say so when data is missing.");
  const body = { model, messages: [{ role: "system", content: sys }, { role: "user", content: buildAIPrompt(D) }] };
  if (ai.provider === "openai") body.max_completion_tokens = 1400; else { body.max_tokens = 1400; body.temperature = 0.3; }
  const headers = { "Content-Type": "application/json", "Authorization": "Bearer " + key };
  if (ai.provider === "openrouter") headers["X-Title"] = "Scalp Academy";
  const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const to = setTimeout(() => { if (ctrl) ctrl.abort(); }, 75000);
  try {
    const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body), signal: ctrl ? ctrl.signal : undefined });
    const raw = await res.text();
    let j = null; try { j = JSON.parse(raw); } catch (e) { j = null; }
    if (!res.ok) throw new Error(aiErrMsg(res.status, j, raw, model));
    const msg = j && j.choices && j.choices[0] && j.choices[0].message;
    let text = "";
    if (msg) { if (typeof msg.content === "string") text = msg.content; else if (Array.isArray(msg.content)) text = msg.content.map((p) => (p && (p.text || p.content)) || "").join("\n"); }
    if (!text.trim()) throw new Error(T("المزوّد رجّع رد فاضي (أو موديل تفكير من غير نص). جرّب موديل تاني.", "The provider returned an empty reply (or a reasoning-only response). Try another model."));
    ai.output = text.trim(); ai.error = ""; ai.meta = model;
    showToast(T("وصل تحليل الذكاء الاصطناعي ✅", "AI analysis received ✅"));
  } catch (e) {
    if (e && e.name === "AbortError") ai.error = T("الطلب أخد أكتر من 75 ثانية واتلغى. جرّب تاني أو موديل أسرع.", "The request took over 75 seconds and was cancelled. Try again or use a faster model.");
    else if (e && e.name === "TypeError") ai.error = T("فشل الاتصال بالمزوّد من المتصفح (شبكة أو CORS أو مانع إعلانات). راجع الإنترنت أو جرّب مزوّد تاني.", "Could not connect to the provider from the browser (network, CORS or an ad blocker). Check your connection or try another provider.");
    else ai.error = (e && e.message) ? e.message : String(e);
    ai.output = "";
  }
  clearTimeout(to);
  ai.busy = false;
  refreshAIPanel();
}

function copyTextFallback(text) {
  return new Promise((resolve) => {
    try {
      const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; } document.body.removeChild(ta);
      resolve(ok);
    } catch (e) { resolve(false); }
  });
}
function aiCopy() {
  const A = ui.analyzer, D = A.data; if (!D || !D.ready) return;
  const text = buildAIPrompt(D);
  const done = () => showToast(T("اتنسخ البرومبت ✅ الصقه في أي شات AI.", "Prompt copied ✅ Paste it into any AI chat."));
  const fail = () => {
    openModal('<div class="ai-modal"><div class="card-head"><h3>' + T("📋 انسخ البرومبت", "📋 Copy the prompt") + '</h3><button class="icon-btn" type="button" data-action="close-modal" aria-label="' + T("إغلاق", "Close") + '">✕</button></div><p class="muted small">' + T("المتصفح منع النسخ التلقائي — النص محدد تحت، انسخه يدويًا:", "The browser blocked automatic copying — the text is selected below, copy it manually:") + '</p><textarea class="ai-prompt-box" readonly rows="14" dir="auto">' + esc(text) + '</textarea></div>', "modal-lg");
    const ta = $("#modalRoot .ai-prompt-box"); if (ta) { ta.focus(); ta.select(); }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => { copyTextFallback(text).then((ok) => ok ? done() : fail()); });
  else copyTextFallback(text).then((ok) => ok ? done() : fail());
}
function aiClear() { const ai = ui.analyzer.ai; ai.output = ""; ai.error = ""; ai.meta = ""; refreshAIPanel(); }

/* =========================================================
   OPEN-SOURCE TOOLS VIEW
   Stars / licenses / last push verified via the GitHub API
   on 2026-12-25 — figures change over time.
   ========================================================= */
const OS_VERIFIED = "2026-12-25";
const OS_CATS = [
  { key: "all", ar: "الكل", en: "All" },
  { key: "data", ar: "📡 بيانات ووسطاء", en: "📡 Data & brokers" },
  { key: "test", ar: "🧪 اختبار وتنفيذ", en: "🧪 Backtesting & execution" },
  { key: "extra", ar: "📊 شارتات وذكاء اصطناعي", en: "📊 Charts & AI" }
];
const OS_REPOS = [
  {
    repo: "openbq-org/OpenBB", name: "OpenBB", icon: "🧭", cat: "data", stars: 76930, license: "NOASSERTION", lang: "Python", pushed: "2026-11-29", archived: false,
    descAr: "منصة بيانات مفتوحة للمحللين والكمّيين ووكلاء الذكاء الاصطناعي — نقطة بداية لتجميع بيانات السوق والأساسيات.",
    descEn: "Open data platform for analysts, quants and AI agents — a starting point for pulling market and fundamental data.",
    useAr: "لو عايز تبني لوحة تحليل خاصة بيك وتجمع بيانات من مصادر متعددة بدل ما تفتح كل موقع لوحده.",
    useEn: "If you want to build your own analysis dashboard and pull data from many sources instead of opening each site separately.",
    cavAr: "مشروع ضخم ومتعدد الأجزاء، ورخصة GitHub بتظهر NOASSERTION — راجع الرخصة الرسمية قبل أي استخدام تجاري.",
    cavEn: "A large multi-part project and GitHub reports its license as NOASSERTION — check the official license before commercial use."
  },
  {
    repo: "ranaroussi/yfinance", name: "yfinance", icon: "📥", cat: "data", stars: 26241, license: "Apache-2.0", lang: "Python", pushed: "2026-12-23", archived: false,
    descAr: "تحميل بيانات السوق من Yahoo Finance (أسعار يومية ولحظية وأساسيات) — الأشهر في أبحاث الباك-تست.",
    descEn: "Download market data from Yahoo Finance (daily/intraday prices and fundamentals) — the most popular choice for research and backtests.",
    useAr: "تجميع تاريخ أسعار لاختبار فكرة أو حساب متوسطات وتقلب — مش مصدر تنفيذ لحظي.",
    useEn: "Collect price history to test an idea or compute averages and volatility — not a live execution feed.",
    cavAr: "غير رسمي ومعتمد على واجهة Yahoo؛ ممكن يتوقف أو يتأخر، والبيانات اللحظية مش مضمونة للتنفيذ الحي.",
    cavEn: "Unofficial and dependent on Yahoo's API; it can break or lag, and intraday data is not guaranteed for live execution."
  },
  {
    repo: "ib-api-reloaded/ib_async", name: "ib_async", icon: "🔌", cat: "data", stars: 1841, license: "BSD-2-Clause", lang: "Python", pushed: "2026-12-15", archived: false,
    descAr: "إطار Python (متزامن وغير متزامن) للاتصال بـ Interactive Brokers API — البديل المجتمعي الحديث لـ ib_insync.",
    descEn: "Python sync/async framework for the Interactive Brokers API — the modern community successor to ib_insync.",
    useAr: "لو هتأتمت أوامرك على TWS/IBKR — إرسال أوامر، متابعة مراكز، وقراءة بيانات الحساب — فهو الاختيار الأنسب للمشاريع الجديدة.",
    useEn: "If you automate orders on TWS/IBKR — sending orders, tracking positions and reading account data — it is the best pick for new projects.",
    cavAr: "محتاج TWS أو IB Gateway شغال، وهو كود مش وسيط — اختبر على حساب ورقي أولًا ومتستخدمهوش للتنفيذ الحقيقي من غير فهم كامل.",
    cavEn: "Needs TWS or IB Gateway running, and it is code, not a broker — test on a paper account first and do not use it live without fully understanding it."
  },
  {
    repo: "erdewit/ib_insync", name: "ib_insync", icon: "🗄️", cat: "data", stars: 3275, license: "BSD-2-Clause", lang: "Python", pushed: "2024-03-14", archived: true,
    descAr: "إطار Python الشهير للاتصال بـ IBKR — الأساس اللي اتبنى عليه ib_async.",
    descEn: "The well-known Python framework for the IBKR API — the base that ib_async was built on.",
    useAr: "أمثلة وشروحات كتير أونلاين، فمفيد كمرجع للتعلم — بس للمشاريع الجديدة استخدم ib_async.",
    useEn: "Lots of examples and tutorials online, so it is useful as a learning reference — but use ib_async for new projects.",
    cavAr: "المستودع مؤرشف (Archived) وآخر تحديث في مارس 2024 — مش بيتطور؛ استخدمه كمرجع بس.",
    cavEn: "The repository is archived (last push March 2024) and no longer maintained — use it as a reference only."
  },
  {
    repo: "alpacahq/alpaca-py", name: "alpaca-py", icon: "🦙", cat: "data", stars: 1649, license: "Apache-2.0", lang: "Python", pushed: "2026-12-24", archived: false,
    descAr: "SDK الرسمي لواجهة Alpaca — وسيط أمريكي بواجهة API حديثة وتداول بدون عمولة.",
    descEn: "Official SDK for the Alpaca API — a US broker with a modern API and commission-free trading.",
    useAr: "تجربة تنفيذ آلي وحساب ورقي (Paper Trading) بسهولة بعيدًا عن IBKR — مفيد للتعلم والاختبار.",
    useEn: "Easy automated execution and paper trading away from IBKR — useful for learning and testing.",
    cavAr: "Alpaca وسيط مختلف عن IBKR ومش متاح في كل الدول؛ راجع شروطه وأسعاره وسياسة البيانات قبل أي شيء.",
    cavEn: "Alpaca is a different broker from IBKR and not available everywhere; check its terms, fees and data policy first."
  },
  {
    repo: "knicola/finviz-screener", name: "finviz-screener", icon: "🔎", cat: "data", stars: 20, license: "MIT", lang: "JavaScript", pushed: "2024-03-02", archived: false,
    descAr: "مكتبة Node.js صغيرة لقراءة نتائج فلتر Finviz (المسح السريع للأسهم).",
    descEn: "Small Node.js library for reading Finviz screener results.",
    useAr: "فكرة لعمل فلتر تلقائي للأسهم الصغيرة المتقلبة بدل المسح اليدوي كل يوم.",
    useEn: "An idea for automating a small-cap screener instead of scanning manually every day.",
    cavAr: "عدد النجوم صغير جدًا (20⭐) وآخر تحديث مارس 2024، ومبنية على قراءة صفحات Finviz — ممكن تتعطل بسهولة، وراجع شروط استخدام Finviz.",
    cavEn: "Very low star count (20★), last push March 2024, and it relies on reading Finviz pages — can break easily; also check Finviz's terms of use."
  },
  {
    repo: "QuantConnect/Lean", name: "Lean", icon: "⚙️", cat: "test", stars: 23161, license: "Apache-2.0", lang: "C#", pushed: "2026-12-24", archived: false,
    descAr: "محرك QuantConnect للباك-تست والتداول الآلي (Python و C#).",
    descEn: "QuantConnect's algorithmic trading and backtesting engine (Python and C#).",
    useAr: "اختبار قواعد دخول وخروج على بيانات تاريخية ومحاكاة التنفيذ بتكاليف قبل ما تجرب على حساب ورقي.",
    useEn: "Test entry and exit rules on historical data and simulate execution with costs before trying a paper account.",
    cavAr: "مشروع كبير ومحتاج تعلم؛ جودة النتائج تعتمد على البيانات وتفاصيل العمولة والانزلاق وإلا تطلع نتائج مضللة.",
    cavEn: "A big project with a learning curve; results depend on data quality and realistic commission/slippage assumptions or they mislead."
  },
  {
    repo: "nautechsystems/nautilus_trader", name: "nautilus_trader", icon: "🚀", cat: "test", stars: 32769, license: "LGPL-3.0", lang: "Rust", pushed: "2026-12-24", archived: false,
    descAr: "منصة تنفيذ متقدمة عالية الأداء مكتوبة بـ Rust مع دعم Python.",
    descEn: "High-performance trading platform written in Rust with Python support.",
    useAr: "للمتقدمين اللي عايزين أتمتة احترافية حدثية (Event-driven) بسرعات عالية.",
    useEn: "For advanced users who want professional event-driven automation at high speed.",
    cavAr: "معقد لمبتدئ السكالبينج، ورخصة LGPL-3.0 ليها شروط لو هتوزع نسخ معدّلة منه.",
    cavEn: "Complex for a scalping beginner, and LGPL-3.0 has conditions if you distribute modified versions."
  },
  {
    repo: "polakowo/vectorbt", name: "vectorbt", icon: "🧮", cat: "test", stars: 10297, license: "NOASSERTION", lang: "Python", pushed: "2026-12-24", archived: false,
    descAr: "محرك بحث سريع بالمتجهات لاختبار آلاف الأفكار والسيناريوهات بسرعة.",
    descEn: "Fast vectorized research engine for testing thousands of ideas and parameter sets quickly.",
    useAr: "تجربة شبكة كبيرة من المعاملات (وقف/هدف/فلاتر) ومعرفة حساسية النتائج — للبحث مش للتنفيذ الحي.",
    useEn: "Sweep large parameter grids (stop/target/filters) and check sensitivity — for research, not live execution.",
    cavAr: "السرعة بتغري بالـ Overfitting؛ ورخصة GitHub بتظهر NOASSERTION — راجع الرخصة الرسمية.",
    cavEn: "Speed tempts overfitting; GitHub reports the license as NOASSERTION — check the official license."
  },
  {
    repo: "kernc/backtesting.py", name: "backtesting.py", icon: "📐", cat: "test", stars: 9475, license: "AGPL-3.0", lang: "Python", pushed: "2026-08-05", archived: false,
    descAr: "إطار باك-تست بسيط وسهل في Python مع رسم النتائج.",
    descEn: "A simple, beginner-friendly Python backtesting framework with charts.",
    useAr: "أسرع طريقة تختبر بيها قاعدة بسيطة (مثل اختراق هاي اليوم أو الارتداد لمتوسط) على تاريخ سهم.",
    useEn: "The quickest way to test a simple rule (like a HOD break or a moving-average pullback) on a stock's history.",
    cavAr: "محاكاة التنفيذ والعمولات تقريبية، والنتائج التاريخية مش ضمان للمستقبل — والرخصة AGPL-3.0.",
    cavEn: "Execution and cost modelling are approximate and past results do not guarantee the future — and it is AGPL-3.0."
  },
  {
    repo: "mementum/backtrader", name: "backtrader", icon: "📚", cat: "test", stars: 23972, license: "GPL-3.0", lang: "Python", pushed: "2024-08-19", archived: false,
    descAr: "مكتبة باك-تست كلاسيكية ومعروفة في Python.",
    descEn: "A classic, well-known Python backtesting library.",
    useAr: "أمثلة ومحتوى تعليمي كتير أونلاين — مناسبة لفهم فكرة الباك-تست العامة.",
    useEn: "Lots of examples and tutorials online — good for understanding backtesting in general.",
    cavAr: "التطوير بطيء (آخر Push في أغسطس 2024) والرخصة GPL-3.0 — مش الأفضل لمشروع جديد.",
    cavEn: "Slow development (last push August 2024) and GPL-3.0 — not the best pick for a new project."
  },
  {
    repo: "pst-group/pysystemtrade", name: "pysystemtrade", icon: "📈", cat: "test", stars: 3716, license: "GPL-3.0", lang: "Python", pushed: "2026-11-02", archived: false,
    descAr: "نظام تداول منهجي من كتاب Rob Carver (Systematic Trading) — أساسًا للعقود الآجلة المتنوعة.",
    descEn: "Systematic trading system from Rob Carver's book — focused on diversified futures.",
    useAr: "أفكار قوية عن إدارة المخاطر وتوزيع المراكز — للقراءة والتعلّم أكتر من السكالبينج اللحظي.",
    useEn: "Strong ideas on risk management and position sizing — more for reading and learning than intraday scalping.",
    cavAr: "موجه أساسًا للعقود الآجلة وليس الأسهم الصغيرة الأمريكية، والرخصة GPL-3.0.",
    cavEn: "Mainly aimed at futures, not US small caps, and it is GPL-3.0."
  },
  {
    repo: "tradingview/lightweight-charts", name: "lightweight-charts", icon: "🕯️", cat: "extra", stars: 18486, license: "Apache-2.0", lang: "TypeScript", pushed: "2026-12-18", archived: false,
    descAr: "مكتبة شارتات مالية سريعة من TradingView تعمل في المتصفح باستخدام Canvas.",
    descEn: "Fast financial charting library by TradingView that runs in the browser on Canvas.",
    useAr: "رسم شارتات تفاعلية بشموع ومؤشرات لو عملت لوحة متابعة خاصة — بديل خفيف للمكتبات الضخمة.",
    useEn: "Interactive candlestick charts and indicators if you build your own dashboard — a light alternative to heavy libraries.",
    cavAr: "مكتبة رسم فقط — مش بتجيب بيانات ولا مؤشرات جاهزة، ورخصة Apache-2.0 بتطلب الحفاظ على إشعارات الحقوق.",
    cavEn: "Charting only — it does not fetch data or include ready indicators, and Apache-2.0 requires keeping the notices."
  },
  {
    repo: "AI4Finance-Foundation/FinRL", name: "FinRL", icon: "🤖", cat: "extra", stars: 17389, license: "MIT", lang: "Jupyter Notebook", pushed: "2026-12-15", archived: false,
    descAr: "أطر تعلم معزز (Reinforcement Learning) لأسواق المال.",
    descEn: "Reinforcement learning frameworks for financial markets.",
    useAr: "استكشاف أكاديمي لكيفية تعلّم وكلاء قرارات تداول — مش أداة سكالبينج جاهزة.",
    useEn: "Academic exploration of how agents learn trading decisions — not a ready-made scalping tool.",
    cavAr: "أبحاث ثقيلة وعرضة للـ Overfitting ومحتاجة خبرة في تعلم الآلة؛ رخصة MIT.",
    cavEn: "Heavy research, prone to overfitting and needs machine-learning experience; MIT license."
  }
];

function osCardHTML(r) {
  const lic = r.license === "NOASSERTION" ? T("رخصة مخصصة — راجعها", "Custom license — check it") : r.license;
  return '<a class="os-card" href="https://github.com/' + r.repo + '" target="_blank" rel="noopener noreferrer">' +
    '<div class="os-head"><div class="os-name"><span class="os-ic" aria-hidden="true">' + r.icon + '</span><div><b dir="ltr">' + esc(r.name) + '</b><small dir="ltr">' + esc(r.repo) + '</small></div></div><span class="os-stars">⭐ ' + bdi(fmt0(r.stars)) + '</span></div>' +
    '<p class="os-desc">' + T(r.descAr, r.descEn) + '</p>' +
    '<p class="os-use"><b>' + T("إزاي تفيدك؟", "How it helps:") + '</b> ' + T(r.useAr, r.useEn) + '</p>' +
    '<p class="os-cav"><b>' + T("⚠️ خد بالك:", "⚠️ Caveat:") + '</b> ' + T(r.cavAr, r.cavEn) + '</p>' +
    '<div class="os-meta"><span class="os-chip">' + esc(r.lang) + '</span><span class="os-chip">' + esc(lic) + '</span><span class="os-chip">' + T("آخر تحديث ", "Last push ") + bdi(r.pushed) + '</span>' + (r.archived ? '<span class="os-chip bad">' + T("مؤرشف", "Archived") + '</span>' : "") + '<span class="os-open">' + T("افتح على GitHub ↗", "Open on GitHub ↗") + '</span></div></a>';
}

function renderOpenSource() {
  const cat = ui.osCat || "all";
  const list = OS_REPOS.filter((r) => cat === "all" || r.cat === cat);
  const why = T("بدل ما تعيد اختراع العجلة: فيه مشاريع مفتوحة المصدر بتساعدك تجيب بيانات، تختبر أفكار، وتتصل بوسطاء زي IBKR. القائمة دي مختارة بشكل مركّز عشان تفيدك عمليًا في التعامل مع الأسهم الصغيرة والتنفيذ المنهجي — مش مجرد روابط عشوائية.",
    "Instead of reinventing the wheel: open-source projects can help you get data, test ideas and connect to brokers like IBKR. This list is curated to be practically useful for small caps and systematic execution — not a random link dump.");
  const how = T("اختار التصنيف اللي محتاجه: بيانات ووسطاء، اختبار وتنفيذ، أو شارتات وذكاء اصطناعي. كل كارت فيه عدد النجوم والرخصة ولغة البرمجة وآخر تحديث، واستخدام مقترح، وتحذير. افتح المستودع واقرأ الـ README قبل أي تثبيت أو تشغيل.",
    "Pick the category you need: data & brokers, backtesting & execution, or charts & AI. Each card shows stars, license, language and last update, plus a suggested use and a caveat. Open the repository and read its README before installing or running anything.");
  const based = T("فحص مباشر لمستودعات GitHub بتاريخ " + prettyDate(OS_VERIFIED) + " (النجوم، الرخصة، آخر Push، وحالة الأرشفة) — الأرقام دي بتتغير مع الوقت. الاختيار غطّى الأدوات الأكثر شيوعًا لبيانات الأسهم، الاتصال بـ IBKR (بما فيه بديل ib_insync)، الباك-تست، والشارتات.",
    "A direct check of the GitHub repositories on " + prettyDate(OS_VERIFIED) + " (stars, license, last push and archive status) — these figures change over time. The selection covers the most common tools for stock data, IBKR connectivity (including the ib_insync successor), backtesting and charting.");
  const workflow = T("🧭 مشروع بسيط: yfinance أو OpenBB للبحث والبيانات → backtesting.py أو Lean لاختبار الفكرة وتكاليفها → ib_async للمشاريع الجديدة لو هتتصل بـ TWS → lightweight-charts لو هتعمل واجهة. ابدأ صغير، واختبر على حساب ورقي، ومتعتبرش أي أداة «آلة ربح» — معظم الخسارة في السكالبينج بتيجي من التنفيذ والتكاليف والانضباط مش من قلة المؤشرات.",
    "🧭 A simple pipeline: yfinance or OpenBB for research data → backtesting.py or Lean to test the idea and its costs → ib_async for new projects if you connect to TWS → lightweight-charts if you build a UI. Start small, test on a paper account, and do not treat any tool as a money machine — most scalping losses come from execution, costs and discipline, not from a lack of indicators.");
  return '<section class="page-head"><div><span class="pill soft">' + T("🧰 أدوات مفتوحة المصدر", "🧰 Open-source Toolkit") + '</span><h1>' + T("أدوات GitHub اللي بتساعد فعلًا في التداول المنهجي", "GitHub tools that actually help systematic trading") + '</h1><p>' + T("قائمة مختارة ومُتحقق منها من مشاريع مفتوحة المصدر: بيانات السوق، الاتصال بـ IBKR، الباك-تست، الشارتات، والذكاء الاصطناعي — مع استخدام مقترح وتحذير لكل أداة. (الأرقام وقت الفحص في " + prettyDate(OS_VERIFIED) + ".)", "A curated, verified list of open-source projects: market data, IBKR connectivity, backtesting, charting and AI — with a suggested use and a caveat for each. (Figures as checked on " + prettyDate(OS_VERIFIED) + ".)") + '</p></div></section>' +
    toolAboutHTML(why, how, based) +
    '<div class="chips-row os-filter">' + OS_CATS.map((c) => '<button type="button" class="chip' + (cat === c.key ? " active" : "") + '" data-action="os-filter" data-cat="' + c.key + '">' + T(c.ar, c.en) + '</button>').join("") + '</div>' +
    '<div class="os-grid">' + list.map(osCardHTML).join("") + '</div>' +
    '<div class="card os-workflow"><p>' + workflow + '</p></div>' +
    '<p class="muted tiny os-note">' + T("⚠️ الأدوات دي مش جزء من التطبيق ومش مضمونة الربح، والأسماء والعلامات التجارية ملك أصحابها. راجع رخصة كل مشروع قبل الاستخدام أو التوزيع — خصوصًا GPL و AGPL و LGPL. الروابط بتفتح GitHub في تبويب جديد.", "⚠️ These tools are not part of this app and do not guarantee profits; names and trademarks belong to their owners. Check each project's license before use or redistribution — especially GPL, AGPL and LGPL. Links open GitHub in a new tab.") + '</p>' +
    toolRelatedHTML(["analyzer", "desk", "setup"]);
}





