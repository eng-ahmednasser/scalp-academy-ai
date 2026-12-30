/* =========================================================
   Hyper Scalping Guide — English content (v3.2)
   Parallel to hyperscalp_ar.js: same ids, same order, same array lengths.
   Self-contained tutorial content written for the learner (not a description
   of an external source). Optional reference at the end of each page:
   https://youtu.be/zkZxN4iY__8
   The "Recommended screen layout" topic is a standalone practical setup (schematic).
   Educational content only; not financial advice.
   ========================================================= */

const HS_META_EN = {
  moduleId: "m13",
  icon: "⚡",
  color: "#ffb454",
  moduleTitle: "Hyper Scalping Strategy — Practical Guide",
  moduleDesc: "A complete hands-on module for learning hyper scalping: the core idea, stock selection, timing, the chart, Level 2, the tape, the three confirmations, entries and exits, halts, risk, common mistakes, discipline, the screen layout, and the recap — each topic as its own lesson.",
  guideTitle: "Hyper Scalping Guide",
  guidePill: "⚡ Hyper Scalping guide — one lesson per topic",
  guideLead: "A complete, practical guide to learning hyper scalping step by step: from stock selection and reading the chart, Level 2 and the time & sales tape, to entries, exits, risk management and discipline. Every topic is one page with the rules, numbers, examples and a checklist. Educational content only — not a buy/sell recommendation.",
  lessonTitle: "Hyper Scalping Strategy — Full Lesson",
  refTitle: "Optional video reference: “Summary of the HYPER SCALPING strategy in US stocks” — Ahmed Khaled's channel (Ahmed Khaled, CMT, RG146), published 17 Dec 2026, 29:49.",
  refNote: "The content on this page is written and arranged as a self-contained tutorial; the video is included as an extra reference for watching only. Educational content only — not a buy/sell recommendation.",
  layoutNote: "An interactive schematic of the recommended Webull screen layout — tickers, prices and sizes are illustrative, not live data.",
  layoutLessonTitle: "🖥️ Recommended screen layout",
  layoutLessonText: "The recommended layout: watchlist on the left, 1-minute chart on top and 10-second chart below it in the centre, Level 2 order book on top and Time & Sales below it on the right, and the ticker/numbers card (price, change, volume, float) on the far right. Open “Hyper Scalping Guide” → “Screen layout” to see the full interactive schematic and what each zone is for.",
  topicsLabel: "Guide topics",
  mapTitle: "🗺️ Guide map — one page per topic",
  mapLead: "Click any card to open the full topic page with every rule, number, example, mistake and checklist.",
  numsTitle: "🔢 Numbers to remember",
  examplesTitle: "💡 Worked examples",
  redTitle: "🚫 Red lines — never do these",
  checkTitle: "✅ Quick checklist",
  takeTitle: "🧠 The takeaway in two lines",
  videoBtn: "Reference video ↗",
  moduleBtn: "Open the module in the learning path",
  lessonBtn: "Open the linked lesson",
  printBtn: "🖨️ Print this page",
  prevBtn: "Previous topic",
  nextBtn: "Next topic",
  homeTitle: "New in v3.2: Hyper Scalping Guide",
  homeText: "15 lessons, one page each: stock selection, timing, the chart, L2, the tape, the three confirmations, entries and exits, halts, risk, common mistakes, discipline, and the recommended screen layout — a complete step-by-step guide.",
  homeBtn: "Open the guide ⚡",
  layoutHintDefault: "Click any zone of the schematic (1–6) to see exactly what it is for.",
  layoutTitle: "🖥️ Recommended screen layout — Webull (schematic)",
  layoutBadge: "Suggested layout",
  schematic: "Schematic · illustrative data",
  prevShort: "Previous",
  nextShort: "Next"
};

/* Wireframe panel guide (parallel to HS_LAYOUT_AR) */
const HS_LAYOUT_EN = {
  title: "Recommended screen layout — how your eye should travel",
  lead: "An interactive schematic of the recommended Webull screen layout. Click any numbered zone (①–⑥) or any card inside it to read what it is for, what to look at and the common mistake.",
  path: ["① Who deserves attention?", "② What happened?", "③ When exactly?", "④ What may happen?", "⑤ What is happening now?", "⑥ Do the numbers qualify?"],
  pathTitle: "Eye path",
  detailTitle: "What this zone is for",
  readLabel: "What to look at",
  mistakeLabel: "Common mistake",
  sampleCols: { sym: "Ticker", price: "Last", chg: "Chg%", vol: "Volume", rvol: "RVOL" },
  bookLabels: { asks: "Ask · offers", bids: "Bid · buyers", wall: "WALL", floor: "FLOOR", mid: "4.43 × 4.45 · spread 2¢" },
  tapeLabels: { time: "Time", price: "Price", size: "Size", fat: "fat print" },
  quoteLabels: { last: "Last", chg: "Change", after: "After hours", vol: "Volume", avgVol: "Avg volume", rvol: "RVOL", fl: "Float", range: "Day range", news: "News" },
  panels: {
    watch: {
      n: "①", title: "Watchlist", sub: "Left column · filtered tickers",
      role: "The shortlist: only stocks that already passed the five selection filters.",
      read: ["Ticker, price, % change, volume, RVOL, float and a news flag for each name.", "Keep 5–8 names at most; click a row to load it into every other panel.", "An alert or a name on this list means “watch it” — never “buy it”."],
      mistake: "A watchlist crammed with dozens of tickers: your attention splits before the session even starts."
    },
    chart1m: {
      n: "②", title: "1-minute chart", sub: "Centre, top · structure & levels",
      role: "Tells you what has happened: the levels, the trend and which side the stock is on.",
      read: ["Only four lines: VWAP, EMA9, EMA21 and EMA200.", "Mark the pre-market high, HOD/LOD, round numbers and nearby 4H/15m resistance.", "Price above VWAP and EMA9, on the front side = you may look for trades."],
      mistake: "A cluttered chart with ten indicators: it hides the levels that actually matter."
    },
    chart10s: {
      n: "③", title: "10-second chart", sub: "Centre, bottom · timing",
      role: "Tells you when exactly to act: break → retest → hold → entry, and fast exits.",
      read: ["Same ticker as the 1m chart, with EMA9 (and VWAP if available).", "Use it to time the entry a few cents above the retested level.", "Micro pullbacks and the first crack in EMA9 show up here first."],
      mistake: "Trading from the 10s chart alone without checking the 1m/4H levels above it."
    },
    l2: {
      n: "④", title: "Level 2 · Order Book", sub: "Right column, top · intention",
      role: "Tells you what may happen next: who wants to buy and who wants to sell.",
      read: ["Bids on one side, asks on the other; the top line is the top of book.", "Look for a strong floor of bids beneath the price and any big ask wall above it.", "Rising bids and shrinking ask sizes = buyers are taking control."],
      mistake: "Reading the ask side only — focus on the bid side."
    },
    ts: {
      n: "⑤", title: "Time & Sales", sub: "Right column, bottom · truth",
      role: "Tells you what is actually happening right now — who is impatient.",
      read: ["Green prints = buyers lifting the ask; red prints = sellers hitting the bid.", "Fast tape with big green prints in the thousands = urgent buyers.", "Many prints at one fixed price with no visible L2 size = hidden seller."],
      mistake: "Watching every single print instead of the speed and the size of the prints."
    },
    quote: {
      n: "⑥", title: "Quote & stats card", sub: "Far right · do the numbers qualify?",
      role: "A quick filter check: does this ticker still meet the selection rules?",
      read: ["Price $2–$15, change %, after-hours price.", "Volume vs average volume, RVOL ≥ 5×, float ideally 1–3M.", "Day high/low and the news flag."],
      mistake: "Buying without checking float and volume — the two things that decide whether you can exit."
    }
  }
};

const HS_TOPICS_EN = [
  /* ---------------- 1: overview ---------------- */
  {
    id: "overview", icon: "🗺️", minutes: 4,
    title: "Strategy map: 3 tools, one decision",
    short: "Strategy map",
    tag: "The core idea",
    level: "Beginner",
    intro: "Hyper scalping is a very fast scalping style: a very short trade to capture a small piece of a violent move in one stock. The decision does not come from the chart alone — it comes from three sources together: the chart + Level 2 + the Time & Sales tape.",
    numbers: [
      { k: "Typical trade length", v: "5 seconds – 4 minutes" },
      { k: "Allowed outcomes", v: "Only 3 outcomes" },
      { k: "Decision tools", v: "3 screens together" },
      { k: "Entry rule", v: "Break → retest → hold → enter" },
      { k: "Max daily loss", v: "3% of the account" }
    ],
    sections: [
      { h: "The idea in two lines", ic: "⚡", items: [
        "A hyper-scalper enters and exits extremely fast: the trade lasts from 5 seconds up to 4 minutes, rarely longer — and if it does, the stock is still strong.",
        "The goal is not to catch the whole move; it is to capture a small piece of a stock that is moving violently.",
        "Every trade must end in one of three outcomes: a big win, a small win, or a tiny loss / breakeven (a couple of cents).",
        "A big loss is not part of the plan at all — if it happens, a rule was broken."
      ]},
      { h: "The trio the decision is built on", ic: "🧩", items: [
        "The chart tells you what has happened — levels and direction.",
        "Level 2 tells you what may happen — the intentions of buyers and sellers.",
        "Time & Sales tells you what is happening right now — who is actually impatient.",
        "The decision never comes from the chart alone or L2 alone — it comes from all three together."
      ]},
      { h: "The three allowed outcomes", ic: "🎯", items: [
        "A big win: the stock moves fast in your direction and gives you more than expected.",
        "A small win: you exit with part of the move or at the first target — a perfectly respectable win.",
        "A tiny loss or breakeven: two or three cents, or an exit at your entry price. Anything bigger means you stepped outside the rules.",
        "The rule: accept a small loss quickly, and never let a small losing trade turn into a big one."
      ]},
      { h: "How to use this guide", ic: "🧭", items: [
        "The “Hyper Scalping Guide” page has 15 topics, each on a full page: numbers + rules + examples + red lines + checklist + takeaway.",
        "The same topics are lessons inside module m13 in the Learning Path — open a lesson, answer the quick check and earn XP.",
        "The “Screen layout” topic is a practical Webull setup with an interactive schematic showing every zone and its job.",
        "The content is self-contained and educational; an optional reference video sits at the bottom of each page if you want to watch the explanation."
      ]}
    ],
    examples: [],
    warns: [
      "Never buy a running green candle — one of the biggest traps in scalping.",
      "Never make a decision from the chart alone; the trio has to agree.",
      "Educational content only — not a recommendation to buy or sell any stock."
    ],
    checklist: [
      "I understand a trade lasts seconds to minutes and I don't need to catch the whole move.",
      "I memorised the three outcomes: big win / small win / tiny loss or breakeven.",
      "I understand the decision = chart + L2 + Time & Sales.",
      "I know the 15 guide topics are the same as the m13 module lessons."
    ],
    takeaway: "Hyper scalping = a small piece of a big move, only three possible outcomes, and a decision from three tools together. Any big loss means a rule was broken."
  },

  /* ---------------- 2: pick ---------------- */
  {
    id: "pick", icon: "🎯", minutes: 6,
    title: "Stock selection: 5 filters + float and filings",
    short: "Stock selection",
    tag: "Stock selection",
    level: "Beginner",
    intro: "Stock selection matters more than your execution skill. Pick the wrong stock and no amount of skill will save you. The five filters are: price, float, volume + RVOL, spread, and news — followed by a check on offering filings and how you treat alerts.",
    numbers: [
      { k: "Preferred price range", v: "$2 – $15" },
      { k: "Ideal float", v: "1 – 3 million shares" },
      { k: "Minimum daily volume", v: "1,000,000 shares" },
      { k: "Required RVOL", v: "5× or more" },
      { k: "Spread", v: "≤ 5¢ (best 1–3¢)" }
    ],
    sections: [
      { h: "The five selection filters", ic: "🎯", items: [
        "1) Price: $2 to $15. Below $2 the order book becomes hard to read; above $15 the spread widens and spikes turn violent.",
        "2) Float: shares available to trade. The smaller it is, the faster the stock moves. Best is 1–3 million; below 1 million means trading a smaller size because the swings are violent. You can trade a 46-million-float stock, but it is harder and you must exit faster.",
        "3) Volume: the stock must trade at least 1 million shares a day, and today's volume must be at least 5× its usual volume (RVOL ≥ 5×). A stock with only 43K volume? Avoid it.",
        "4) Spread: 5 cents or less, ideally 1 to 3 cents. Example: Bid 4.10 and Ask 4.12 → a 2-cent spread.",
        "5) News: a stock moving with no news is treated with caution. Real news means M&A, FDA approval, a patent, or a large partnership."
      ]},
      { h: "Offering filings: S-1 / S-3 / 424B", ic: "📄", items: [
        "If a company has filed S-1, S-3 or 424B papers, it is usually raising money and new shares may be sold.",
        "In that case, get in and out quickly and never hold the stock — new supply can cap any rally.",
        "This matches module m9 (microstructure), which covers dilution, ATM offerings and 424B5 in detail."
      ]},
      { h: "Scanner alerts", ic: "🔔", items: [
        "An alert on a stock means it is worth watching — not that you should buy it.",
        "Open the chart and wait for a clear setup, then look for the entry point."
      ]},
      { h: "How this differs from general rules", ic: "🔁", items: [
        "Some general lessons say $2–$20 and float under 10–20 million; the filter here is tighter and more precise: $2–$15 and ideally 1–3 million float.",
        "This filter adds an explicit minimum volume (≥ 1M shares/day) next to RVOL ≥ 5×, and a spread limit (≤ 5¢).",
        "Float below 1M or above 3M is not forbidden — but adjust your size and exit speed to the liquidity."
      ]}
    ],
    examples: [],
    warns: [
      "Below $2 or above $15 = outside the preferred range.",
      "Spread wider than 5 cents = do not trade it.",
      "Thin volume (like 43K shares) or RVOL below 5× = avoid it.",
      "No real news, or a move with no reason = extreme caution.",
      "S-1 / S-3 / 424B = in and out fast, never hold the stock."
    ],
    checklist: [
      "Price between $2 and $15?",
      "Float is small (ideally 1–3 million)? Below 1M, did I cut my size?",
      "Daily volume ≥ 1M shares and RVOL ≥ 5×?",
      "Spread ≤ 5 cents (best 1–3)?",
      "Real fresh news (M&A / FDA / patent / partnership)?",
      "Did I check S-1 / S-3 / 424B filings?",
      "Do I understand an alert means “watch”, not “buy”?"
    ],
    takeaway: "Stock selection matters more than skill: price $2–$15, float 1–3M (smaller float → smaller size), volume ≥ 1M and RVOL ≥ 5×, spread ≤ 5¢, and real news — and an alert is a call to watch, not an order to buy."
  },

  /* ---------------- 3: timing ---------------- */
  {
    id: "timing", icon: "🕒", minutes: 5,
    title: "Timing: when to trade and when to stay out",
    short: "Timing",
    tag: "Timing",
    level: "Beginner",
    intro: "Every hour of the day has a different personality. All times here are New York time. The best trading window is 8:00 to 10:30 am, staying away from the minutes right around the open.",
    numbers: [
      { k: "Before 7:00 am", v: "Dead market — no trading for beginners" },
      { k: "7:00 – 9:30 am", v: "Pre-market" },
      { k: "Trading day start", v: "~8:00 am" },
      { k: "Avoid", v: "First 2–3 min after 9:30 + 3 min before it" },
      { k: "Market calms", v: "After 10:15 – 10:30" },
      { k: "After-hours", v: "After 4:00 pm — important" },
      { k: "Best window", v: "8:00 – 10:30 am" }
    ],
    sections: [
      { h: "The timeline in detail (New York)", ic: "🕒", items: [
        "From dawn to 7:00 am: moves can be fast but liquidity is thin; “before seven the world is dead” and beginners should not trade it at all.",
        "7:00 – 9:30 am (pre-market): most news drops here, and the pre-market high becomes a key level.",
        "9:30 am open: the first two or three minutes bring heavy profit-taking — do not enter there. Also stay out of the three minutes before the open (the Common Mistakes topic has a loss from exactly that).",
        "After 10:15 – 10:30: the market calms down. If no new stock is moving, it is best to stop.",
        "After 4:00 pm (after-hours): very important, because many people trade after work and heavily shorted stocks can make big moves.",
        "Best time: 8:00 to 10:30 am — and avoid the minutes around 9:30."
      ]},
      { h: "How to convert it to Cairo time", ic: "🌍", items: [
        "In winter New York is 7 hours behind Cairo: 8:00 am NY = 3:00 pm Cairo, 9:30 am = 4:30 pm, 4:00 pm = 11:00 pm.",
        "In summer the difference is 6 hours (as handled by the app's clock): 9:30 am NY = 3:30 pm Cairo. Always anchor your analysis to New York time.",
        "The same idea is in the market-hours lesson (m1l2); also keep the before-7:00 and after-4:00 windows on your radar."
      ]},
      { h: "Practical timing rules", ic: "⏱️", items: [
        "Don't open charts before 7:00 am except to prepare, and don't trade it.",
        "Mark the pre-market high as a horizontal line before the open.",
        "After 9:30 wait at least 2–3 minutes, and never place an order before 9:27.",
        "If 10:15–10:30 has passed and no new stock is moving, close the platform.",
        "After-hours (after 4:00 pm) needs extra care with liquidity, but it is where heavily shorted names move."
      ]}
    ],
    examples: [],
    warns: [
      "Trading before 7:00 am = thin liquidity and risk without a reason.",
      "Entering in the first 2–3 minutes after the open = strong profit-taking against you.",
      "Entering 3 minutes before the open = a flash-down open is possible (see the TIRG example in Common Mistakes).",
      "If the market is quiet and no new stock is moving — don't invent a trade."
    ],
    checklist: [
      "Is the time between 8:00 and 10:30 am New York?",
      "Am I outside the first 2–3 minutes after the open and the 3 minutes before it?",
      "Did I mark the pre-market high on the chart?",
      "Is a new stock moving, or is the market quiet with no opportunity?"
    ],
    takeaway: "The best window is 8:00–10:30 am New York time, and the pre-market high is a golden level. Stay away from before 7:00 and the minutes around 9:30, and if it's quiet after 10:30 with nothing new — stop."
  },

  /* ---------------- 4: chart ---------------- */
  {
    id: "chart", icon: "📈", minutes: 5,
    title: "The chart: 4 timeframes, 4 lines, and the front side",
    short: "The chart",
    tag: "Analysis",
    level: "Core",
    intro: "The chart has one job: finding the important levels. Use only 4 timeframes, from big to small, and only 4 lines — plus the golden rule: if price is above VWAP and EMA9 you may trade, provided the stock is on the front side, not the back side.",
    numbers: [
      { k: "Timeframes", v: "4H · 15m · 1m · 5s/10s" },
      { k: "Lines", v: "VWAP · EMA9 · EMA21 · EMA200" },
      { k: "Condition to trade", v: "Price above VWAP and EMA9" },
      { k: "Halfway mark", v: "Front side / back side boundary" }
    ],
    sections: [
      { h: "The four timeframes", ic: "🔍", items: [
        "4-hour (4H): major overhead resistance, and where trapped buyers from higher up are sitting.",
        "15-minute (15m): is the stock on the positive or negative side? And where is the nearby resistance that could stop it?",
        "1-minute (1m): the main timeframe — levels come from it, and exit decisions are made on it.",
        "5 or 10 seconds (5s/10s): for the exact entry moment (and fast exits)."
      ]},
      { h: "The four lines", ic: "📏", items: [
        "VWAP: volume-weighted average price. Above it, buyers are in control.",
        "EMA9: 9-period exponential moving average — the most important exit line (break it and you are out).",
        "EMA21: “the last wall that holds” — a moving support a bit further than EMA9.",
        "EMA200: clearer on the higher timeframes (4H/15m); it shows the overall trend.",
        "The simple rule: price above VWAP and above EMA9 → you may trade. Below both → no buying."
      ]},
      { h: "Front side vs back side", ic: "⚖️", items: [
        "Picture a stock that ran from $1 to $10: as long as it stays above roughly $5 — i.e. it has not given back more than half the range from the high — it is on the front side and buyers are still in control.",
        "If it drops below $5 it has entered the back side, and trading there is forbidden.",
        "Why: every rally attempt meets trapped sellers from above who want out at any price, so they sell into it.",
        "Higher timeframes show which side you are on; the chart tells you what happened, while L2 tells you what could happen."
      ]},
      { h: "How to mark levels on the chart", ic: "✏️", items: [
        "Pre-market high, high of day (HOD), low of day (LOD), and whole-dollar numbers (like $5.00 and $6.00).",
        "Nearby 4H/15m resistance above price — it goes into the entry checklist.",
        "VWAP, EMA9 and EMA21 as dynamic support, plus the retest of any broken level.",
        "Don't pile on lines and drawings: 4 lines + the key levels only."
      ]}
    ],
    examples: [
      { h: "Worked example — front side / back side", x: "A stock ran from $1 to $10: above ~$5 it is still on the front side and buyers are in control; below $5 it is in the back side and trapped sellers overhead sell every rally." }
    ],
    warns: [
      "No trading on the back side.",
      "No trade if price is below both VWAP and EMA9.",
      "Don't clutter the chart with indicators — 4 lines only.",
      "A break of EMA9 or the previous 1-minute low = immediate exit reason (details in the exit topic)."
    ],
    checklist: [
      "Did I check 4H and 15m before dropping to 1m?",
      "Is the stock on the front side (above half the range from the high)?",
      "Is price above VWAP and above EMA9?",
      "Did I mark the nearest 4H/15m resistance and the pre-market high?",
      "Does my chart show only VWAP + EMA9 + EMA21 + EMA200?"
    ],
    takeaway: "4 timeframes from big to small, and only 4 lines. Price above VWAP and EMA9 on the front side = allowed to trade; below them or on the back side = no."
  },

  /* ---------------- 5: l2 ---------------- */
  {
    id: "l2", icon: "📊", minutes: 6,
    title: "Level 2: the floor, the wall and the hollow book",
    short: "Level 2 (L2)",
    tag: "Analysis",
    level: "Core",
    intro: "Level 2 is the heart of the method: it shows people's intentions — who wants to buy (Bid) and who wants to sell (Ask). Before any trade ask one question: “Are there enough buy orders beneath me to protect me?” — then look for the wall above and sell before it.",
    numbers: [
      { k: "Allowed spread", v: "≤ 5 cents" },
      { k: "Best Bid / lowest Ask", v: "Top of book" },
      { k: "Spread example", v: "4.10 × 4.12 = 2¢" },
      { k: "Wall example", v: "8,000 shares at 4.24" },
      { k: "Floor example", v: "6,000 shares at 4.00" }
    ],
    sections: [
      { h: "Reading the book", ic: "📖", items: [
        "The Bid side: people who want to buy — each line shows the price and the number of shares they want.",
        "The Ask side: people who want to sell — each line shows the price and the shares offered.",
        "The highest bid and lowest ask are the “top of book”. The gap between them is the spread; example: Bid 4.10 and Ask 4.12 → a 2-cent spread.",
        "Never touch a stock whose spread is wider than 5 cents."
      ]},
      { h: "The floor and the wall", ic: "🧱", items: [
        "A floor is a big cluster of buy orders below price — like 6,000 shares at 4.00. A nearby floor protects you and gives your stop meaning.",
        "A wall is a big sell offer above price — like 8,000 shares at 4.24. It can stop the rally.",
        "If you buy close to the wall, the distance to target is only a few cents — which is why you sell part of the position before the wall (selling in parts is called “sacrifices”).",
        "The wall above you is a partial target and a limit on greed, not an invitation to wait until it gets eaten."
      ]},
      { h: "Signs of buyer strength", ic: "🟢", items: [
        "Bids step up cent by cent — the buyer keeps raising the price he is willing to pay.",
        "The seller steps down and the spread narrows to a single cent.",
        "Ask sizes get eaten away, the wall disappears, and the first print goes through above it.",
        "A golden rule: “Don't care what he is offering at — care what he is bidding at.” Focus on the Bid side."
      ]},
      { h: "Danger signs: fake bounce, seller stepping down, hollow book", ic: "🔴", items: [
        "Fake bounce: price stalls at 4.41 while the nearest real bid is 4.37 — the real floor is far below, so the bounce is not real.",
        "Seller stepping down: every offer appears lower — 4.36, then 4.34, then 4.24 — that is a very strong seller; stay away.",
        "Hollow book: tiny bids under you (100–200 shares) and the first real bid far below — the downside is wide open, so exit and don't wait.",
        "If the book under you is hollow or the seller keeps lowering his price — exit immediately."
      ]}
    ],
    examples: [
      { h: "Worked example — seller stepping down (KABO)", x: "The seller showed up at 4.36, then 4.34, then 4.24 — each time offering lower. That is a very strong seller, and the right move is to stay away immediately." },
      { h: "Worked example — hollow book (CLRO)", x: "Entry at 5.92 and a partial sale at 6.00 when the heavy volume appeared. Looking at the bid side, only tiny size (100–200 shares) was there and the first real bid was far below. Exiting the rest at 5.95 for a small gain was better than waiting." }
    ],
    warns: [
      "Don't enter just because price is “holding” — first ask: are there real bids under me?",
      "A hollow book beneath you = fast drop possible; exit.",
      "A seller lowering his offer = strong seller; stay away.",
      "The wall above is not a target; sell before it.",
      "L2 can trick you — some sellers never show up there at all (see the tape topic)."
    ],
    checklist: [
      "Is the spread ≤ 5 cents?",
      "Is there a real floor / real bids close beneath me?",
      "Where is the nearest wall above, and what is my plan to sell before it?",
      "Are bids stepping up and the spread narrowing?",
      "Are the ask sizes being eaten?",
      "Is the book not hollow beneath me and the seller not stepping down?"
    ],
    takeaway: "L2 tells you what may happen: a nearby floor protects you, a wall above means sell before it, rising bids mean strength. A hollow book below or a seller stepping down = exit at once."
  },

  /* ---------------- 6: tape ---------------- */
  {
    id: "tape", icon: "⚡", minutes: 6,
    title: "The tape: footprints, the hidden seller and barbed wire",
    short: "Time & Sales (tape)",
    tag: "Analysis",
    level: "Core",
    intro: "Level 2 shows what people plan to do; Time & Sales shows what actually got executed. If L2 can trick you, the tape tells the truth — especially about the hidden seller who never appears in the book.",
    numbers: [
      { k: "Green print", v: "Urgent buy at the Ask" },
      { k: "Red print", v: "Urgent sell into the Bid" },
      { k: "Good sign", v: "Tape speeds up + big green prints" },
      { k: "Bad sign", v: "Heavy red prints in a row on the Bid" }
    ],
    sections: [
      { h: "How to read each print", ic: "🔤", items: [
        "Each line = one executed trade: time, price and size.",
        "A green print: someone bought from the seller at his asking price (lifted the Ask) — an impatient buyer.",
        "A red print: someone sold to the buyer at his bid price (hit the Bid) — an impatient seller.",
        "Best sign: the tape speeds up and big green prints in the thousands appear — “footprints” (fat prints). Worst sign: big red prints hitting the bid one after another — someone is dumping shares."
      ]},
      { h: "The hidden seller", ic: "🕵️", items: [
        "You see many prints at one exact price while price refuses to move, and no big size is visible on L2 at that price.",
        "It means someone is selling a large amount quietly (an iceberg order or a seller who doesn't show his hand) and refills whenever the size is used up.",
        "Example: lots of prints at 14.10 while price won't run — that is a hidden seller, and the right move is to exit at once.",
        "Rule: lots of prints at one price with price stuck = hidden seller → exit."
      ]},
      { h: "Barbed wire", ic: "🚧", items: [
        "A pattern the hidden seller creates on the chart: price is trapped in a tight range, and every test of the same number gets rejected with wicks above the candles.",
        "Rule: never trade inside that zone.",
        "Wait until a buyer can eat all of the seller's size and price breaks above it — then treat the break with the normal rules (break → retest → hold → entry)."
      ]},
      { h: "Volume while you wait", ic: "📶", items: [
        "A small dip on low volume → that is a rest, not real selling.",
        "A bounce on high volume → buyers are back.",
        "Volume alone is not enough; it must agree with L2 and the tape (see the three confirmations topic)."
      ]}
    ],
    examples: [
      { h: "Worked example — hidden seller (OMH)", x: "Entry at 14.04 as it bounced from 14.00. On the tape a huge number of prints appeared at 14.10 while price wasn't moving, with no big size visible on L2 at that price. That is a hidden seller — exit the whole position." },
      { h: "Worked example — selling on the bid (OMH)", x: "Entry at 15.34 and scale-outs at 15.80 and 15.90; then very large sizes were thrown at 15.60 (on the bid), so the rest was sold at 15.60." }
    ],
    warns: [
      "Many prints at one price with price stuck = hidden seller; exit.",
      "Heavy red prints in a row on the bid = distribution; don't stay in the stock.",
      "Never trade inside “barbed wire” — wait for the real break.",
      "The tape alone is not enough — read it with L2 and volume."
    ],
    checklist: [
      "Is the tape speeding up or slow?",
      "Are the green prints big and repeated?",
      "Is there heavy red on the bid?",
      "Many prints at a fixed price with price stuck? (if yes → hidden seller)",
      "Is price trapped in a range with wicks above? (if yes → barbed wire, stay away)"
    ],
    takeaway: "L2 is intention and the tape is truth. Big fast green = urgent buyer, big red on the bid = selling. Many prints at one fixed price = hidden seller, and barbed wire means: stay out until the real break."
  },

  /* ---------------- 7: confirm ---------------- */
  {
    id: "confirm", icon: "✅", minutes: 5,
    title: "The three confirmations and the entry checklist",
    short: "Three confirmations",
    tag: "Confirmation",
    level: "Intermediate",
    intro: "An ideal trade has no compromises. There are 3 signals with exactly equal weight; they all have to agree before entry, followed by a 7-point checklist you run in order. If one signal is missing → wait.",
    numbers: [
      { k: "Confirmations", v: "3 — equal weight" },
      { k: "Entry checklist", v: "7 points" },
      { k: "The rule", v: "One missing = wait" },
      { k: "Green light", v: "All three agree" }
    ],
    sections: [
      { h: "The three confirmations (equal weight)", ic: "🚦", items: [
        "1) Level 2: bids are bigger than asks and rising — not just big, but stepping up cent by cent.",
        "2) Tape: buying speeds up and big green prints are hitting (footprints).",
        "3) Volume: volume bars on the 5- or 10-second chart are visibly lengthening.",
        "All three carry exactly the same weight — none matters more than another. When all three agree the buyer is stronger than the seller → green light. If one is missing → wait."
      ]},
      { h: "Volume while you wait", ic: "📶", items: [
        "Price dips slightly on low volume → a rest, not real selling.",
        "Price bounces on high volume → buyers are back.",
        "High volume on the way down is what worries you; calm on a small pullback is normal."
      ]},
      { h: "The 7-point checklist in order", ic: "📋", items: [
        "1) Volume is good (unusual volume + RVOL ≥ 5×).",
        "2) The tape is running and people are buying with it (big and fast green).",
        "3) There are nearby bids beneath me (a floor protecting me) and no nearby wall ahead.",
        "4) 4-hour and 15-minute charts: is there nearby resistance that will stop me? (if yes, factor it into the target or wait).",
        "5) Am I near a round number like $2.00 or $2.50? Round numbers and whole dollars tend to act as resistance/walls — sell before them or wait for a clean break and hold.",
        "6) The spread is tight (≤ 5 cents, ideally 1–3).",
        "7) All three (L2 + tape + volume) agree? If any one doesn't → wait."
      ]}
    ],
    examples: [],
    warns: [
      "One missing confirmation = wait; no compromises.",
      "A pretty chart is not enough if L2 or the tape is weak.",
      "Heavy red on the bid cancels any green signal.",
      "Don't buy just because the stock “is moving” — all three must agree."
    ],
    checklist: [
      "L2: bids are bigger and stepping up?",
      "T&S: tape speeding up with big green prints?",
      "Volume: 5s/10s bars lengthening?",
      "A nearby floor beneath and no nearby wall above?",
      "4H/15m: no nearby resistance in the way?",
      "Did I account for nearby round numbers?",
      "Spread ≤ 5 cents and all three agree?"
    ],
    takeaway: "Green light = L2 + tape + volume all agree. If one is missing, wait. Then the 7-point checklist: volume, tape, floor, 4H/15m resistance, round number, spread, and the three agreeing."
  },

  /* ---------------- 8: entry ---------------- */
  {
    id: "entry", icon: "🎯", minutes: 6,
    title: "Entry: break → retest → hold → enter",
    short: "Entry rules",
    tag: "Execution",
    level: "Intermediate",
    intro: "The golden rule: “I never enter on a breakout.” When a stock breaks a key level you do not buy the break — you wait for it to come back and test the level (retest), see it hold above with bids rising underneath, then enter a few cents above the level as it turns up. The stop is the level itself.",
    numbers: [
      { k: "Entry order", v: "Limit at Ask + 3¢" },
      { k: "The four words", v: "Break · retest · hold · enter" },
      { k: "First push", v: "8 out of 10 come back" },
      { k: "After a running candle", v: "Wait for 2–3 small candles" },
      { k: "The stop", v: "The level itself" }
    ],
    sections: [
      { h: "The golden rule: break → retest → hold → enter", ic: "🧱", items: [
        "Break: price pushes through an important level (resistance / high) on real volume and real prints.",
        "Retest: price comes back to test the level it broke — it doesn't have to touch it exactly; it may hold a bit above.",
        "Hold: it holds above the level while bids step up beneath it (resistance has turned into support).",
        "Entry: a few cents above the level as it turns back up.",
        "Stop: the level itself — if price falls back below it, the story did not happen; exit immediately."
      ]},
      { h: "Other entries in the same spirit", ic: "🔄", items: [
        "Pullback to EMA9: the stock is trending up, dips to the line on low volume and bounces on high volume — enter on the bounce with a stop below the line/low.",
        "Micro pullback on the 5-second chart: a tiny pause after a push, then it turns up again.",
        "Right side: never buy while the stock is still falling. Wait until it turns up above EMA9 and breaks the pre-market high — ideally after 10:00 am and with a hold and volume."
      ]},
      { h: "Forbidden entries", ic: "🚫", items: [
        "No entry on the first push: 8 out of 10 come straight back.",
        "No entry while a green candle is running: wait for two or three small candles so you know where your stop is. “Enter a little late, but know your stop.”",
        "Never add to a losing trade (no averaging down).",
        "Never buy right before a halt — even when the trade works, the risk is very high (WSXT example).",
        "Never buy in the minutes before the open (see the TIRG example in Common Mistakes)."
      ]},
      { h: "How to place the entry order", ic: "🧾", items: [
        "A Limit order at the Ask + 3 cents so it fills immediately.",
        "If it doesn't fill: cancel it and never chase the stock.",
        "Common mistake: placing the order at the Bid instead of the Ask — it never fills and the whole run can pass you by. “The problem is buying at the Bid.”",
        "If you get a bad fill: exit at your entry price immediately without thinking."
      ]}
    ],
    examples: [
      { h: "Worked example — XHG (break, retest, hold)", x: "The stock was below resistance at 4.44. Big green prints hit the tape and it broke 4.44 — no entry yet; you need to see whether it holds above. The stock came back and tested at 4.50 and turned up; only then do you enter at 4.59. As soon as it broke the high of day, part is sold at 4.69 and the rest is closed when it comes back — the whole trade lasted 16 seconds." },
      { h: "Worked example — TIRG (resistance turned support)", x: "There was resistance between 3.43 and 3.53. The stock broke it, came back to it and held — resistance turned support — so the entry is at 3.65 and sales run up to 3.81." }
    ],
    warns: [
      "Never enter on the breakout itself — wait for the retest and hold.",
      "Never enter on the first push or behind a running green candle.",
      "Never buy at the Bid — Limit at Ask + 3¢; if it doesn't fill, cancel it.",
      "Never add to a loser, and never buy right before a halt.",
      "A bad fill = immediate exit at your entry price."
    ],
    checklist: [
      "Has the stock broken a clear level and then come back to test it?",
      "Did it hold above the level with bids stepping up underneath?",
      "Am I entering on a turn up, not on the break itself?",
      "Do I know my stop (the level) before placing the order?",
      "Is the order a Limit at Ask + 3¢ — and will I cancel it if unfilled?",
      "Am I avoiding running candles and first pushes?"
    ],
    takeaway: "“I never enter on a breakout”: break → retest → hold → enter, with the stop at the level. Place a Limit at Ask + 3¢; if it doesn't fill, cancel it and don't chase."
  },

  /* ---------------- 9: exit ---------------- */
  {
    id: "exit", icon: "🪜", minutes: 6,
    title: "Exit: the sacrifices, the 1-minute low, and EMA9",
    short: "Exit rules",
    tag: "Execution",
    level: "Intermediate",
    intro: "“A good entry alone makes no money — the money is made on the exit.” Never sell everything at once: scale out on the way up, calling each partial sale a “sacrifice” to secure the trade. And if the story fails or the 1-minute low / EMA9 breaks — full exit immediately.",
    numbers: [
      { k: "Scaling out", v: "10% – 25% per slice" },
      { k: "Where to sell", v: "Round numbers / before a wall" },
      { k: "Wall rule", v: "Sell before it (wall 4.72 → sell 4.69)" },
      { k: "XHG speed", v: "7 sales in 36 seconds" },
      { k: "Full-exit reasons", v: "3 main reasons" }
    ],
    sections: [
      { h: "Scaling out — the “sacrifices”", ic: "🪜", items: [
        "Don't dump the whole position at once; sell into strength to lock in profit.",
        "Whenever price reaches a round number (half dollar or whole dollar) or approaches an ask wall → sell 10% to 25% of the position.",
        "Before the wall: the rule is to sell a cent before it — example: wall at 4.72 → sell at 4.69.",
        "If the last slice loses 6 cents, the trade as a whole is still green because most of the position was sold at a profit earlier."
      ]},
      { h: "Full exit — the three main reasons", ic: "🛑", items: [
        "1) Price breaks the low of the previous 1-minute candle.",
        "2) Price breaks the EMA9 line — whichever comes first.",
        "3) Price falls back below a level it had broken (a failed break) — that level is your profit-protection line.",
        "Key rule: “As long as nothing gives you a reason to exit, don't exit” — don't leave out of boredom or fear."
      ]},
      { h: "Immediate exit without thinking", ic: "⚡", items: [
        "The story fails: you were waiting for a break and hold and it didn't happen (OMH example).",
        "A hidden seller appears or big size gets thrown at the bid.",
        "The stock stalls for more than 2–3 minutes — a long stall often comes before a flash.",
        "Bounces from the same support get weaker each time.",
        "The book beneath you is hollow.",
        "Use the Close button, not Sell, so you never open a short by mistake — and exit immediately so a flash can't trap you."
      ]}
    ],
    examples: [
      { h: "Worked example — fast scaling (XHG)", x: "Entry at 4.21 and 7 sales in 36 seconds: 4.29, 4.42, 4.49… and when the stock came back down the rest was closed — a whole trade under a minute, all scale-outs." },
      { h: "Worked example — let the winner run (OMH)", x: "Entry at 15.34, and the rule: as long as no big size is thrown at the bid, stay. Sales near 16.20, 16.40 and 16.50 as it approached the 17.00 resistance from the start of the day." },
      { h: "Worked example — the story failed (OMH)", x: "Entry at 5.42 expecting a break and hold above 5.50 — it didn't happen. Half sold at 5.50 and the rest at 5.42 (breakeven), then out." }
    ],
    warns: [
      "Break of the previous 1-minute low or EMA9 = full exit; whichever comes first.",
      "Falling below a broken level = failed break; that level protects your profit.",
      "Hidden seller / heavy size on the bid / hollow book below = immediate exit.",
      "A 2–3 minute stall or weaker bounces from the same support = exit.",
      "Use Close not Sell, and don't exit without a reason — but when the reason is there, don't wait."
    ],
    checklist: [
      "Did I set my scale-out prices (round numbers / before the wall) before entering?",
      "Did I sell 10–25% at the first target / round number?",
      "1-minute candle low or EMA9 broken? → full exit",
      "Price fell below the broken level? → full exit",
      "Story failed / hidden seller / hollow book? → immediate exit",
      "Am I using Close, not Sell?"
    ],
    takeaway: "The money is made on the exit: scale out 10–25% at round numbers and before a wall, and exit fully if the 1-minute candle low or EMA9 breaks, the broken level fails, or the story fails."
  },

  /* ---------------- 10: halt ---------------- */
  {
    id: "halt", icon: "⏸️", minutes: 5,
    title: "Halt-up: a clear plan, not a gamble",
    short: "Halts",
    tag: "Trade management",
    level: "Advanced",
    intro: "When a stock moves violently and the exchange pauses trading for a while, that's a halt. If it halts while going up it's a “halt-up” and it can be the biggest gain of the day — but it has its own rules. The idea: secure first, leave a small runner, and treat the halt price as your protection line.",
    numbers: [
      { k: "On the reopen", v: "Sell half immediately" },
      { k: "The runner", v: "Keep a quarter" },
      { k: "Protection line", v: "The halt price itself" },
      { k: "First second after reopen", v: "No new entry" }
    ],
    sections: [
      { h: "The halt-up plan, step by step", ic: "⏸️", items: [
        "If you hold a small size into the halt: you can hold through it — a small position you can afford to carry through the halt without stress.",
        "The moment it reopens: sell half immediately, even if you leave money on the table — “it is totally fine to secure something.”",
        "Leave a quarter (or a small slice) as a runner as long as no seller appears — the stock may halt again.",
        "The halt price is the reference / protection line: if price drops below it, dump the rest."
      ]},
      { h: "Mistakes to avoid", ic: "🚫", items: [
        "Never buy right before a halt — even when the trade works, the risk is very high (WSXT example).",
        "Never enter a new trade in the first second after the reopen — wait for it to settle and for the picture to clear.",
        "Don't let greed keep everything for the runner: half is secured immediately and only the quarter gambles on more."
      ]}
    ],
    examples: [
      { h: "Worked example — GME", x: "Entry at 5.11 after it broke $5 with a small size. The stock halted; on the reopen part was sold, then more at 5.55 and 5.77, with the halt level as profit protection." },
      { h: "Worked example — WSXT (the biggest trade and the riskiest)", x: "After the first halt reopened, half was sold immediately at 7.80 and a quarter kept; the stock halted a second time and that quarter was sold above 8.00. But buying at 5.12 right before the halt was very dangerous, and entering in the first second after the reopen was also a mistake (see OMH in Common Mistakes)." }
    ],
    warns: [
      "No buying right before a halt.",
      "No new entry in the first second after the reopen (OMH lost 37 cents on that).",
      "If price drops below the halt level → dump the rest immediately.",
      "Don't leave the whole position to the runner — half is secured first."
    ],
    checklist: [
      "If I hold through a halt, is my size small in the first place?",
      "On the reopen: will I sell half immediately to secure the trade?",
      "Am I keeping a quarter runner only while no seller appears?",
      "Is the halt price my protection line — out below it immediately?",
      "Am I avoiding any new entry in the first second after the reopen?"
    ],
    takeaway: "A halt-up can be the biggest gain of the day if you have a plan: small size into the halt, sell half on the reopen to secure it, keep a quarter runner while no seller shows, and treat the halt price as the protection line — never buy in the first second after the reopen."
  },

  /* ---------------- 11: risk ---------------- */
  {
    id: "risk", icon: "🛡️", minutes: 6,
    title: "Risk: 3% a day and 1R per trade",
    short: "Risk management",
    tag: "Risk management",
    level: "Core",
    intro: "“Anyone can win a trade; what separates a professional is knowing how much they will lose before they enter.” Money management comes before any setup: a daily loss cap, a fixed risk per trade, position size from a formula, and limits on size, leverage and overnight holding.",
    numbers: [
      { k: "Max daily loss", v: "3% of the account" },
      { k: "Example: $1,000 account", v: "$30 per day" },
      { k: "R per trade (÷ 3 trades)", v: "$10 ≈ 1%" },
      { k: "Size formula", v: "Shares = R ÷ (entry − stop)" },
      { k: "Example: 10¢ stop", v: "$10 ÷ $0.10 = 100 shares" },
      { k: "Example: 20¢ stop", v: "$10 ÷ $0.20 = 50 shares" },
      { k: "Max position size", v: "≤ 20% of the account" },
      { k: "Max share count", v: "≤ 3,000 – 4,000 shares" }
    ],
    sections: [
      { h: "Max daily loss 3%", ic: "🛑", items: [
        "Maximum loss per day = 3% of the account. A $1,000 account → $30 a day.",
        "Hit that limit: close everything and walk away — the day is over.",
        "The $30 is split across 3 trades → each trade may lose only $10. That $10 is called R (one risk unit) ≈ 1% of the account.",
        "So risk per trade ≈ 1% of the account, with a 3% daily cap."
      ]},
      { h: "The position-size formula", ic: "🧮", items: [
        "Shares = R ÷ the distance between entry and stop.",
        "A 10-cent stop: $10 ÷ $0.10 = 100 shares.",
        "A 20-cent stop: $10 ÷ $0.20 = 50 shares.",
        "The wider the stop, the fewer shares — and the loss stays exactly the same.",
        "The stop: it can be a mental stop executed with a hotkey, allowing a couple of cents (2¢) of slippage because fills can be worse. For learners: a real stop order on the platform is safer and accounts for the same slippage idea."
      ]},
      { h: "Size and leverage caps", ic: "📏", items: [
        "A position should not exceed 20% of the account: if the stock drops 10%, you lose only 2% of the account.",
        "No more than 3,000 – 4,000 shares — beyond that, exiting gets hard.",
        "Both caps together: a $1,000 account → 20% = $200. A $5 stock → max 40 shares ($200 ÷ $5), even if the stop formula allowed 100. Take the smaller number."
      ]},
      { h: "Never-dos and going live", ic: "🚫", items: [
        "Never add to a losing trade.",
        "No margin and no leverage.",
        "Never hold a stock overnight (no overnight).",
        "Before any real account: demo for 6 weeks to 3 months.",
        "Then a live account with only 4 stocks, scaling up gradually."
      ]},
      { h: "Reconciling with the app's numbers", ic: "🔁", items: [
        "Earlier modules suggest learners risk 0.25% – 0.75% per trade with a 2% – 3% daily cap.",
        "The model here: 1% per trade and 3% as the absolute daily cap (split across 3 trades).",
        "As a beginner: use the smaller number (0.25% – 0.5%) until your discipline is proven on demo — the same spirit as “demo 6 weeks–3 months, then 4 stocks live”."
      ]}
    ],
    examples: [
      { h: "$1,000 account — all the numbers", x: "Daily cap 3% = $30. Split across 3 trades = $10 per trade (1R ≈ 1%). A $5 stock with a 10-cent stop: the formula says 100 shares, but the 20%-of-account cap = $200 = only 40 shares. If the stock drops 10 cents you lose only $4; if it drops 10% (50 cents) you lose $20 = 2% of the account." }
    ],
    warns: [
      "Hit 3% daily loss → close and walk away.",
      "No adding to losers, no margin/leverage, no overnight.",
      "No position above 20% of the account or above 3,000–4,000 shares.",
      "No live account before 6 weeks–3 months of demo, and start live with only 4 stocks."
    ],
    checklist: [
      "Did I set today's R (e.g. 1% of the account)?",
      "Shares = R ÷ stop distance?",
      "Is the position ≤ 20% of the account and ≤ 3,000–4,000 shares?",
      "Did I allow at least 2¢ for slippage?",
      "No averaging down, no margin, no holding overnight?",
      "Do I still need 6 weeks–3 months of demo before going live?"
    ],
    takeaway: "3% max daily loss and 1R ≈ 1% per trade, split across 3 trades. Shares = R ÷ stop distance, capped at 20% of the account and 3,000–4,000 shares. Demo 6 weeks–3 months, then 4 live stocks and scale slowly."
  },

  /* ---------------- 12: mistakes ---------------- */
  {
    id: "mistakes", icon: "⚠️", minutes: 6,
    title: "4 common mistakes — each one broke a rule",
    short: "Common mistakes",
    tag: "Common mistakes",
    level: "Intermediate",
    intro: "Most big losses in scalping are not caused by the market, but by a rule being broken. These four mistakes repeat all the time, with real losses ranging from 10 to 37 cents. The message: “When you lose, don't say the market was unfair — ask yourself: which rule did I break?”",
    numbers: [
      { k: "Number of mistakes", v: "4 common mistakes" },
      { k: "TIRG — break without hold", v: "≈ −30 cents" },
      { k: "OMH — first second after halt", v: "≈ −37 cents (the largest)" },
      { k: "TIRG — before the open", v: "−10 to −16 cents" },
      { k: "TGT — chasing the spike", v: "−10¢ then −20¢" }
    ],
    sections: [
      { h: "The four mistakes in brief", ic: "⚠️", items: [
        "1) Entering the break with no hold (TIRG): it broke 3.33, entry at 3.56, and the stock slid straight to 3.23 — about a 30-cent loss.",
        "2) Entering in the first moment after a halt reopen (OMH): it reopened, entry at 6.27, and it fell to 5.95 — the biggest loss (~37 cents).",
        "3) Entering minutes before the open (TIRG): entry at 2.73 at 9:27 am; the stock dropped and the loss was 10–16 cents.",
        "4) Chasing a stock after a big spike (TGT): it ran from 3.32 to 3.63, entry at 3.65 and a 10-cent loss, then straight back in and another 20 cents lost."
      ]},
      { h: "The rule broken in each mistake", ic: "🔁", items: [
        "TIRG (the break): a seller was sitting above the level and slammed the offer — applying “break → retest → hold → enter” would have kept you out.",
        "OMH (the halt): the plan says wait after the reopen; buying in the first second was a bad-looking move — it needed to reclaim and hold above 6.00 first.",
        "TIRG (pre-open): in the last 3 minutes before the open a stock can flash down; prevention is simply not trading that window.",
        "TGT (chasing): that is pure FOMO; after a 10-cent loss the instant re-entry was revenge on the market — another 20 cents gone."
      ]}
    ],
    examples: [
      { h: "1) TIRG — a break with no hold", x: "Broke 3.33 and entered straight away at 3.56; the stock dropped and the exit was at 3.23 for about −30 cents. The right move was to wait for it to hold above: someone was sitting above and hitting the offer; with break/retest/hold there would have been no entry." },
      { h: "2) OMH — the first second after a halt", x: "The stock reopened from a halt and the entry was at 6.27, then the exit at 5.95 — the biggest loss (~37 cents). The print looked bad; it needed to go above 6.00 again and hold." },
      { h: "3) TIRG — before the open", x: "Entry at 2.73 at 9:27 am (3 minutes before the open) and a loss of 10–16 cents. It's dangerous to enter with 3 minutes left — it can open with a flash down." },
      { h: "4) TGT — chasing a spike", x: "The stock spiked from 3.32 to 3.63; entry at 3.65 and a 10-cent loss, then an immediate re-entry and another 20 cents lost. That is FOMO twice: entering after a big spike, and re-entering for revenge." }
    ],
    warns: [
      "Don't say “the market was unfair” — ask: which rule did I break?",
      "Don't repeat the same mistake right away: after a loss, no instant re-entry.",
      "A break with no hold is a trap; wait for the retest and hold.",
      "3 minutes before the open and the first second after a halt are no-trade zones."
    ],
    checklist: [
      "If I lost: did I write the mistake in my journal and link it to the broken rule?",
      "Did I stop after the loss instead of taking revenge?",
      "Review: was my entry on a raw breakout?",
      "Review: was my entry close to the open / a halt?",
      "Review: was I chasing a big candle / spike?"
    ],
    takeaway: "Every big loss was a broken rule: a break without hold (−30¢), entering in the first second after a halt (−37¢), entering before the open (−10 to −16¢), and chasing a spike (−10 then −20¢). Ask about the rule, not the market."
  },

  /* ---------------- 13: discipline ---------------- */
  {
    id: "discipline", icon: "🧘", minutes: 5,
    title: "Discipline: the rules that protect your money from you",
    short: "Discipline",
    tag: "Discipline",
    level: "Core",
    intro: "The last topic and the most important: discipline. “The worst feeling is being up and closing down.” These rules are not theory — they protect the day's profit from euphoria, anger and boredom, and tell you when to stop and when to continue.",
    numbers: [
      { k: "Max trades per stock", v: "3 (the third usually loses)" },
      { k: "Stocks per day", v: "1–2 is enough" },
      { k: "Rest after two wins in a row", v: "~20 minutes" },
      { k: "Protect the day's profit", v: "Give back no more than ¼ – ⅓" },
      { k: "Example: $100", v: "Drops to $70 → close and leave" },
      { k: "Demo", v: "6 weeks – 3 months" },
      { k: "First live account", v: "Only 4 stocks" }
    ],
    sections: [
      { h: "The seven discipline rules", ic: "🧘", items: [
        "1) A maximum of 3 trades per stock — the third one usually loses.",
        "2) One or two stocks a day is enough — you don't have to catch everything.",
        "3) After two winning trades in a row: step away for about 20 minutes. Euphoria makes you think this stock is “the one” and give it all back.",
        "4) Protect the day's profit: don't give the market more than a quarter or a third of your gains. Made $100? Trade half size afterwards; if the $100 drops to $70, close and leave.",
        "5) If you exit a trade upset: do not re-enter — the next trade will be built on anger.",
        "6) If your day is good: finish early. “The market will have other stocks tomorrow.”",
        "7) Never short these stocks at all, and while in a trade do nothing else (no distractions)."
      ]},
      { h: "Why euphoria is more dangerous than a loss", ic: "🎭", items: [
        "After two quick wins the brain believes it “understands the market” and starts raising size and risk to catch up with the gains.",
        "The rule says: wait 20 minutes, then trade smaller — or close for the day.",
        "The same goes for anger: a revenge trade is about saving your ego, not about a setup."
      ]},
      { h: "From demo to live", ic: "🪜", items: [
        "Demo for 6 weeks to 3 months — no less, so discipline is tested on a big enough sample.",
        "Then a live account with only 4 stocks, scaling up one step at a time.",
        "No margin, no leverage, no overnight — and if you break a rule, go back to demo or cut size immediately."
      ]},
      { h: "How to practise it inside the app", ic: "🎮", items: [
        "Use the Trading Desk to practise discipline: attached stop, small size, no chasing.",
        "Review your journal after every session in the Stats Lab.",
        "Write IF-THEN rules: “If I win two trades in a row → close the platform for 20 minutes.”"
      ]}
    ],
    examples: [],
    warns: [
      "Never take more than 3 trades in the same stock.",
      "After two wins in a row: a 20-minute break is mandatory.",
      "Never give the market more than a quarter or a third of the day's profit.",
      "No entries after an upsetting exit, and no shorting these stocks.",
      "Don't trade distracted — one trade with full focus."
    ],
    checklist: [
      "Are my trades in this stock still under 3?",
      "Two wins in a row? → 20-minute break",
      "Is today's profit protected (giving back no more than ¼–⅓)?",
      "Exited upset? → no re-entry",
      "Good day? → finish early",
      "No shorting and zero distractions?"
    ],
    takeaway: "The worst feeling is being up and closing down. Max 3 trades per stock, 1–2 stocks a day, a 20-minute break after two wins, protect ¼–⅓ of the day's gain, and never trade angry, short these stocks, or multitask."
  },

  /* ---------------- 14: layout ---------------- */
  {
    id: "layout", icon: "🖥️", minutes: 5,
    title: "Recommended screen layout: Webull in 6 zones",
    short: "Screen layout",
    tag: "Screen setup",
    level: "Practical setup",
    visual: "layout",
    intro: "The recommended Webull screen layout for executing this method: the watchlist on the left, the 1-minute chart on top and the 10-second chart below it in the centre, the Level 2 order book on top and Time & Sales below it on the right, and the ticker/numbers card (price, change, volume, float) on the far right. The layout sends your eye down one path: who qualifies? → what happened? → what may happen? → what is happening right now? → do the numbers check out?",
    numbers: [
      { k: "Screen zones", v: "6 zones" },
      { k: "Charts", v: "2 — 1m on top + 10s below" },
      { k: "Lines on the 1m chart", v: "Only 4" },
      { k: "Decision tools", v: "3 tools on one screen" }
    ],
    sections: [
      { h: "The eye path: left to right", ic: "👁️", items: [
        "1) Watchlist (left): the stocks that passed the filters. Click a name and the chart, book, tape and stats switch to it. An alert here is a call to watch, not an order to buy.",
        "2) 1-minute chart (top centre): the big levels and the trend — VWAP, EMA9, EMA21, EMA200, the pre-market high, HOD and resistance.",
        "3) 10-second chart (bottom centre): entry and exit timing to the second — the break, retest, hold and micro pullbacks.",
        "4) Level 2 order book (top right): intention — a floor of bids beneath you and a wall of asks above that you sell before. Watch bids stepping up and ask sizes being eaten.",
        "5) Time & Sales (bottom right): truth — fast, big green prints mean urgent buyers; heavy red on the bid means selling; many prints at a fixed price mean a hidden seller.",
        "6) Quote & stats card (far right): price and change, after-hours, volume, average volume and float — so you can confirm at a glance that the stock still meets the selection filters."
      ]},
      { h: "Settings for each zone", ic: "⚙️", items: [
        "Watchlist: 5–8 names at most, with useful columns: ticker, price, % change, volume, RVOL, float, news flag. You don't need 50 tickers.",
        "1-minute chart: 1m with VWAP + EMA9 + EMA21 + EMA200 (or 200 on higher timeframes), plus horizontal lines for the pre-market high, HOD/LOD and nearby 4H/15m resistance.",
        "10-second chart: the same ticker, 10s candles with EMA9 (and VWAP if available) — for entries after the break/retest/hold and for a precise stop.",
        "Order book: show at least 5–8 levels, with size columns and a depth bar so floors and walls stand out. Don't rely on colour alone.",
        "Time & Sales: time + price + size, updating fast. Watch the pace and large (thousands) prints, not each individual line.",
        "Stats card: price, daily change, after-hours, daily volume and average volume, float, and high/low of day — these are the same inputs as the selection filters ($2–$15, float 1–3M, volume ≥ 1M, RVOL ≥ 5×)."
      ]},
      { h: "Rules for using the screen", ic: "🧭", items: [
        "One screen = one trade. Arrange it before the session and don't move panels while you are in a trade.",
        "Keep chart, book and tape next to each other — the decision comes from all three, never the chart alone.",
        "Don't pile on indicators: 4 lines plus key levels. Clutter slows decisions down.",
        "Ticket, quick Buy/Sell/Close buttons and hotkeys: use Close, not Sell, so you never open a short by mistake, and leave room for the ticket or keyboard shortcuts.",
        "Don't stare at live P&L while in a trade — focus on the book, the tape and the chart.",
        "Before the session: build the watchlist from the scanner, set alerts, and check the higher timeframes (4H/15m) before dropping to 1m."
      ]},
      { h: "Common layout mistakes", ic: "🚫", items: [
        "One chart on the whole screen: you can't see L2 and the tape together, so your decision is incomplete.",
        "A watchlist crammed with dozens of stocks: your attention splits; only the 2–4 best names deserve focus.",
        "L2 and T&S hidden in another tab or far from the chart — they must sit next to your eyes.",
        "Too many indicators and a cloud of lines: they bury the real levels and delay entries and exits.",
        "Watching your account and P&L instead of the tape: it makes you act out of fear and greed.",
        "Changing the layout every day: your eye needs a fixed place for each panel."
      ]}
    ],
    examples: [],
    warns: [
      "The schematic on this page is for illustration only — its tickers and numbers are examples.",
      "Tickers, prices and sizes in the schematic are not live data.",
      "A stock on the watchlist or an incoming alert means “watch”, not “buy”.",
      "A decision from a single panel is an incomplete decision."
    ],
    checklist: [
      "Small watchlist (5–8 names) with the essential filter columns?",
      "Two stacked charts for the same ticker: 1m on top + 10s below?",
      "Only 4 lines on the 1-minute chart (VWAP / EMA9 / EMA21 / EMA200)?",
      "L2 and T&S beside the chart on the right?",
      "Stats card visible (volume, average volume, float, after-hours)?",
      "Ticket / hotkeys ready and Close instead of Sell?",
      "No extra indicators and no sources of distraction?"
    ],
    takeaway: "Arrange your screen like this: watchlist left, 1m above 10s in the centre, L2 above T&S on the right, and the stats card on the far right. Your eye follows one path and your decision still comes from all three tools — and an alert is a call to watch, not to buy."
  },

  /* ---------------- 15: recap ---------------- */
  {
    id: "recap", icon: "🧠", minutes: 4,
    title: "Executive recap: from first ticker to final exit",
    short: "Executive recap",
    tag: "Recap",
    level: "Review",
    intro: "The whole picture in steps: pick a stock with real news, a small float and big volume; read the book, the tape and volume and wait for all three to agree; enter after a break, retest and hold; scale out and fully exit when the 1-minute low or EMA9 breaks or the story fails — size from R and protect the day's profit.",
    numbers: [
      { k: "Price", v: "$2 – $15" },
      { k: "Float", v: "1 – 3 million (ideal)" },
      { k: "Volume + RVOL", v: "≥ 1M + ≥ 5×" },
      { k: "Spread", v: "≤ 5¢ (best 1–3¢)" },
      { k: "Entry", v: "Break → retest → hold → enter" },
      { k: "Stop", v: "The level itself" },
      { k: "Daily loss", v: "≤ 3% (1R ≈ 1%)" },
      { k: "Trades", v: "≤ 3 per stock · 1–2 stocks/day" }
    ],
    sections: [
      { h: "The full flow in 9 steps", ic: "🧭", items: [
        "1) Stock selection: real news + small float (1–3M) + volume ≥ 1M and RVOL ≥ 5× + price $2–$15 + spread ≤ 5 cents. Check S-1/S-3/424B filings.",
        "2) Timing: best window 8:00–10:30 am New York — avoid before 7:00 and the minutes around the open.",
        "3) Chart: 4H/15m for trend and resistance, 1m for levels, 5s/10s for timing. Price above VWAP and EMA9, on the front side.",
        "4) Live reading: watch L2 (floor below, wall above, bids rising), the tape (big fast green) and volume (5s/10s bars lengthening) — wait for all three to agree.",
        "5) The 7-point checklist: volume, tape, nearby floor and no nearby wall, 4H/15m resistance, nearby round number, tight spread, the three agreeing.",
        "6) Entry: after break → retest → hold, with a Limit at Ask + 3¢ and the stop at the level. Unfilled? Cancel. Bad fill? Exit at entry.",
        "7) Management: scale out 10–25% at round numbers and before a wall; full exit if the 1-minute candle low or EMA9 breaks, the level fails, or the story fails.",
        "8) Size: R = 1% of the account (daily 3% ÷ 3 trades), shares = R ÷ stop distance, capped at 20% of the account and 3,000–4,000 shares.",
        "9) Discipline: max 3 trades per stock, 1–2 stocks a day, 20-minute rest after two wins, protect ¼–⅓ of the day's gain, demo 6 weeks–3 months then 4 live stocks."
      ]},
      { h: "Lines to remember", ic: "💬", items: [
        "“Stock selection is more important than your skill” — pick wrong and you'll struggle.",
        "“I never enter on a breakout” — break, retest, hold, enter.",
        "“Enter a little late, but know your stop” — don't chase a green candle.",
        "“Don't care what he is offering at — care what he is bidding at” — focus on the bid side.",
        "“The money is made on the exit” — scale out before round numbers and walls.",
        "“As long as nothing gives you a reason to exit, don't exit” — and when the reason is there, exit at once.",
        "“When you lose, don't say the market was unfair — ask: which rule did I break?”",
        "“The worst feeling is being up and closing down” — protect the day's profit."
      ]}
    ],
    examples: [],
    warns: [
      "A big loss is not in the plan — if it happens, a rule was broken.",
      "Don't buy a running green candle, the first push, right before a halt, or minutes before the open.",
      "No margin, no shorting, no overnight, no adding to losers.",
      "This content is educational only — the decision and responsibility are yours, and you always start on demo."
    ],
    checklist: [
      "Does the stock meet all five selection filters?",
      "Is the time inside the best window and away from the open?",
      "Chart: 4H/15m/1m + front side + above VWAP and EMA9?",
      "All three (L2 + tape + volume) agree and the 7-point checklist is complete?",
      "Did I enter after break/retest/hold with an Ask + 3¢ Limit and the level as stop?",
      "Exit plan (scale-out + full-exit reasons) and size from R ready?",
      "Day-profit protection and discipline rules applied?"
    ],
    takeaway: "Pick right → wait for the three to agree → enter after the break, retest and hold → scale out and exit when the 1-minute low or EMA9 breaks or the story fails → size from R and protect the day's profit. It's your call: chase every green candle, or wait, read, and enter when the numbers say the buyers are winning?"
  }
];

/* ---------------- Quick checks per topic (15) ---------------- */
const HS_CHECKS_EN = {
  overview: { q: "What is the right basis for a hyper-scalping decision?", options: ["The chart alone", "The chart + Level 2 + Time & Sales together", "The running green candle"], a: 1, why: "The chart tells you what happened, L2 tells you what may happen, and the tape tells you what is happening now — the decision comes from all three together." },
  pick: { q: "A $4 stock, 2M float, 2M volume, RVOL 7×, 2¢ spread, fresh partnership news. Your read?", options: ["It passes the selection filters and is worth watching", "Reject: price is below $15", "Reject: float is above 1 million"], a: 0, why: "All five filters are met: price $2–$15, float 1–3M, volume ≥ 1M and RVOL ≥ 5×, spread ≤ 5¢, and real news." },
  timing: { q: "The best trading window (New York time)?", options: ["Before 7:00 am", "8:00 to 10:30 am", "11:00 am to 1:00 pm"], a: 1, why: "The best window is 8:00–10:30 am, avoiding the minutes around the open." },
  chart: { q: "A stock ran from $1 to $10 and then pulled back to $4.80. Correct read?", options: ["Still on the front side — buying is allowed", "It is on the back side (below half the range from the high) — no trading", "Just a normal pullback"], a: 1, why: "Half the range is about $5; below it the stock is on the back side with trapped overhead sellers." },
  l2: { q: "Price stalls at 4.41 while the nearest real bid is 4.37. This bounce is…", options: ["Strong, because there are bids", "A fake bounce — the real floor is too far below", "An ask wall"], a: 1, why: "The nearest real bid is far below the current price, so buyers are not actually there." },
  tape: { q: "Lots of prints at 14.10 while price won't move, and no big L2 size visible at that price. This is…", options: ["Accumulation", "A hidden seller", "A breakout confirmation"], a: 1, why: "Many prints at a fixed price with no visible size = a hidden seller refilling; exit." },
  confirm: { q: "L2 is strong and the tape shows big green prints, but 10-second volume bars are not lengthening. What do you do?", options: ["Enter — two out of three is enough", "Wait — the three confirmations are equal and must agree", "Enter half size"], a: 1, why: "Any missing confirmation = wait; there are no compromises in the ideal trade." },
  entry: { q: "What is the correct entry sequence?", options: ["Break → enter immediately", "Break → retest → hold → enter above the level", "Buy at the Bid before the break"], a: 1, why: "“I never enter on a breakout”: wait for the retest, the hold and bids stepping up, with the stop at the level." },
  exit: { q: "Price breaks the low of the previous 1-minute candle or the EMA9. You…", options: ["Wait for it to come back", "Exit fully at once", "Add to the position"], a: 1, why: "A break of the previous 1-minute candle low or EMA9 — whichever comes first — is a full, immediate exit reason." },
  halt: { q: "A stock reopens after a halt-up. What is the first step in the plan?", options: ["Sell half immediately to secure the trade", "Buy more at once", "Leave everything to the runner"], a: 0, why: "On the reopen sell half at once even if it costs you money, keep a quarter runner while no seller appears." },
  risk: { q: "$1,000 account, R = $10, stop is 20 cents away. How many shares?", options: ["100 shares", "50 shares", "500 shares"], a: 1, why: "Shares = R ÷ stop distance = $10 ÷ $0.20 = 50 shares (also check the 20%-of-account cap)." },
  mistakes: { q: "The biggest loss in the examples (~37 cents) came from…", options: ["Entering in the first second after a halt reopen", "Entering after a break, retest and hold", "Exiting on an EMA9 break"], a: 0, why: "OMH: entered at 6.27 in the first moment after the halt reopen and exited at 5.95 — the largest loss." },
  discipline: { q: "You just won two trades in a row. Best move?", options: ["Increase size at once", "Rest for about 20 minutes (or finish for the day) — euphoria is starting", "Flip and short the stock"], a: 1, why: "After two winners in a row take ~20 minutes off; euphoria makes you give the gains back." },
  layout: { q: "In the recommended layout, where do Level 2 and Time & Sales sit?", options: ["On the right: L2 on top and T&S below it", "On the left instead of the watchlist", "In a separate tab far from the chart"], a: 0, why: "The recommended layout puts L2 on top and Time & Sales below it on the right, right beside the chart." },
  recap: { q: "Which best describes the full hyper-scalping flow?", options: ["Select → three confirmations agree → break/retest/hold → scale out and exit on a 1m/EMA9 break → size from R", "Buy any green candle → hold overnight", "Full-size entry on the breakout with no stop"], a: 0, why: "That is the complete flow put together in the Recap topic." }
};

/* ---------------- Module m13 quiz (8 questions) ---------------- */
const HS_QUIZ_EN = [
  { q: "Which stock deserves to be watched under the selection filters?", options: ["$12 stock, +4%, RVOL 1.2×, 50M float, no news", "$4 stock, +20%, RVOL 7×, 2M float, 2¢ spread, FDA news", "$0.80 stock, +70%, RVOL 10×, 2M float, social-media promotion"], a: 1, why: "Price $2–$15, float 1–3 million, RVOL ≥ 5×, spread ≤ 5¢ and real news." },
  { q: "$1,000 account with a 3% daily loss cap. If risk is split across 3 trades, R per trade = ?", options: ["$30", "$10", "$3"], a: 1, why: "3% of $1,000 = $30 a day ÷ 3 trades = $10 per trade (1R ≈ 1%)." },
  { q: "R = $10 and the stop is 10 cents away. The right size?", options: ["10 shares", "100 shares", "1,000 shares"], a: 1, why: "Shares = R ÷ stop distance = $10 ÷ $0.10 = 100 shares (subject to the 20% cap and 3,000–4,000 shares cap)." },
  { q: "The first push of a stock (8 out of 10 come back). The best action?", options: ["Enter at once before you miss it", "Wait for the break, retest and hold with bids stepping up", "Enter half size"], a: 1, why: "Entry comes after break → retest → hold, not on the first push." },
  { q: "How is the entry order placed?", options: ["Limit at Ask + 3 cents, cancelled if unfilled", "Market at any price", "Limit at the Bid and wait"], a: 0, why: "A Limit at Ask + 3¢ to get filled immediately; if unfilled, cancel and never chase. Buying at the Bid is a mistake." },
  { q: "You entered at $5 and it is now $5.50. What matches the “sacrifices” idea?", options: ["Sell the whole position at once", "Sell 10–25% at a round number / before a wall and secure the rest", "Add to the position because it is strong"], a: 1, why: "Scale out into strength at round numbers and before walls; no random adding." },
  { q: "A stock is in a halt-up and you hold a small size. When it reopens?", options: ["Sell half at once to secure it, keep a quarter runner, the halt price is the protection line", "Buy more in the first second", "Hold everything overnight"], a: 0, why: "The halt plan: sell half on the reopen, a quarter runner while no seller shows, exit below the halt price." },
  { q: "After two winning trades in a row, the rule says…", options: ["Increase size because you're hot", "Rest ~20 minutes and protect the day's profit (give back no more than ¼–⅓)", "Short the same stock"], a: 1, why: "Resting after two wins protects you from euphoria, and the day's profit is protected." }
];

/* ---------------- Hyper Scalping glossary (13 items, parallel to HS_GLOSSARY_AR) ---------------- */
const HS_GLOSSARY_CAT_EN = "Hyper Scalping";
const HS_GLOSSARY_EN_DEFS = [
  "A very fast scalping style: the trade lasts from 5 seconds to 4 minutes to capture a small piece of a violent move, with three possible outcomes (big win / small win / tiny loss or breakeven) and a calculated stop.",
  "When price is above half of the range measured from the high (less than a 50% retracement); buyers are still in control and buying is allowed.",
  "Below half of the range from the high; trapped buyers overhead sell into every rally, so it is not traded.",
  "A large cluster of buy orders (Bids) just below the price that protects the trade and gives the stop meaning.",
  "A large sell offer (Ask) above the price that can stop the rally; scale-outs are done just before it.",
  "Tiny Bid sizes beneath the price and the first real bid far below; the downside is wide open and the exit should be immediate.",
  "A large seller who is not visible on L2: many prints repeat at one fixed price without price moving, and the size is refilled whenever it gets eaten.",
  "A tight sideways pattern where price keeps getting rejected at the same number with repeated upper wicks because of a hidden seller; don't trade inside it until a buyer eats the seller and price breaks above.",
  "Large (thousands) prints on Time & Sales — especially fast green ones — showing urgent buyers.",
  "Deliberate partial selling (10–25% of the position) at round numbers and before walls to secure the trade; “the money is made on the exit”.",
  "The rush after two wins in a row that pushes you to raise size and risk; the cure is a ~20-minute break or closing for the day.",
  "A temporary exchange trading pause after a violent move up; the plan is to sell half on the reopen, keep a quarter runner, and treat the halt price as the protection line.",
  "A Limit buy order at the best Ask plus 3 cents to guarantee a fast fill; if it doesn't fill it is cancelled and the stock is not chased."
];
