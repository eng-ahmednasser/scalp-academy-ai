/* =========================================================
   English versions of every lesson figure (base + advanced)
   Same keys as LESSON_FIGURES / ADV_LESSON_FIGURES.
   ========================================================= */

const FIGS_EN = {
  sessions: {
    title: "US market sessions in Cairo winter time",
    html: `
      <svg class="fig-svg" viewBox="0 0 720 170" role="img" aria-label="US session timeline">
        <defs>
          <linearGradient id="gPreE" x1="0" x2="1"><stop offset="0" stop-color="#f5c451" stop-opacity=".85"/><stop offset="1" stop-color="#f5c451" stop-opacity=".45"/></linearGradient>
          <linearGradient id="gRegE" x1="0" x2="1"><stop offset="0" stop-color="#22e3a5"/><stop offset="1" stop-color="#2bb4ff"/></linearGradient>
        </defs>
        <rect x="20" y="64" width="680" height="46" rx="12" fill="rgba(255,255,255,.05)"/>
        <rect x="133" y="64" width="156" height="46" rx="10" fill="url(#gPreE)"/>
        <rect x="289" y="64" width="184" height="46" rx="10" fill="url(#gRegE)"/>
        <rect x="473" y="64" width="113" height="46" rx="10" fill="rgba(185,140,255,.55)"/>
        <rect x="289" y="60" width="61" height="54" rx="8" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-opacity=".55" stroke-dasharray="4 4"/>
        <text x="211" y="47" text-anchor="middle" fill="#f5c451" font-size="13" font-weight="700">Pre-Market</text>
        <text x="211" y="92" text-anchor="middle" fill="#0b1220" font-size="12" font-weight="800">11:00 am – 4:30 pm</text>
        <text x="380" y="47" text-anchor="middle" fill="#22e3a5" font-size="13" font-weight="700">Regular Market</text>
        <text x="381" y="92" text-anchor="middle" fill="#06131a" font-size="12" font-weight="800">4:30 pm – 11:00 pm</text>
        <text x="529" y="47" text-anchor="middle" fill="#c4a8ff" font-size="13" font-weight="700">After-Hours</text>
        <text x="529" y="92" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">11:00 pm – 3:00 am</text>
        <text x="320" y="140" text-anchor="middle" fill="#cfe8ff" font-size="12">⭐ First two hours of the regular session = usually the best liquidity and movement for scalping</text>
        <text x="20" y="24" fill="#8d9bb5" font-size="11.5">Winter: New York is 7 hours behind Cairo · Summer: 6 hours (regular open 5:30 pm Cairo)</text>
      </svg>`
  },
  spread: {
    title: "Bid, Ask and Spread",
    html: `
      <div class="fig-spread">
        <div class="spread-side bid"><span>Bid</span><strong>$5.00</strong><small>Highest price buyers will pay</small></div>
        <div class="spread-mid"><span>Spread</span><strong>$0.06</strong><small>The gap = a silent cost</small></div>
        <div class="spread-side ask"><span>Ask</span><strong>$5.06</strong><small>Lowest price sellers will accept</small></div>
      </div>
      <p class="fig-note">Buy at market → you pay 5.06; sell immediately → you get 5.00. Six cents are gone before price moves.</p>`
  },
  candle: {
    title: "Anatomy of a candlestick",
    html: `
      <svg class="fig-svg" viewBox="0 0 620 286" role="img" aria-label="Candlestick anatomy">
        <line x1="160" y1="34" x2="160" y2="222" stroke="#22e3a5" stroke-width="3" stroke-linecap="round"/>
        <rect x="131" y="78" width="58" height="98" rx="5" fill="#22e3a5"/>
        <text x="160" y="22" text-anchor="middle" fill="#22e3a5" font-size="13" font-weight="700">High</text>
        <text x="200" y="90" fill="#e7edf7" font-size="13" font-weight="700">Close</text>
        <text x="200" y="172" fill="#e7edf7" font-size="13" font-weight="700">Open</text>
        <text x="160" y="246" text-anchor="middle" fill="#22e3a5" font-size="13" font-weight="700">Low</text>
        <text x="160" y="270" text-anchor="middle" fill="#8d9bb5" font-size="12">Green: close above open</text>
        <line x1="450" y1="50" x2="450" y2="226" stroke="#ff5c7a" stroke-width="3" stroke-linecap="round"/>
        <rect x="421" y="92" width="58" height="90" rx="5" fill="#ff5c7a"/>
        <text x="450" y="38" text-anchor="middle" fill="#ff5c7a" font-size="13" font-weight="700">High</text>
        <text x="492" y="104" fill="#e7edf7" font-size="13" font-weight="700">Open</text>
        <text x="492" y="182" fill="#e7edf7" font-size="13" font-weight="700">Close</text>
        <text x="450" y="248" text-anchor="middle" fill="#ff5c7a" font-size="13" font-weight="700">Low</text>
        <text x="450" y="270" text-anchor="middle" fill="#8d9bb5" font-size="12">Red: close below open</text>
      </svg>
      <p class="fig-note">A wick shows rejection of a price level. A large body on strong volume shows clear control by one side.</p>`
  },
  timeframes: {
    title: "The timeframe pyramid",
    html: `
      <div class="fig-tf">
        <div class="tf-row" style="--w:100%"><b>4H</b><span>Overall trend and major levels</span></div>
        <div class="tf-row" style="--w:86%"><b>15m</b><span>Daily context and key support/resistance</span></div>
        <div class="tf-row" style="--w:72%"><b>1m</b><span>Setup, entry and stop timing</span></div>
        <div class="tf-row" style="--w:58%"><b>10s</b><span>Micro timing and execution</span></div>
      </div>
      <p class="fig-note">Higher timeframes for direction, lower timeframes only for timing and execution.</p>`
  },
  funnel: {
    title: "The five-filter funnel: thousands of stocks → a short list",
    html: `
      <div class="fig-funnel">
        <div class="funnel-chips">
          <span class="f-chip">Price $2–$20</span><span class="f-chip">Change +10% or more</span><span class="f-chip">RVOL 5x+</span><span class="f-chip">Fresh catalyst</span><span class="f-chip">Low float</span>
        </div>
        <div class="funnel-arrow">↓</div>
        <div class="funnel-out">2–5 stocks on the watchlist</div>
        <div class="funnel-arrow">↓</div>
        <div class="funnel-out ghost">Chart + plan + risk = decision</div>
      </div>
      <p class="fig-note">Filters are conditions to watch, not profit guarantees.</p>`
  },
  rvol: {
    title: "RVOL: 6 times the typical volume",
    html: `
      <svg class="fig-svg" viewBox="0 0 620 210" role="img" aria-label="Relative volume comparison">
        <defs><linearGradient id="gRvolE" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2bb4ff"/><stop offset="1" stop-color="#22e3a5"/></linearGradient></defs>
        <line x1="60" y1="170" x2="580" y2="170" stroke="rgba(255,255,255,.15)"/>
        <rect x="150" y="140" width="110" height="30" rx="6" fill="#5a6b86"/>
        <text x="205" y="128" text-anchor="middle" fill="#c7d2e4" font-size="14" font-weight="700">20,000 shares</text>
        <text x="205" y="190" text-anchor="middle" fill="#8d9bb5" font-size="12">Typical volume (same time)</text>
        <rect x="380" y="30" width="110" height="140" rx="6" fill="url(#gRvolE)"/>
        <text x="435" y="20" text-anchor="middle" fill="#22e3a5" font-size="15" font-weight="800">120,000 shares</text>
        <text x="435" y="190" text-anchor="middle" fill="#8d9bb5" font-size="12">Today so far</text>
        <text x="60" y="34" fill="#f5c451" font-size="15" font-weight="800">RVOL = 120,000 ÷ 20,000 = 6x</text>
      </svg>
      <p class="fig-note">Raw volume alone is not enough — RVOL compares today against normal to show unusual interest.</p>`
  },
  vwap: {
    title: "VWAP and EMA 9: intraday references",
    html: `<div class="mock-chart" data-mock="vwap"></div>
      <p class="fig-note">🟡 VWAP = volume-weighted average price (institutional reference) · 🔵 EMA 9 = fast trend average. Above both = bullish lean; pullbacks to them can be opportunities.</p>`
  },
  levels: {
    title: "Key levels on the chart",
    html: `
      <div class="fig-levels">
        <div class="lvl-row top"><span>HOD — High of Day</span><i style="--p:92%"></i></div>
        <div class="lvl-row"><span>Pre-Market High</span><i style="--p:78%"></i></div>
        <div class="lvl-row"><span>Session Open</span><i style="--p:62%"></i></div>
        <div class="lvl-row"><span>Whole dollar — $5.00</span><i style="--p:50%"></i></div>
        <div class="lvl-row"><span>Prior Day Close (PDC)</span><i style="--p:38%"></i></div>
        <div class="lvl-row bottom"><span>Low of Day</span><i style="--p:16%"></i></div>
      </div>
      <p class="fig-note">Treat levels as reaction zones, not magic lines; watch how price and volume respond.</p>`
  },
  breakretest: {
    title: "Break → Retest → Hold",
    html: `<div class="mock-chart" data-mock="breakretest"></div>
      <p class="fig-note">1) Break resistance on volume → 2) Return to test the zone → 3) Hold above it → enter above the hold candle high, stop below the retest low.</p>`
  },
  falsebreak: {
    title: "The false breakout trap",
    html: `<div class="mock-chart" data-mock="falsebreak"></div>
      <p class="fig-note">A break above resistance followed by a fast close back below on selling volume = invalidation. Stay out; if in, respect the stop.</p>`
  },
  orderbook: {
    title: "Reading Level 2: walls and the floor",
    html: `
      <div class="fig-ladder">
        <div class="lad-head"><span>Ask</span><span>Size</span><span>Role</span></div>
        <div class="lad-row ask wall"><span class="px">5.06</span><div class="bar" style="--w:100%"><em>Offer Wall</em></div><span class="sz">18,000</span></div>
        <div class="lad-row ask"><span class="px">5.05</span><div class="bar" style="--w:26%"></div><span class="sz">4,700</span></div>
        <div class="lad-row ask"><span class="px">5.04</span><div class="bar" style="--w:14%"></div><span class="sz">2,500</span></div>
        <div class="lad-spread">— Spread $0.02 —</div>
        <div class="lad-row bid"><span class="px">5.02</span><div class="bar" style="--w:10%"></div><span class="sz">1,800</span></div>
        <div class="lad-row bid"><span class="px">5.01</span><div class="bar" style="--w:18%"></div><span class="sz">3,200</span></div>
        <div class="lad-row bid wall"><span class="px">5.00</span><div class="bar" style="--w:85%"><em>Floor / Bid Wall</em></div><span class="sz">15,000</span></div>
        <div class="lad-head bottom"><span>Bid</span><span>Size</span><span>Role</span></div>
      </div>
      <p class="fig-note">An offer wall above can cap price; a bid wall below can support it — and either can be pulled at any moment.</p>`
  },
  absorption: {
    title: "Absorption: the offer is eaten while demand holds",
    html: `
      <div class="fig-abs">
        <div class="abs-col">
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>holds ✔</span></div>
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>holds ✔</span></div>
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>holds ✔</span></div>
          <div class="abs-card bidhold"><small>Bid 5.00</small><b>6,500</b><span>holds ✔</span></div>
        </div>
        <div class="abs-arrows"><span>←</span><span>←</span><span>←</span><span>←</span></div>
        <div class="abs-col">
          <div class="abs-card offer"><small>Offer 5.02</small><b>18,000</b><span>start</span></div>
          <div class="abs-card offer"><small>Offer 5.02</small><b>11,500</b><span>eaten</span></div>
          <div class="abs-card offer"><small>Offer 5.02</small><b>4,000</b><span>eaten</span></div>
          <div class="abs-card offer gone"><small>Offer 5.02</small><b>0</b><span>gone 🚀</span></div>
        </div>
      </div>
      <p class="fig-note">A large offer being consumed while the Bid underneath refuses to move means a strong buyer is working quietly. When the offer clears, a fast move can follow.</p>`
  },
  tape: {
    title: "Time & Sales: who is actually executing?",
    html: `
      <div class="fig-tape">
        <div class="tape-row buy"><span class="t">15:42:01</span><span class="p">5.02</span><span class="s">4,000</span><span class="tag">Buy on Ask ▲</span></div>
        <div class="tape-row buy"><span class="t">15:42:02</span><span class="p">5.02</span><span class="s">3,000</span><span class="tag">Buy on Ask ▲</span></div>
        <div class="tape-row sell"><span class="t">15:42:03</span><span class="p">5.01</span><span class="s">800</span><span class="tag">Sell on Bid ▼</span></div>
        <div class="tape-row buy"><span class="t">15:42:04</span><span class="p">5.02</span><span class="s">3,500</span><span class="tag">Buy on Ask ▲</span></div>
        <div class="tape-row buy"><span class="t">15:42:05</span><span class="p">5.02</span><span class="s">2,500</span><span class="tag">Buy on Ask ▲</span></div>
      </div>
      <p class="fig-note">Green = trade executed at the Ask (buyers lifting offers) · Red = trade at the Bid (sellers hitting bids). Size and sequence matter more than colour.</p>`
  },
  rr: {
    title: "R:R — risk versus reward",
    html: `
      <div class="fig-rr">
        <div class="rr-line">
          <span class="rr-mark stop">Stop 4.90<br><small>−1R</small></span>
          <span class="rr-mark entry">Entry 5.00</span>
          <span class="rr-mark target">Target 5.30<br><small>+3R</small></span>
        </div>
        <div class="rr-bar rtl-bar">
          <div class="rr-risk" style="--w:25%;width:25%">Risk $0.10 = 1R</div>
          <div class="rr-reward" style="--w:75%;width:75%">Reward $0.30 = 3R</div>
        </div>
      </div>
      <p class="fig-note">R:R = (5.30 − 5.00) ÷ (5.00 − 4.90) = 3R. The target must be realistic and reachable — not a number on paper.</p>`
  },
  sizing: {
    title: "Position sizing in 3 steps",
    html: `
      <div class="fig-formula">
        <div class="fx"><small>1) Risk $</small><b>$5,000 × 0.5%</b><strong>$25</strong></div>
        <span class="fx-arrow">→</span>
        <div class="fx"><small>2) Stop distance</small><b>5.00 − 4.90</b><strong>$0.10</strong></div>
        <span class="fx-arrow">→</span>
        <div class="fx"><small>3) Shares</small><b>25 ÷ 0.10</b><strong>250 shares</strong></div>
        <span class="fx-arrow">→</span>
        <div class="fx ok"><small>Position value</small><b>250 × 5.00</b><strong>$1,250</strong></div>
      </div>
      <p class="fig-note">Same $25 risk: a tighter $0.05 stop means 500 shares; a wider $0.20 stop means 125 shares. The stop sets size, not the other way round.</p>`
  },
  scaleout: {
    title: "Scaling out plan",
    html: `
      <div class="fig-scale">
        <div class="scale-step s1"><b>1R</b><span>Sell 50%</span><small>Lock in part of the profit</small></div>
        <div class="scale-line"></div>
        <div class="scale-step s2"><b>2R</b><span>Sell 25%</span><small>Move stop to breakeven / trail</small></div>
        <div class="scale-line"></div>
        <div class="scale-step s3"><b>Runner</b><span>Last 25%</span><small>Trailing stop with structure</small></div>
      </div>
      <p class="fig-note">Goal: lock in profit and cut risk on the rest while leaving room for a large move. Percentages and targets are decided before entry.</p>`
  },
  fomo: {
    title: "The trap: chasing an extended stock",
    html: `<div class="mock-chart" data-mock="fomo"></div>
      <p class="fig-note">Price is very far from EMA 9 and VWAP after a vertical run. Buying here is chasing. The professional choice is to wait for a fresh setup or an orderly pullback.</p>`
  },
  roadmap: {
    title: "The community learning path (step by step)",
    html: `
      <div class="fig-road">
        <div class="road-step"><b>1</b><strong>Ahmed's videos</strong><span>Foundation + collect questions</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>2</b><strong>Discord & live trading</strong><span>Daily practice with mentors</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>3</b><strong>Workshop / Private</strong><span>Deepen and connect theory to practice</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step gold"><b>4</b><strong>Demo… then live</strong><span>After proven discipline</span></div>
      </div>
      <p class="fig-note">This app is your companion for step one and hands-on practice. Subscriptions and workshops are community offerings — verify on their official channels.</p>`
  },
  routine: {
    title: "The daily trader routine",
    html: `
      <div class="fig-routine">
        <div class="rt before"><small>Pre-market</small><b>Prepare</b><span>Scanner · watchlist · levels · written plan</span></div>
        <div class="rt during"><small>In session</small><b>Execute</b><span>Follow the plan · no chasing · watch order flow</span></div>
        <div class="rt after"><small>Post-session</small><b>Review</b><span>Journal · chart saves · one lesson</span></div>
        <div class="rt weekly"><small>Weekly</small><b>Improve</b><span>Full review · one improvement point</span></div>
      </div>`
  },
  plan: {
    title: "Trading plan template",
    html: `
      <div class="fig-plan">
        <div class="plan-item"><i>🎯</i><div><b>Stocks</b><span>Small caps passing the five filters only</span></div></div>
        <div class="plan-item"><i>📐</i><div><b>Setups</b><span>Break → Retest → Hold · VWAP / EMA 9 bounce</span></div></div>
        <div class="plan-item"><i>🛡️</i><div><b>Risk</b><span>0.25%–0.75% per trade · daily limit 3R or 2–3%</span></div></div>
        <div class="plan-item"><i>⏰</i><div><b>Times</b><span>First two hours · no trades around major news</span></div></div>
        <div class="plan-item"><i>📓</i><div><b>Journal</b><span>Entry reason · adherence · result · lesson learned</span></div></div>
      </div>`
  },
  checklist: {
    title: "Before you enter: 7 questions",
    html: `
      <div class="fig-check">
        <span>Does the stock pass the five filters?</span>
        <span>Is there a clear chart setup?</span>
        <span>Where exactly are entry, stop and target?</span>
        <span>How many shares does allowed risk give?</span>
        <span>Is R:R enough (≥ 1.5–2) and realistic?</span>
        <span>Any offer wall / danger on Level 2?</span>
        <span>Am I calm and following the plan (not recovering a loss)?</span>
      </div>
      <p class="fig-note">If any answer is "no" or "not sure" — better to pass and wait for a cleaner setup.</p>`
  },
  accounts: {
    title: "Cash vs Margin accounts",
    html: `
      <div class="fig-accounts">
        <div class="acc-card cash">
          <div class="acc-head"><span class="acc-ic">💵</span><div><b>Cash Account</b><small>Own funds only</small></div></div>
          <ul><li>Trade only owned, settled funds.</li><li>No margin and no short selling.</li><li>No intraday margin requirements.</li><li>Respect T+1 settlement and GFV rules.</li></ul>
          <div class="acc-tag">Good for learning small size</div>
        </div>
        <div class="acc-card margin">
          <div class="acc-head"><span class="acc-ic">⚖️</span><div><b>Margin Account</b><small>Leverage & shorting</small></div></div>
          <ul><li>Borrow from the broker (leverage) and short sell.</li><li>2026: FINRA replaced PDT and the $25k minimum with Intraday Margin Standards (phase-in to Oct 2027).</li><li>Broker monitors intraday equity against positions.</li><li>Deficits must be covered promptly — losses can grow.</li></ul>
          <div class="acc-tag">Higher risk — not for beginners</div>
        </div>
      </div>
      <p class="fig-note">Rules vary by country and broker and change over time — check FINRA and your broker. Beginners: demo first.</p>`
  },
  pricing: {
    title: "IBKR Pro vs Lite · Fixed vs Tiered",
    html: `
      <div class="fig-pricing">
        <div class="pr-card lite"><small>Account type</small><b>IBKR Lite</b><p>Zero commission on US stocks in eligible markets — PFOF model. Availability varies by country.</p></div>
        <div class="pr-card pro"><small>Account type</small><b>IBKR Pro</b><p>Explicit commission + advanced routing + professional tools. Usually the active trader's choice.</p></div>
        <div class="pr-card fixed"><small>Commission structure</small><b>Fixed</b><p>Flat per-share commission with a min and max per order — easier to calculate.</p></div>
        <div class="pr-card tiered"><small>Commission structure</small><b>Tiered</b><p>Variable commission by monthly volume — cheaper for very active traders, less predictable.</p></div>
      </div>
      <p class="fig-note">Fees and conditions are illustrative and can change. In scalping: commission × trades = a real cost that belongs in R:R.</p>`
  },
  dom: {
    title: "DOM — the price ladder with depth",
    html: `
      <div class="fig-dom">
        <div class="dom-head"><span>Buy orders</span><span>Price</span><span>Sell orders</span></div>
        <div class="dom-row ask"><span></span><span class="px">5.05</span><span class="sz">4,700</span></div>
        <div class="dom-row ask"><span></span><span class="px">5.04</span><span class="sz">2,500</span></div>
        <div class="dom-row ask"><span></span><span class="px">5.03</span><span class="sz">1,800</span></div>
        <div class="dom-row cur"><span class="work">⬤ Your order: BUY 250 LMT</span><span class="px">5.02</span><span class="sz">3,000</span></div>
        <div class="dom-row bid"><span class="sz">3,200</span><span class="px">5.01</span><span></span></div>
        <div class="dom-row bid"><span class="sz">6,500</span><span class="px">5.00</span><span></span></div>
        <div class="dom-row bid wall"><span class="sz">15,000</span><span class="px">4.99</span><span></span></div>
      </div>
      <p class="fig-note">Sell orders above, price in the middle, buy orders below; you can enter, modify and cancel orders from the same ladder. Reading without real DOM/Level 2 is guesswork.</p>`
  },
  bracket: {
    title: "Attached orders — entry bracketed by stop and target",
    html: `
      <div class="fig-bracket">
        <div class="br-entry"><small>Entry order</small><b>BUY 250 LMT @ 5.05</b><span>When filled…</span></div>
        <div class="br-connector">↓</div>
        <div class="br-branches">
          <div class="br-leg stop"><small>Attached stop loss</small><b>SELL 250 STP @ 4.94</b><span>Expected loss: 250 × 0.11 ≈ $27.5 (1R)</span></div>
          <div class="br-leg tp"><small>Attached take profit</small><b>SELL 250 LMT @ 5.27</b><span>Expected gain: 250 × 0.22 ≈ $55 (2R)</span></div>
        </div>
        <div class="br-oca">🔗 <b>OCA — One-Cancels-All:</b> filling the stop cancels the target and vice versa. Orders rest on the broker's server even if your connection drops.</div>
      </div>
      <p class="fig-note">Always confirm the entry filled before assuming the bracket is working, and verify orders in the Orders window. Practise on demo first.</p>`
  },
  workspace: {
    title: "Workspace: a clean scalping screen",
    html: `
      <div class="fig-ws">
        <div class="ws-bar">🕘 Watchlist + Alerts + Scanner</div>
        <div class="ws-main">
          <div class="ws-chart">📈 Chart 1m — candles + EMA 9 + VWAP + Volume<small>Largest element, in the centre</small></div>
          <div class="ws-side">
            <div class="ws-box">📕 Level 2 / DOM</div>
            <div class="ws-box">🧾 Time &amp; Sales</div>
            <div class="ws-box">📋 Order Entry</div>
          </div>
        </div>
        <div class="ws-bottom">
          <div class="ws-box">🟢 Buy / 🔴 Sell — fixed ticket</div>
          <div class="ws-box">💰 Daily P&amp;L</div>
          <div class="ws-box">⚡ Hotkeys</div>
        </div>
      </div>
      <p class="fig-note">Rule: everything you need is one glance away, without clutter or searching. Save the layout as a named Workspace.</p>`
  },

  /* ---- advanced ---- */
  routing: {
    title: "Journey of your order: from click to fill",
    html: `
      <div class="fig-road">
        <div class="road-step"><b>1</b><strong>Your order</strong><span>Limit / Market / Stop</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>2</b><strong>Broker + SMART Routing</strong><span>Chooses the best route and price</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>3</b><strong>Execution venues</strong><span>Exchanges · Market Makers · ECNs · Internalization</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step gold"><b>4</b><strong>Execution</strong><span>At NBBO or better — may differ by cents</span></div>
      </div>
      <p class="fig-note">NBBO = best bid and lowest ask across all exchanges. PFOF (like IBKR Lite) routes orders to a market maker for compensation — SEC/FINRA require best execution and disclosure.</p>`
  },
  ordertypes: {
    title: "Stop, Stop Limit, Trailing and TIF",
    html: `
      <div class="fig-pricing">
        <div class="pr-card pro"><small>Standard stop</small><b>Stop (STP)</b><p>At the trigger it becomes a market order — guaranteed execution (if liquidity exists) but price may be far away.</p></div>
        <div class="pr-card fixed"><small>Stop with a price cap</small><b>Stop Limit</b><p>At the trigger it becomes a limit order — protects from bad prices but may not fill if price gaps.</p></div>
        <div class="pr-card lite"><small>Moving stop</small><b>Trailing Stop</b><p>Stays a fixed amount/percentage behind price in the trade's favour; never moves against you.</p></div>
        <div class="pr-card tiered"><small>Order lifetime</small><b>DAY · GTC · IOC · FOK</b><p>Day · until cancelled · fill what you can and cancel the rest · all-or-cancel. Not every order type supports every TIF.</p></div>
      </div>
      <p class="fig-note">Rule: exiting a thin small cap, Stop Market is faster but can fill far away; Stop Limit protects price but can leave you in. Test the difference on demo and check the broker's TIF table.</p>`
  },
  ssr: {
    title: "SSR — Rule 201: when shorts can't hit the bid",
    html: `
      <div class="fig-plan">
        <div class="plan-item"><i>📉</i><div><b>Trigger</b><span>Stock falls 10% or more from the prior close (during regular hours).</span></div></div>
        <div class="plan-item"><i>⏱️</i><div><b>Duration</b><span>Rest of the day + the entire next trading day (including pre/after-hours).</span></div></div>
        <div class="plan-item"><i>🚫</i><div><b>Restriction</b><span>Short sales only at a price above the national best bid (NBB) — never on or below the bid.</span></div></div>
        <div class="plan-item"><i>🧠</i><div><b>Why longs care</b><span>Immediate short-selling pressure is reduced, but it is NOT a buy signal. Holders can still sell and price can keep falling.</span></div></div>
        <div class="plan-item"><i>🔎</i><div><b>Locate</b><span>Before SSR, a locate confirming borrowable shares is required; borrow fees in hard-to-borrow names can be huge.</span></div></div>
      </div>
      <p class="fig-note">SSR doesn't ban shorting and doesn't guarantee a bounce; it only restricts the price at which shorts can sell.</p>`
  },
  luld: {
    title: "LULD bands and halts",
    html: `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>Price</th><th>Tier 2 (most stocks)</th><th>Tier 1 (large caps)</th></tr></thead>
        <tbody>
          <tr><td>Above $3.00</td><td><b>10%</b></td><td>5%</td></tr>
          <tr><td>$0.75 – $3.00</td><td><b>20%</b></td><td>20%</td></tr>
          <tr><td>Below $0.75</td><td>The lesser of $0.15 or 75%</td><td>The lesser of $0.15 or 75%</td></tr>
        </tbody>
      </table></div>
      <div class="fig-road">
        <div class="road-step"><b>1</b><strong>Band hit</strong><span>Price reaches the upper/lower band</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>2</b><strong>Limit State</strong><span>Execution pauses at the band</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>3</b><strong>15 seconds</strong><span>If price doesn't re-enter the band</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step gold"><b>4</b><strong>Trading Pause</strong><span>5 minutes (extendable) then auction</span></div>
      </div>
      <p class="fig-note">Bands double in the last 25 minutes; LULD applies to regular hours only. Market-wide circuit breakers: S&P 500 −7% or −13% → 15-min halt (before 3:25 pm), −20% → close for the day.</p>`
  },
  dilution: {
    title: "Dilution offering (424B5) — where is the new supply?",
    html: `<div class="mock-chart" data-mock="offering"></div>
      <div class="fig-check">
        <span>📰 Check news and EDGAR (424B5 · S-3 · 8-K)</span>
        <span>💵 Offering price = pressure/attraction zone</span>
        <span>📈 Warrants above = extra overhang</span>
        <span>📊 Offering size vs float</span>
      </div>
      <p class="fig-note">Not every offering sinks the stock — a squeeze is possible — but after a +90% run and a fresh discounted offering, odds and R:R favour sellers. Usual decision: pass or wait for stabilisation.</p>`
  },
  spoofing: {
    title: "Icebergs, spoofing and dark pools",
    html: `
      <div class="fig-pricing">
        <div class="pr-card pro"><small>Real hidden order</small><b>Iceberg</b><p>A large order shown in small slices that refresh automatically; the tape shows small repeated sizes at the same price.</p></div>
        <div class="pr-card lite"><small>Fake and illegal</small><b>Spoofing / Layering</b><p>Huge orders shown to fake pressure then cancelled before execution. Fake walls are part of the game but are prohibited.</p></div>
        <div class="pr-card fixed"><small>Off the book</small><b>Dark Pools / ATS</b><p>Executions away from the public book; they don't appear in the NBBO and may show late in separate reports.</p></div>
        <div class="pr-card tiered"><small>Fake volume</small><b>Wash Trading</b><p>Matched trades between related parties to create misleading volume — illegal.</p></div>
      </div>
      <p class="fig-note">Takeaway: a wall is not a guarantee. Read absorption and tape prints together with price action.</p>`
  },
  orb: {
    title: "HOD break after a base (and the ORB family)",
    html: `<div class="mock-chart" data-mock="hod-break"></div>
      <div class="fig-plan">
        <div class="plan-item"><i>🕘</i><div><b>Opening Range (15/30 min)</b><span>High and low of the first part of the session. Shorter = faster with more fakeouts; longer = cleaner with a wider stop.</span></div></div>
        <div class="plan-item"><i>🚀</i><div><b>Entry</b><span>Break of the range high / HOD on volume with a decisive close, or on a retest of the level.</span></div></div>
        <div class="plan-item"><i>🛑</i><div><b>Stop</b><span>Under the break candle low, the mid-range or the base low.</span></div></div>
      </div>
      <p class="fig-note">ORB and HOD breaks are strong continuation patterns — with volume and context, and away from stocks with fresh dilution offerings (424B5).</p>`
  },
  maemfe: {
    title: "MAE and MFE: the journey, not just the result",
    html: `
      <svg class="fig-svg" viewBox="0 0 640 250" role="img" aria-label="MAE and MFE">
        <line x1="40" y1="128" x2="610" y2="128" stroke="#8d9bb5" stroke-dasharray="6 5"/>
        <text x="612" y="122" fill="#8d9bb5" font-size="11" text-anchor="end">Entry price</text>
        <path d="M40 128 C110 150 130 190 200 196 C270 202 300 150 350 130 C420 95 480 55 560 40" fill="none" stroke="#5aa9ff" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="40" cy="128" r="5" fill="#5aa9ff"/><circle cx="200" cy="196" r="5" fill="#ff5c7a"/><circle cx="560" cy="40" r="5" fill="#22e3a5"/>
        <line x1="200" y1="128" x2="200" y2="196" stroke="#ff5c7a" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="200" y="222" text-anchor="middle" fill="#ff8fa1" font-size="12.5" font-weight="700">MAE — worst move against you</text>
        <text x="200" y="238" text-anchor="middle" fill="#b9c6db" font-size="11">calibrates stop & entry (in R)</text>
        <line x1="560" y1="40" x2="560" y2="128" stroke="#22e3a5" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="560" y="24" text-anchor="middle" fill="#7ff0d0" font-size="12.5" font-weight="700">MFE — best open profit</text>
        <text x="560" y="150" text-anchor="middle" fill="#b9c6db" font-size="11">calibrates targets & exits</text>
        <text x="300" y="28" fill="#c8d3e6" font-size="11.5" text-anchor="middle">The trade path: heat first, payoff later — or the reverse</text>
      </svg>
      <p class="fig-note">Record MAE and MFE for every trade from the chart after exit: winners with tiny MAE show strong entries; MFE far above your target suggests keeping a runner.</p>`
  },
  ifthen: {
    title: "IF-THEN rules: write the cue and the action",
    html: `
      <div class="fig-plan">
        <div class="plan-item"><i>🛑</i><div><b>IF</b> I lose two trades in a row — <b>THEN</b><span>I close the platform for 30 minutes and take no trade until the timer ends.</span></div></div>
        <div class="plan-item"><i>✋</i><div><b>IF</b> I feel like moving my stop further — <b>THEN</b><span>I take my hand off the mouse, write the reason in my journal and review the original stop.</span></div></div>
        <div class="plan-item"><i>🏃</i><div><b>IF</b> a stock runs +X% before I enter — <b>THEN</b><span>It is not mine; I return to my watchlist without chasing.</span></div></div>
        <div class="plan-item"><i>🧘</i><div><b>IF</b> I hit my daily loss limit — <b>THEN</b><span>I stop trading for the day and open the journal for review only.</span></div></div>
      </div>
      <p class="fig-note">A strong rule = an unmistakable cue + a specific observable action. Far better than "be disciplined" or "don't trade when upset".</p>`
  },
  aplus: {
    title: "The A+ setup checklist (10 points)",
    html: `
      <div class="fig-check">
        <span>✅ Five filters green</span><span>✅ Fresh, strong catalyst</span><span>✅ High RVOL</span><span>✅ Market & sector supportive</span><span>✅ Above VWAP & EMA 9</span><span>✅ Supportive order flow</span><span>✅ No offering/dilution</span><span>✅ No dangerous event due</span><span>✅ Clear playbook setup</span><span>✅ Realistic R:R ≥ 1.5–2 with a logical stop</span>
      </div>
      <p class="fig-note">10/10 = A+ (full planned risk). 8–9 = B (smaller size or pass). Below 8 = no trade.</p>`
  },
  expectancy: {
    title: "Expectancy: the edge in numbers",
    html: `
      <div class="fig-formula">
        <div class="fx"><small>Win rate</small><b>40%</b><strong>0.40</strong></div>
        <span class="fx-arrow">×</span>
        <div class="fx"><small>Average win</small><b>2R</b><strong>2.0</strong></div>
        <span class="fx-arrow">−</span>
        <div class="fx"><small>Loss rate</small><b>60% × 1R</b><strong>0.60</strong></div>
        <span class="fx-arrow">=</span>
        <div class="fx ok"><small>Expectancy per trade</small><b>E</b><strong>+0.20R</strong></div>
      </div>
      <p class="fig-note">The same 0.2R can come from 40% wins at 2R (fewer wins, longer losing streaks) or 55% wins at 1R (smoother). Profit Factor = gross profit ÷ gross loss; positive E ⟺ PF &gt; 1.</p>`
  },
  drawdown: {
    title: "Compounded risk × losing streaks",
    html: `
      <div class="table-wrap"><table class="tbl">
        <thead><tr><th>Risk/trade</th><th>After 5 losses</th><th>After 10 losses</th><th>After 15 losses</th><th>Losses to −50%</th></tr></thead>
        <tbody>
          <tr><td>0.5%</td><td>2.5%</td><td>4.9%</td><td>7.2%</td><td>≈ 139</td></tr>
          <tr><td>1%</td><td>4.9%</td><td>9.6%</td><td>14.0%</td><td>≈ 69</td></tr>
          <tr><td>2%</td><td>9.6%</td><td>18.3%</td><td>26.1%</td><td>≈ 35</td></tr>
          <tr><td>3%</td><td>14.1%</td><td>26.3%</td><td>36.7%</td><td>≈ 23</td></tr>
          <tr><td>5%</td><td>22.6%</td><td>40.1%</td><td>53.7%</td><td>≈ 14</td></tr>
        </tbody>
      </table></div>
      <p class="fig-note">Even a 50% win-rate system has an ~81% chance of a 5-loss streak somewhere in 100 trades (~32% for 7). Choose risk that survives a normal streak without breaking the account or your mind.</p>`
  },
  execution: {
    title: "Aggressive vs passive execution",
    html: `
      <div class="fig-pricing">
        <div class="pr-card pro"><small>Order inside the spread</small><b>Passive (Limit)</b><p>Limit at bid+ or inside. Better price and lower cost, but may not fill if price runs away.</p></div>
        <div class="pr-card lite"><small>Faster execution</small><b>Aggressive</b><p>Limit at ask+ cents or Market. Catches the move but pays spread/slippage — risky in thin books.</p></div>
      </div>
      <p class="fig-note">Practical rule: enter fast when the breakout is confirmed and size is small; exit thin stocks with split limit orders. Price spread and slippage into the stop distance before sizing.</p>`
  },
  washsale: {
    title: "Wash sale (US): the 61-day window",
    html: `
      <div class="fig-road">
        <div class="road-step"><b>−30</b><strong>30 days before the sale</strong><span>Any buy of the same security inside this window counts</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>0</b><strong>Loss sale day</strong><span>Buying same security within the window disallows the loss now</span></div>
        <div class="road-arrow">←</div>
        <div class="road-step"><b>+30</b><strong>30 days after the sale</strong><span>Disallowed loss is added to the new basis</span></div>
      </div>
      <p class="fig-note">In the US: selling for a gain and buying back the same stock is not a wash sale; the rule targets losses. Other countries differ — consult a tax professional; scalping the same ticker repeatedly keeps landing inside the window.</p>`
  },
  gates: {
    title: "Demo-to-live gates",
    html: `
      <div class="fig-check">
        <span>≥ 40–60 demo trades following the rules</span><span>Documented adherence ≥ 90%</span><span>Positive expectancy on enough sample</span><span>3 weeks without serious rule breaks</span><span>Known and respected max drawdown</span><span>Mastery of every order type</span><span>First 4–8 real weeks: smallest size</span><span>Slow scaling after 30–50 stable live trades</span>
      </div>
      <p class="fig-note">Going live is based on clear gates, not boredom or excitement. Break the rules → pause and review (and go back to demo if needed).</p>`
  }
};
