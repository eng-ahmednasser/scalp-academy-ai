/* =========================================================
   v3.2: Hyper Scalping Guide — one full tutorial page per topic
   + interactive Webull-style recommended screen layout
   The video link is an optional reference only, shown at the bottom of each page.
   ========================================================= */

const HS_VIDEO_URL = "https://youtu.be/zkZxN4iY__8";
const HS_PATH_KEYS = ["watch", "chart1m", "chart10s", "l2", "ts", "quote"];

/* When switching to another topic page, always start from the top (the chip bar is sticky). */
function hsScrollTop() {
  try { window.scrollTo({ top: 0, behavior: "instant" }); } catch (e) { window.scrollTo(0, 0); }
}

/* ---------- Illustrative sample data for the layout schematic (not live) ---------- */
const HS_SAMPLE = {
  ticker: "SGLY", name: "Singly Bio Inc. (sample)",
  last: "4.44", chg: "+0.68", chgPct: "+18.09%", after: "4.47", afterChg: "+0.03",
  vol: "12.4M", avgVol: "1.5M", rvol: "8.2×", float: "2.1M", range: "3.71 – 4.52", news: "Partnership + FDA fast-track",
  watch: [
    { sym: "SGLY", price: "4.44", pct: "+18.1%", vol: "12.4M", rvol: "8.2×", dir: "up", hot: true },
    { sym: "XHG", price: "4.59", pct: "+9.8%", vol: "6.8M", rvol: "6.1×", dir: "up" },
    { sym: "TIRG", price: "3.65", pct: "+12.3%", vol: "4.1M", rvol: "5.4×", dir: "up", hot: true },
    { sym: "OMH", price: "15.80", pct: "+7.1%", vol: "2.2M", rvol: "5.9×", dir: "up" },
    { sym: "KABO", price: "4.24", pct: "-3.1%", vol: "1.3M", rvol: "2.2×", dir: "down" }
  ],
  asks: [
    { p: "4.52", s: 8000, wall: true },
    { p: "4.50", s: 2400 },
    { p: "4.47", s: 1500 },
    { p: "4.45", s: 1200 }
  ],
  bids: [
    { p: "4.43", s: 1850 },
    { p: "4.42", s: 2300 },
    { p: "4.40", s: 2700 },
    { p: "4.38", s: 3600 },
    { p: "4.35", s: 6000, floor: true }
  ],
  tape: [
    { t: "10:14:32", p: "4.45", s: "1,800", side: "buy" },
    { t: "10:14:31", p: "4.45", s: "1,200", side: "buy" },
    { t: "10:14:30", p: "4.45", s: "2,400", side: "buy", tag: "fat" },
    { t: "10:14:28", p: "4.44", s: "300", side: "sell" },
    { t: "10:14:27", p: "4.44", s: "900", side: "buy" },
    { t: "10:14:25", p: "4.43", s: "400", side: "sell" },
    { t: "10:14:19", p: "4.44", s: "2,050", side: "buy", tag: "fat" }
  ],
  closes1m: [3.98, 4.02, 4.00, 4.06, 4.10, 4.08, 4.14, 4.18, 4.16, 4.22, 4.25, 4.21, 4.27, 4.31, 4.29, 4.34, 4.38, 4.36, 4.36, 4.33, 4.35, 4.39, 4.41, 4.38, 4.37, 4.40, 4.42, 4.40, 4.39, 4.42, 4.44, 4.43, 4.44, 4.45, 4.43, 4.44],
  closes10s: [4.38, 4.39, 4.40, 4.39, 4.41, 4.42, 4.41, 4.43, 4.44, 4.43, 4.42, 4.43, 4.44, 4.43, 4.42, 4.43, 4.45, 4.44, 4.43, 4.44, 4.44, 4.43, 4.44, 4.45]
};

/* ---------- Mini SVG candlestick chart for the schematic ---------- */
function hsEma(vals, period) { const k = 2 / (period + 1); let prev = vals[0]; return vals.map((v, i) => { prev = i === 0 ? v : v * k + prev * (1 - k); return prev; }); }
let hsSvgSeq = 0;
function hsMiniSVG(closes, o) {
  o = o || {};
  const W = 360, H = 120, padX = 6, padT = 8, padB = 8, n = closes.length;
  let lo = Math.min.apply(null, closes), hi = Math.max.apply(null, closes);
  (o.levels || []).forEach((lv) => { lo = Math.min(lo, lv.v); hi = Math.max(hi, lv.v); });
  const span = Math.max(hi - lo, 0.04); lo -= span * 0.10; hi += span * 0.12;
  const plotH = H - padT - padB, step = (W - padX * 2) / n;
  const X = (i) => padX + (i + 0.5) * step, Y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  const bw = Math.max(3, step * 0.58);
  const gid = "hsgrad" + (++hsSvgSeq);
  let out = '<svg class="hs-svg" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="none" aria-hidden="true">';
  out += '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(90,169,255,.17)"/><stop offset="1" stop-color="rgba(90,169,255,0)"/></linearGradient></defs>';
  for (let g = 1; g <= 2; g++) { const gy = padT + (plotH * g) / 3; out += '<line x1="' + padX + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padX) + '" y2="' + gy.toFixed(1) + '" stroke="rgba(255,255,255,.05)" stroke-width="1"/>'; }
  let area = "M" + X(0).toFixed(1) + " " + (H - padB).toFixed(1);
  closes.forEach((c, i) => { area += " L" + X(i).toFixed(1) + " " + Y(c).toFixed(1); });
  area += " L" + X(n - 1).toFixed(1) + " " + (H - padB).toFixed(1) + " Z";
  out += '<path d="' + area + '" fill="url(#' + gid + ')"/>';
  for (let i = 0; i < n; i++) {
    const c = closes[i], prev = i === 0 ? c - 0.02 : closes[i - 1];
    const op = prev + (c - prev) * 0.35, up = c >= op, col = up ? "#22e3a5" : "#ff5c7a";
    const hiW = Math.max(c, op) + span * (0.04 + 0.05 * Math.abs(Math.sin(i * 1.7)));
    const loW = Math.min(c, op) - span * (0.04 + 0.05 * Math.abs(Math.cos(i * 1.3)));
    out += '<line x1="' + X(i).toFixed(1) + '" y1="' + Y(hiW).toFixed(1) + '" x2="' + X(i).toFixed(1) + '" y2="' + Y(loW).toFixed(1) + '" stroke="' + col + '" stroke-width="1" opacity=".8"/>';
    const y1 = Y(Math.max(c, op)), y2 = Y(Math.min(c, op));
    out += '<rect x="' + (X(i) - bw / 2).toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + Math.max(1.2, y2 - y1).toFixed(1) + '" rx="0.8" fill="' + col + '"/>';
  }
  const pathOf = (vals, col, width) => { let d = ""; vals.forEach((v, i) => { d += (i ? " L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1); }); return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + width + '" stroke-linejoin="round" stroke-linecap="round"/>'; };
  out += pathOf(hsEma(closes, 9), "#5aa9ff", 1.8);
  if (o.vwap) { let run = 0; const vw = closes.map((c, i) => { run += c; return run / (i + 1); }); out += pathOf(vw, "#f5c451", 1.8); }
  (o.levels || []).forEach((lv) => { const ly = Y(lv.v); out += '<line x1="' + padX + '" y1="' + ly.toFixed(1) + '" x2="' + (W - padX) + '" y2="' + ly.toFixed(1) + '" stroke="' + lv.c + '" stroke-width="1.1" stroke-dasharray="5 4" opacity=".8"/>'; });
  out += '<circle cx="' + X(n - 1).toFixed(1) + '" cy="' + Y(closes[n - 1]).toFixed(1) + '" r="3" fill="#22e3a5" stroke="#04121b" stroke-width="1.2"/>';
  out += "</svg>";
  return out;
}

/* ---------- Layout detail box (updates in place when a zone is clicked) ---------- */
function hsLayoutDetailHTML(key, L) {
  const p = L.panels[key] || L.panels.watch;
  return '<div class="hs-detail-head"><span class="hs-detail-n">' + p.n + '</span><div><h4>' + p.title + '</h4><span>' + p.sub + "</span></div></div>" +
    '<p class="hs-detail-role"><b>' + L.detailTitle + ":</b> " + p.role + "</p>" +
    '<div class="hs-detail-cols"><div class="hs-detail-read"><b>' + L.readLabel + "</b><ul>" + p.read.map((i) => "<li>" + i + "</li>").join("") + "</ul></div>" +
    '<div class="hs-detail-mistake"><b>⚠️ ' + L.mistakeLabel + "</b><p>" + p.mistake + "</p></div></div>";
}
function updateLayoutPanel() {
  const L = getHSLayout();
  const key = L && L.panels[ui.layoutPanel] ? ui.layoutPanel : "watch";
  const box = $("#hsLayoutDetail"); if (box) box.innerHTML = hsLayoutDetailHTML(key, L);
  $$('[data-action="hs-panel"]').forEach((z) => {
    const on = z.dataset.panel === key;
    z.classList.toggle("active", on);
    z.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

/* ---------- The recommended Webull-style layout schematic ---------- */
function hsLayoutHTML(meta, L) {
  const S = HS_SAMPLE;
  const active = L.panels[ui.layoutPanel] ? ui.layoutPanel : "watch";
  const zoneAttr = (key) => ' role="button" tabindex="0" aria-pressed="' + (key === active ? "true" : "false") + '" data-action="hs-panel" data-panel="' + key + '"';
  const cls = (key, extra) => "hs-zone " + (extra || "") + " hs-a-" + key + (key === active ? " active" : "");
  const maxS = 8000;

  const watchRows = S.watch.map((r, i) => '<div class="hs-wrow' + (i === 0 ? " on" : "") + '"><span class="hs-wsym">' + r.sym + (r.hot ? '<i class="hs-hot" title="news / alert"></i>' : "") + '</span><span class="hs-wpx">' + r.price + '</span><span class="hs-wpct ' + r.dir + '">' + r.pct + '</span><span class="hs-wvol">' + r.vol + '</span><span class="hs-wrv ' + (parseFloat(r.rvol) >= 5 ? "ok" : "no") + '">' + r.rvol + "</span></div>").join("");
  const watchZone = '<div class="' + cls("watch") + '"' + zoneAttr("watch") + '><div class="hs-zone-head"><span class="hs-zn">' + L.panels.watch.n + '</span><b>' + L.panels.watch.title + '</b></div><div class="hs-whead"><span>' + L.sampleCols.sym + '</span><span>' + L.sampleCols.price + '</span><span>' + L.sampleCols.chg + '</span><span>' + L.sampleCols.vol + '</span><span>' + L.sampleCols.rvol + '</span></div>' + watchRows + '<div class="hs-zone-foot">' + L.panels.watch.sub + "</div></div>";

  const chart1m = '<div class="' + cls("chart1m", "chart") + '"' + zoneAttr("chart1m") + '><div class="hs-zone-head"><span class="hs-zn">' + L.panels.chart1m.n + '</span><b>' + L.panels.chart1m.title + '</b><span class="hs-chart-tkr">' + S.ticker + ' · 1m</span></div><div class="hs-chart-legend"><span><i style="background:#f5c451"></i>VWAP</span><span><i style="background:#5aa9ff"></i>EMA9</span><span><i class="dash" style="background:#ff5c7a"></i>4.52</span><span><i class="dash" style="background:#8d9bb5"></i>4.40</span></div>' + hsMiniSVG(S.closes1m, { vwap: true, levels: [{ v: 4.52, c: "#ff5c7a" }, { v: 4.40, c: "#8d9bb5" }] }).replace('class="hs-svg"', 'class="hs-svg" style="height:148px"') + '<div class="hs-zone-foot">' + L.panels.chart1m.sub + "</div></div>";
  const chart10s = '<div class="' + cls("chart10s", "chart") + '"' + zoneAttr("chart10s") + '><div class="hs-zone-head"><span class="hs-zn">' + L.panels.chart10s.n + '</span><b>' + L.panels.chart10s.title + '</b><span class="hs-chart-tkr">' + S.ticker + ' · 10s</span></div><div class="hs-chart-legend"><span><i style="background:#5aa9ff"></i>EMA9</span><span><i class="dash" style="background:#5aa9ff"></i>4.43 retest</span></div>' + hsMiniSVG(S.closes10s, { levels: [{ v: 4.43, c: "#5aa9ff" }] }).replace('class="hs-svg"', 'class="hs-svg" style="height:92px"') + '<div class="hs-zone-foot">' + L.panels.chart10s.sub + "</div></div>";

  const askRows = S.asks.map((r) => '<div class="hs-ob-row ask' + (r.wall ? " wall" : "") + '"><span class="hs-ob-p">' + r.p + '</span><span class="hs-ob-sz"><i style="width:' + Math.max(7, Math.round((r.s / maxS) * 100)) + '%"></i><b>' + fmt0(r.s) + '</b></span><em>' + (r.wall ? L.bookLabels.wall : "") + "</em></div>").join("");
  const bidRows = S.bids.map((r) => '<div class="hs-ob-row bid' + (r.floor ? " floor" : "") + '"><span class="hs-ob-p">' + r.p + '</span><span class="hs-ob-sz"><i style="width:' + Math.max(7, Math.round((r.s / maxS) * 100)) + '%"></i><b>' + fmt0(r.s) + '</b></span><em>' + (r.floor ? L.bookLabels.floor : "") + "</em></div>").join("");
  const l2Zone = '<div class="' + cls("l2") + '"' + zoneAttr("l2") + '><div class="hs-zone-head"><span class="hs-zn">' + L.panels.l2.n + '</span><b>' + L.panels.l2.title + '</b></div><div class="hs-ob-sub"><span>' + L.bookLabels.asks + '</span><span class="hs-ob-mid">' + L.bookLabels.mid + '</span><span>' + L.bookLabels.bids + '</span></div>' + askRows + '<div class="hs-ob-sep"></div>' + bidRows + '<div class="hs-zone-foot">' + L.panels.l2.sub + "</div></div>";

  const tapeRows = S.tape.map((r) => '<div class="hs-trow ' + r.side + (r.tag === "fat" ? " fat" : "") + '"><span class="hs-tt">' + r.t + '</span><span class="hs-tp">' + r.p + '</span><span class="hs-ts">' + r.s + (r.tag === "fat" ? " <em>" + L.tapeLabels.fat + "</em>" : "") + "</span></div>").join("");
  const tsZone = '<div class="' + cls("ts") + '"' + zoneAttr("ts") + '><div class="hs-zone-head"><span class="hs-zn">' + L.panels.ts.n + '</span><b>' + L.panels.ts.title + '</b><span class="hs-ts-live">●</span></div><div class="hs-thead"><span>' + L.tapeLabels.time + '</span><span>' + L.tapeLabels.price + '</span><span>' + L.tapeLabels.size + '</span></div>' + tapeRows + '<div class="hs-zone-foot">' + L.panels.ts.sub + "</div></div>";

  const qRows = [
    [L.quoteLabels.after, S.after + ' <i class="up">' + S.afterChg + "</i>"],
    [L.quoteLabels.vol, S.vol], [L.quoteLabels.avgVol, S.avgVol], [L.quoteLabels.rvol, S.rvol],
    [L.quoteLabels.fl, S.float], [L.quoteLabels.range, S.range], [L.quoteLabels.news, '<span class="hs-q-news">' + S.news + "</span>"]
  ].map((r) => '<div class="hs-q-row"><span>' + r[0] + "</span><b>" + r[1] + "</b></div>").join("");
  const quoteZone = '<div class="' + cls("quote") + '"' + zoneAttr("quote") + '><div class="hs-zone-head"><span class="hs-zn">' + L.panels.quote.n + '</span><b>' + L.panels.quote.title + "</b></div>" +
    '<div class="hs-q-top"><span class="hs-q-sym">' + S.ticker + '</span><span class="hs-q-name">' + S.name + '</span></div><div class="hs-q-price"><b>' + S.last + '</b><span class="up">' + S.chg + " (" + S.chgPct + ")</span></div>" +
    '<div class="hs-q-rows">' + qRows + '</div><div class="hs-zone-foot">' + L.panels.quote.sub + "</div></div>";

  return '<section class="hs-lay" aria-label="' + esc(meta.layoutTitle) + '">' +
    '<div class="hs-lay-bar"><div><h3>' + L.title + "</h3><p>" + L.lead + '</p></div><span class="hs-lay-badge">' + meta.layoutBadge + "</span></div>" +
    '<div class="hs-path" role="group" aria-label="' + esc(L.pathTitle) + '">' + L.path.map((label, i) => { const key = HS_PATH_KEYS[i]; return '<button type="button" class="hs-path-item' + (key === active ? " active" : "") + '" data-action="hs-panel" data-panel="' + key + '" aria-pressed="' + (key === active) + '">' + label + "</button>"; }).join("") + "</div>" +
    '<div class="hs-desk" dir="ltr"><div class="hs-desk-top"><span class="hs-desk-dots"><i></i><i></i><i></i></span><span class="hs-desk-title">' + S.ticker + " · " + S.last + ' <b class="up">' + S.chgPct + '</b></span><span class="hs-desk-tag">' + meta.schematic + "</span></div>" +
    '<div class="hs-desk-grid">' + watchZone + chart1m + chart10s + l2Zone + tsZone + quoteZone + "</div></div>" +
    '<div class="hs-detail" id="hsLayoutDetail" aria-live="polite">' + hsLayoutDetailHTML(active, L) + "</div>" +
    '<p class="hs-lay-note">' + meta.layoutNote + "</p></section>";
}

/* ---------- Topic map (shown on the overview topic) ---------- */
function hsMapHTML(topics, meta) {
  return '<section class="hs-map"><div class="hs-map-head"><h2>' + meta.mapTitle + "</h2><p>" + meta.mapLead + '</p></div><div class="hs-map-grid">' +
    topics.map((t, i) => '<button class="hs-map-card" type="button" data-action="topic-select" data-topic="' + t.id + '"><span class="hs-map-top"><span class="hs-map-num">' + String(i + 1).padStart(2, "0") + '</span><span class="hs-map-ic">' + t.icon + '</span><span class="hs-map-arrow">' + T("←", "→") + "</span></span><b>" + t.short + "</b><small>" + t.tag + " · ⏱ " + t.minutes + " " + T("دقائق", "min") + "</small></button>").join("") +
    "</div></section>";
}

/* ---------- One topic = one full page ---------- */
function hsTopicHTML(t, idx, topics, meta, L) {
  const hero = '<header class="hs-hero"><div class="hs-hero-ic">' + t.icon + '</div><div class="hs-hero-txt"><div class="hs-hero-tags"><span class="pill" style="--c:' + meta.color + '">' + t.tag + '</span><span class="hs-mini-pill">🎯 ' + t.level + '</span><span class="hs-mini-pill">⏱ ' + Math.round(t.minutes || 5) + " " + T("دقائق", "min") + '</span><span class="hs-mini-pill">' + (idx + 1) + " / " + topics.length + '</span></div><h2>' + t.title + '</h2><p class="hs-intro">' + t.intro + "</p></div></header>";

  const layout = t.visual === "layout" ? hsLayoutHTML(meta, L) : "";

  const nums = t.numbers && t.numbers.length ? '<section class="hs-block"><h3 class="hs-block-title">' + meta.numsTitle + '</h3><div class="hs-nums">' + t.numbers.map((n) => '<div class="hs-num"><b><bdi dir="auto">' + n.v + "</bdi></b><span>" + n.k + "</span></div>").join("") + "</div></section>" : "";

  const secs = '<div class="hs-secs">' + (t.sections || []).map((s) => '<section class="hs-sec"><h3><span class="hs-sec-ic">' + (s.ic || "•") + "</span>" + s.h + "</h3><ul>" + s.items.map((i) => "<li>" + i + "</li>").join("") + "</ul></section>").join("") + "</div>";

  const exs = t.examples && t.examples.length ? '<section class="hs-block"><h3 class="hs-block-title">' + meta.examplesTitle + '</h3><div class="hs-examples">' + t.examples.map((e) => '<div class="hs-example"><h4>💡 ' + e.h + "</h4><p>" + e.x + "</p></div>").join("") + "</div></section>" : "";

  const warns = t.warns && t.warns.length ? '<section class="hs-warns"><h3>' + meta.redTitle + "</h3><ul>" + t.warns.map((w) => "<li>" + w + "</li>").join("") + "</ul></section>" : "";

  const checks = t.checklist && t.checklist.length ? '<section class="hs-checks"><h3>' + meta.checkTitle + '</h3><ul>' + t.checklist.map((c) => '<li><button class="hs-check" type="button" data-action="hs-tick" aria-pressed="false"><span class="hs-check-box">✓</span><span>' + c + "</span></button></li>").join("") + "</ul></section>" : "";

  const take = '<div class="hs-take"><span class="hs-take-ic">🧠</span><div><b>' + meta.takeTitle + "</b><p>" + t.takeaway + "</p></div></div>";

  const prev = topics[(idx - 1 + topics.length) % topics.length], next = topics[(idx + 1) % topics.length];
  const pager = '<nav class="hs-pager" aria-label="' + esc(meta.topicsLabel) + '">' +
    '<button type="button" class="hs-pager-btn" data-action="topic-prev"><small>' + meta.prevBtn + "</small><b>" + (isEn() ? "← " : "→ ") + prev.icon + " " + prev.short + "</b></button>" +
    '<button type="button" class="hs-pager-btn next" data-action="topic-next"><small>' + meta.nextBtn + "</small><b>" + next.icon + " " + next.short + (isEn() ? " →" : " ←") + "</b></button></nav>";

  const acts = '<div class="hs-actions"><button class="btn primary" type="button" data-action="summary-lesson" data-module="' + meta.moduleId + '" data-lesson="m13l' + (idx + 1) + '">🎓 ' + meta.lessonBtn + '</button><button class="btn ghost" type="button" data-action="print-page">' + meta.printBtn + "</button></div>";

  const ref = '<aside class="hs-ref"><p>' + meta.refNote + '</p><p class="hs-ref-src">' + meta.refTitle + ' <a target="_blank" rel="noopener" href="' + HS_VIDEO_URL + '">' + meta.videoBtn + "</a></p></aside>";

  return '<article class="hs-topic" data-topic="' + t.id + '">' + hero + layout + nums + secs + exs + '<div class="hs-two"><div>' + warns + "</div><div>" + checks + "</div></div>" + take + pager + acts + ref + "</article>";
}

/* ---------- Main view ---------- */
function renderSummaries() {
  const meta = getHSMeta(), topics = getTopics(), L = getHSLayout();
  let idx = topics.findIndex((t) => t.id === ui.topic);
  if (idx < 0) { idx = 0; ui.topic = topics[0].id; }
  const cur = topics[idx];
  if (!L.panels[ui.layoutPanel]) ui.layoutPanel = "watch";

  const head = '<section class="page-head hs-head"><div><span class="pill" style="--c:' + meta.color + '">' + meta.guidePill + "</span><h1>" + meta.guideTitle + "</h1><p>" + meta.guideLead + '</p><div class="hs-head-acts"><button class="btn small ghost" type="button" data-action="open-module" data-module="' + meta.moduleId + '">🎓 ' + meta.moduleBtn + '</button></div></div><div class="hs-head-ic" aria-hidden="true">' + meta.icon + "</div></section>";

  const chips = '<nav class="hs-chips" aria-label="' + esc(meta.topicsLabel) + '"><span class="hs-chips-label">' + meta.topicsLabel + '</span><div class="hs-chips-scroll">' + topics.map((t) => '<button class="hs-chip' + (t.id === cur.id ? " active" : "") + '" type="button" data-action="topic-select" data-topic="' + t.id + '"' + (t.id === cur.id ? ' aria-current="true"' : "") + "><span>" + t.icon + "</span>" + t.short + "</button>").join("") + "</div></nav>";

  /* Keep the active chip visible in the horizontal bar without moving the page vertically. */
  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(function () {
      const scroller = document.querySelector(".hs-chips-scroll"), chip = scroller && scroller.querySelector(".hs-chip.active");
      if (!scroller || !chip) return;
      const sr = scroller.getBoundingClientRect(), cr = chip.getBoundingClientRect();
      if (sr.width <= 0) return;
      const delta = (cr.left + cr.width / 2) - (sr.left + sr.width / 2);
      if (Math.abs(delta) > 4) scroller.scrollLeft += delta;
    });
  }
  return head + chips + (cur.id === "overview" ? hsMapHTML(topics, meta) : "") + hsTopicHTML(cur, idx, topics, meta, L);
}
