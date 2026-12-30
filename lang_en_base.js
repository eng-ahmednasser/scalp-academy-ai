/* =========================================================
   English content pack — Base modules m1–m8
   Condensed English versions of the Arabic curriculum (same IDs,
   same correct-answer indices). For full depth see Arabic mode.
   ========================================================= */

const BASE_EN = {
  modules: {
    /* ---------------- m1 ---------------- */
    m1: {
      title: "Scalping & Market Basics",
      desc: "What scalping is, US market hours, order types (Bid/Ask/Spread), candles and volume, and why Small Caps.",
      lessons: {
        m1l1: {
          title: "What is scalping?",
          sections: [
            { t: "p", x: "Scalping targets small, fast price moves — cents to a few percent — within seconds to minutes, instead of waiting for a large move. In this strategy we scalp small-cap US stocks using four pillars: stock selection, chart reading, order-flow reading and a written risk plan." },
            { t: "ul", items: ["Not investing: you enter and exit on a signal; timing and movement matter more than the long-term story.", "Quality over quantity: there is no daily trade quota; sometimes the best trade is the one you skip.", "A good trade = a trade executed according to plan, even if it ends in a small controlled loss."] },
            { t: "call", tone: "warn", title: "Before thinking about a real account", x: "Scalping is one of the riskiest styles: fast moves, emotional pressure and execution costs. Do not go live before enough demo training." }
          ],
          check: { q: "Which description best fits scalping?", options: ["Buying a stock and holding it for years", "Capturing small short-term price moves with a plan and defined risk", "Opening as many trades as possible with no rules"], a: 1, why: "Scalping is fast and short-term, but it depends on a plan and risk management — not on trade count." }
        },
        m1l2: {
          title: "US market hours (Cairo winter time)",
          sections: [
            { t: "p", x: "The US market officially trades 9:30–16:00 New York time. In winter (New York 7 hours behind Cairo), that becomes:" },
            { t: "table", head: ["Session", "New York", "Cairo (winter)"], rows: [["Pre-Market", "4:00 – 9:30", "11:00 – 16:30"], ["Regular", "9:30 – 16:00", "16:30 – 23:00"], ["After-Hours", "16:00 – 20:00", "23:00 – 03:00"]] },
            { t: "p", x: "The first two hours of the regular session (9:30–11:00 NY) usually offer the best liquidity and cleanest moves. Midday chop and the last 30 minutes are harder for scalping. Markets open Monday–Friday and are closed on US holidays." },
            { t: "call", tone: "info", title: "Daylight saving", x: "In summer the NY–Cairo gap is 6 hours, so the regular open is 17:30 Cairo. Always anchor to New York time, not a fixed local number." }
          ],
          check: { q: "In Cairo winter time, the US regular session runs:", options: ["11:00 am – 4:30 pm", "4:30 pm – 11:00 pm", "11:00 pm – 3:00 am"], a: 1, why: "9:30 am – 4:00 pm New York = 4:30 pm – 11:00 pm Cairo in winter." }
        },
        m1l3: {
          title: "Orders: Bid, Ask and Spread",
          sections: [
            { t: "p", x: "Before any trade you must understand execution. There are always two prices:" },
            { t: "kv", items: [{ k: "Bid", v: "The highest price buyers are currently willing to pay." }, { k: "Ask", v: "The lowest price sellers are currently willing to accept." }, { k: "Spread", v: "Ask minus Bid — a hidden cost on every round trip." }] },
            { t: "ul", items: ["Market order: fills immediately at the best available price — fast, but you can get slippage.", "Limit order: buy/sell at a specified price or better; may never fill if price runs away.", "Stop order: becomes a market (or limit) order when a trigger price is reached — the basis of a stop loss."] },
            { t: "call", tone: "info", title: "Execution rule", x: "Small caps can have wide spreads. Prefer limit orders for entries and exits, and reduce size when the spread is wide or liquidity is thin." }
          ],
          check: { q: "A fast stock with a wide spread. What is best for entry and exit?", options: ["Always market orders to guarantee fills", "Limit orders with sensible size and watching liquidity", "Entering without a stop loss so it never executes at the wrong price"], a: 1, why: "Limit orders protect you from slippage, and a stop loss still belongs inside the plan." }
        },
        m1l4: {
          title: "Candles and volume",
          sections: [
            { t: "p", x: "Each candle summarises price action over a timeframe (1m, 5m, …): Open, High, Low, Close." },
            { t: "ul", items: ["Green candle: close above open (buying pressure). Red candle: close below open (selling pressure).", "The body is the open-to-close range; wicks show rejection of a price level.", "Volume is the number of shares traded. It gives moves credibility."] },
            { t: "p", x: "A breakout above resistance on strong volume is far stronger than one on weak volume. Small bodies on huge volume can mean a fight or large orders being absorbed. A long lower wick at support shows rejection of lower prices." },
            { t: "call", tone: "ok", title: "Golden rule", x: "Price tells you where; volume tells you whether it is serious. Together they beat either alone." }
          ],
          check: { q: "A resistance breakout comes on volume far below average. Your read?", options: ["Confirmed strong breakout", "Weak signal; possibly a false breakout", "Volume does not matter if the candle is green"], a: 1, why: "Without volume the breakout may be a trap. Wait for confirmation or a retest that holds." }
        },
        m1l5: {
          title: "Why Small Caps?",
          sections: [
            { t: "p", x: "Small Caps are shares of small companies. Their key feature is a small float: a few million shares available to trade. That means relatively modest order flow can move the price fast — creating large intraday moves." },
            { t: "ul", items: ["Big percentage moves within a session because supply is limited.", "Plenty of catalysts: FDA news, contracts, earnings, financings.", "But also: violent swings, thinner liquidity, wider spreads, trading halts, and higher risk of promotion/manipulation.", "Sub-$1–2 penny stocks can move enormously yet carry punishing risk for beginners."] },
            { t: "call", tone: "warn", title: "Not every small cap is an opportunity", x: "Strict filters (price, RVOL, float, catalyst, trend) and risk management are what separate a trader from a gambler." }
          ],
          check: { q: "True or false: every small-cap stock is a fast scalping opportunity.", options: ["True", "False"], a: 1, why: "Limited supply creates movement, but a large share of small caps are very high risk. You need filters and a plan." }
        }
      },
      quiz: [
        { q: "What most separates scalping from gambling?", options: ["A large number of trades", "A written plan and disciplined risk management", "Using a famous broker"], a: 1, why: "The plan and controlled risk are the core of scalping — not trade count." },
        { q: "In Cairo winter time, Pre-Market starts at:", options: ["11:00 am", "4:30 pm", "11:00 pm"], a: 0, why: "4:00 am NY = 11:00 am Cairo in winter." },
        { q: "A limit order:", options: ["Fills immediately at any price", "Specifies the maximum buy price or minimum sell price and never fills worse", "Cancels itself after one minute"], a: 1, why: "Limit protects you from worse prices, but may never fill." },
        { q: "A breakout on very weak volume is…", options: ["A strong continuation signal", "A weak signal that may be a false breakout", "Unrelated to volume"], a: 1, why: "Weak volume lowers the credibility of a breakout." }
      ]
    },

    /* ---------------- m2 ---------------- */
    m2: {
      title: "Stock Selection: Scanner & Filters",
      desc: "From scanner to a short watchlist: the five-filter checklist, float & RVOL in depth, catalysts and high-risk traps, and no-trade rules.",
      lessons: {
        m2l1: {
          title: "From scanner to a watchlist",
          sections: [
            { t: "p", x: "A scanner (TrendVision, TWS scanner, Webull/TradingView screeners) scans thousands of symbols and surfaces unusual movement, volume or news. It proposes; you decide." },
            { t: "steps", items: [{ title: "Before the open", x: "Run the scanner during pre-market for an initial list." }, { title: "Filter", x: "Apply the five-filter checklist and keep only 2–5 names." }, { title: "Analyse", x: "Open the chart on multiple timeframes; mark key levels." }, { title: "Plan", x: "Write entry, stop, target and position size before price arrives." }, { title: "Decide", x: "If there is no clear setup, do nothing." }] },
            { t: "call", tone: "info", title: "Scanner alerts are not recommendations", x: "A ticker appearing on a scanner is a starting point for research, not a buy signal." }
          ],
          check: { q: "The scanner's correct role in your plan?", options: ["It gives ready entry signals to execute immediately", "It builds a raw list of active names that you filter and plan around", "It does not matter; I trade any chart"], a: 1, why: "The scanner is the start of research; decisions need filters, analysis and a plan." }
        },
        m2l2: {
          title: "The five-filter checklist",
          sections: [
            { t: "p", x: "Widely used guiding criteria for small-cap scalping. Use them as a quick filter before deeper analysis:" },
            { t: "table", head: ["Filter", "Guideline", "Why it matters"], rows: [["Price", "Often $2 – $20", "Enough room to move and reasonable liquidity; lower prices are riskier"], ["Daily change", "+10% or more", "There is movement and buyers today"], ["RVOL", "5x or more", "Unusual volume = real attention"], ["Catalyst", "Fresh news / catalyst", "The reason buyers show up"], ["Float", "Low, often under 10–20M shares", "Tight supply moves faster"]] },
            { t: "call", tone: "warn", title: "Filters are conditions to watch, not guarantees", x: "Passing all five filters is not a promise of profit. The final decision comes from the chart, order flow and risk management." }
          ],
          check: { q: "A stock shows RVOL 1.2x and daily change +2%. Initial view?", options: ["Strong candidate immediately", "Weak for now: no unusual activity or attention", "Buy full size and see"], a: 1, why: "Low RVOL and weak change mean no exceptional activity — outside the filter." }
        },
        m2l3: {
          title: "Float and RVOL in depth",
          sections: [
            { t: "p", x: "The float is the number of shares actually available to trade, excluding restricted/locked shares (founders, insiders). It is different from shares outstanding, which counts all issued shares." },
            { t: "p", x: "RVOL (Relative Volume) = today's volume so far ÷ the stock's typical volume at the same time of day. Example: usual first-hour volume 20,000 shares, today 120,000 → RVOL 6x." },
            { t: "ul", items: ["RVOL 3x–5x = notable activity worth watching.", "RVOL 5x+ = unusual attention — what we hunt.", "The lower the float, the more a given amount of money moves price.", "Low float speeds moves in both directions: violent spikes and equally fast drops."] },
            { t: "call", tone: "ok", title: "Float + RVOL together", x: "Float suggests how far and how fast price can move; RVOL tells you whether there is real interest today." }
          ],
          check: { q: "A stock has a 3M float and RVOL 7x. What follows?", options: ["Tight supply and unusual attention → potentially strong but volatile moves", "A stable long-term investment", "High RVOL guarantees it will rise"], a: 0, why: "Low float plus high RVOL amplifies moves both ways — stops and sizing are essential." }
        },
        m2l4: {
          title: "Catalysts and high-risk traps",
          sections: [
            { t: "p", x: "A catalyst is the reason behind the move: positive earnings, FDA approval, a new contract, M&A, financing, or even promotional news. Catalysts separate durable moves from noise." },
            { t: "ul", items: ["Fresh catalyst + high RVOL + low float = potential strength.", "After a +200% move the catalyst loses value as an entry reason — you are buying from earlier buyers.", "Dilutive financings and heavy social-media promotion are very high risk.", "Repeated halts mean worse liquidity and slippage."] },
            { t: "call", tone: "warn", title: "When to pass", x: "Very extended price, wide spread, thin Level 2, repeated halts, or price under $2. Two or more together usually mean the right decision is to pass." }
          ],
          check: { q: "A stock is already +180% today with strong news and you are flat. Best action?", options: ["Enter full size before it runs more", "Chasing here is high risk — wait for a fresh setup or pass", "Enter with a very far stop and hope"], a: 1, why: "Large extension is a risk factor, not an opportunity. Chasing it is FOMO." }
        },
        m2l5: {
          title: "No-trade filters",
          sections: [
            { t: "p", x: "Not every opportunity deserves a trade. These rules protect you from the worst ones:" },
            { t: "ul", items: ["Price under $2 or erratic trading.", "RVOL under 3x with no clear reason.", "No known catalyst.", "Wide spread and thin Level 2.", "Already extended far beyond a reasonable entry.", "Weak overall market or a major economic release imminent.", "Downtrend or repeated halts.", "You are emotional or just coming off a loss."] },
            { t: "call", tone: "info", title: "Practical rule", x: "If two or more of these are true, the likely right decision is to skip the stock today." }
          ],
          check: { q: "Multiple red flags (wide spread, thin book, +150% already). Best likely action?", options: ["Full size because volatility is opportunity", "Pass and wait for a cleaner setup", "Enter without a stop so volatility cannot take you out"], a: 1, why: "The more risk factors stack up, the lower the quality of the opportunity. Passing is part of the strategy." }
        }
      },
      quiz: [
        { q: "RVOL 6x means:", options: ["The stock is up 6%", "Volume is 6 times the typical volume at this time", "The spread is 6 cents"], a: 1, why: "RVOL compares today's volume with the normal volume for the same time." },
        { q: "Which stock best fits the five filters?", options: ["$12, +4%, RVOL 1.2x, 50M float, no news", "$3.5, +18%, RVOL 7x, 4M float, new contract news", "$0.80, +70%, RVOL 10x, 2M float, social promotion"], a: 1, why: "Price in range, strong change, high RVOL, low float and a clear catalyst." },
        { q: "A low float tends to produce:", options: ["Faster price moves and higher volatility", "A consistently tight spread", "More stability"], a: 0, why: "Fewer available shares means the same orders move price more." },
        { q: "A stock has repeated trading halts today. That means:", options: ["A guaranteed opportunity because it is rising", "High risk and potential slippage — best to pass", "You should buy full size"], a: 1, why: "Repeated halts make exits harder and increase slippage risk." }
      ]
    },

    /* ---------------- m3 ---------------- */
    m3: {
      title: "Chart Reading: VWAP, EMA 9 & Key Levels",
      desc: "Timeframes, VWAP, EMA 9, support/resistance and key levels, the Break → Retest → Hold pattern, and false breakouts.",
      lessons: {
        m3l1: {
          title: "Multiple timeframes: 4H / 15m / 1m / 10s",
          sections: [
            { t: "p", x: "Do not read one timeframe in isolation. Higher timeframes give context and trend; lower timeframes time your entry and exit." },
            { t: "table", head: ["Timeframe", "Use"], rows: [["4H", "Overall trend and major levels"], ["15m", "Daily context and key support/resistance"], ["1m", "Setup, entry, stop and HOD"], ["10s", "Micro-timing of entries/exits"]] },
            { t: "call", tone: "info", title: "Rule", x: "The smaller the timeframe, the more noise. Use it for timing, not for defining the main trend." }
          ],
          check: { q: "Best timeframe for overall trend and major levels?", options: ["10-second chart", "4-hour and 15-minute charts", "30-second chart only"], a: 1, why: "Higher timeframes filter noise and show context; small ones are for execution." }
        },
        m3l2: {
          title: "VWAP — volume-weighted average price",
          sections: [
            { t: "p", x: "VWAP is the average price weighted by volume, calculated from the start of the session. Institutions use it as an execution benchmark, so it acts as a magnet and trend reference." },
            { t: "ul", items: ["Price above VWAP = buyers generally in control.", "Price below VWAP = sellers generally in control.", "Reclaiming VWAP on strong volume and holding above it = potential strength.", "Losing VWAP on heavy selling volume = weakness and invalidation of the long thesis."] },
            { t: "call", tone: "ok", title: "VWAP in small caps", x: "One of the most important intraday levels. Use it as a reference; don't demand price move far away before you enter — good setups form near it." }
          ],
          check: { q: "Price was above VWAP, then broke below with a large red candle on heavy volume. This means:", options: ["A strong buy signal", "Weakness and higher odds of continuation lower — the long thesis is hurt", "Nothing important"], a: 1, why: "Losing VWAP on heavy selling volume is negative for longs." }
        },
        m3l3: {
          title: "EMA 9 — the fast exponential moving average",
          sections: [
            { t: "p", x: "EMA 9 weights the last 9 candles more heavily on recent prices. It is fast and used for trend direction and pullback entries." },
            { t: "ul", items: ["Uptrend: price above EMA 9 and the EMA rising; dips to it can offer entries.", "Downtrend: the reverse — EMA 9 above price.", "Extended far from EMA 9: entries become riskier because a mean reversion is likely.", "EMA 9 alone is not a signal — confirm with a level, volume and order flow."] },
            { t: "call", tone: "info", title: "Stacked timeframes", x: "When EMA 9 on both 1m and 15m sits under price and rises together, context is stronger." }
          ],
          check: { q: "Strong uptrend, price pulls back to EMA 9 on 1m and prints a green candle. Best read?", options: ["A potential with-trend entry above the candle high, stop under its low", "Sell immediately because price dipped", "Wait for a long collapse below the EMA"], a: 0, why: "An EMA 9 hold in an uptrend with a confirmation candle is a with-trend setup, provided volume and a logical stop." }
        },
        m3l4: {
          title: "Support, resistance and key levels",
          sections: [
            { t: "p", x: "Support is a zone where down-moves pause and buying appears. Resistance is where up-moves pause and selling appears. Keep your chart clean — only levels that matter:" },
            { t: "ul", items: ["High of day (HOD) and low of day.", "Session open and pre-market high/low.", "Prior day high/low and previous close (PDC).", "Whole-dollar levels such as $5.00 and $6.00.", "Supply/demand zones from earlier strong candles.", "VWAP and EMA 9 as dynamic levels."] },
            { t: "p", x: "Treat levels as zones, not magic lines. A level can break and fail; failure does not mean the end." }
          ],
          check: { q: "Resistance is more accurately described as:", options: ["A zone where price previously reacted", "A line that can never break", "A random number"], a: 0, why: "Support/resistance are interaction zones — that is why retests and fakeouts happen." }
        },
        m3l5: {
          title: "Break → Retest → Hold (the core setup)",
          sections: [
            { t: "p", x: "One of the core entry patterns: price breaks a resistance level, comes back to test it, then holds above it." },
            { t: "steps", items: [{ title: "Break", x: "Price clears a clear resistance on strong volume with a decisive close above." }, { title: "Retest", x: "Price returns to the former resistance zone; watch whether sellers appear." }, { title: "Hold", x: "Price holds above the level (bullish candle / rejection of lower prices) without closing back below." }, { title: "Entry", x: "Above the hold candle's high (or on a strong bullish close); stop below the retest candle low / the level with a small buffer." }] },
            { t: "call", tone: "ok", title: "Why the retest is better", x: "Entering the retest improves reward-to-risk versus chasing the first break, and if the hold fails the breakout may be false." },
            { t: "call", tone: "warn", title: "Do not anticipate", x: "Wait for the hold signal instead of entering before it and hoping. A trade without a logical stop is not a trade." }
          ],
          check: { q: "Best entry in Break → Retest → Hold?", options: ["On the first close above resistance with no confirmation", "After the retest holds above the level: above the hold candle's high", "After price runs far away from the level"], a: 1, why: "The hold after the retest confirms the break and gives a clear stop." }
        },
        m3l6: {
          title: "False breakout (fakeout)",
          sections: [
            { t: "p", x: "A false breakout happens when price breaks a key level, fails to hold above it and quickly slips back below. The trap catches impatient breakout buyers." },
            { t: "ul", items: ["Warning signs: weak volume on the break, large offers above the level, long upper wicks, or a fast close back below.", "If you are in a trade entered on a failing break: execute your stop without hesitation; never average down.", "A failed breakout is not the end of the day — protect capital and wait for a fresh setup."] },
            { t: "call", tone: "warn", title: "Most expensive habit", x: "Trying to rescue a loser by adding size or moving the stop is the fastest path to a large loss." }
          ],
          check: { q: "Price breaks resistance then closes back below it on heavy selling volume. Best action?", options: ["Treat the break as failed: stay out, or exit if in", "Buy more because it is cheaper now", "Move the stop lower and call it an investment"], a: 0, why: "A failed break invalidates the breakout thesis. Respect the stop." }
        }
      },
      quiz: [
        { q: "Above VWAP on strong volume and holding. Closest read?", options: ["Bullish control by buyers", "Bearish trend", "No meaning"], a: 0, why: "Holding above VWAP with volume supports the bullish case." },
        { q: "In Break → Retest → Hold, the logical stop is:", options: ["Above your entry", "Below the retest/hold candle low or below the level", "A fixed −50 cents for every trade"], a: 1, why: "The stop marks invalidation of the pattern, under the level that supports it." },
        { q: "A break that fails and closes back below the level on heavy selling volume is called:", options: ["Absorption", "False breakout", "Scale out"], a: 1, why: "Failed break + quick return below = false breakout." },
        { q: "Price is far above EMA 9 in an uptrend. Entering now is:", options: ["Always excellent", "Riskier because price is extended and may need a pullback", "Impossible"], a: 1, why: "Being extended from the moving average raises pullback risk." }
      ]
    },

    /* ---------------- m4 ---------------- */
    m4: {
      title: "Order Flow: Level 2 & Time & Sales",
      desc: "Reading the order book and the tape: walls, absorption, distribution, bid disappearance, and linking order flow to entries and exits.",
      lessons: {
        m4l1: {
          title: "Level 2 — the map of supply and demand",
          sections: [
            { t: "p", x: "Level 2 shows the order book: every resting bid and ask at each price with size and often the venue/market maker. It is the X-ray of real liquidity." },
            { t: "ul", items: ["Offer wall: a large sell order at a price acting as a temporary ceiling.", "Bid wall / floor: a large buy order supporting price from below.", "Walls are not permanent — they can be pulled or refreshed at any moment."] },
            { t: "call", tone: "info", title: "Use it for context", x: "Where is liquidity that could stop your move? Where is support that could protect your stop? Decisions must still come from the chart and your risk plan." }
          ],
          check: { q: "A huge sell order sits above your planned entry. What should you consider?", options: ["It guarantees upside", "It is a supply ceiling that may block or slow your target — account for it in your plan", "It means buy full size"], a: 1, why: "A large offer wall can cap price; factor it into your target and R:R." }
        },
        m4l2: {
          title: "Time & Sales — reading the tape",
          sections: [
            { t: "p", x: "Time & Sales prints every executed trade: price, size and whether it hit the Bid (sell) or lifted the Ask (buy)." },
            { t: "ul", items: ["Green/uptick prints on the Ask = buyers lifting offers.", "Red/downtick prints on the Bid = sellers hitting bids.", "Sequence and size matter: a 50,000-share print on the Bid outweighs ten tiny green prints.", "Read the tape together with Level 2 and the candles — never alone."] },
            { t: "call", tone: "ok", title: "Speed, size and context", x: "Strong flow shows as repeated lifting of an offer or rising selling into the Bid. Context beats colour." }
          ],
          check: { q: "Tape shows repeated large sells on the Bid and only tiny buys on the Ask. Closest read?", options: ["Selling pressure / distribution into retail buyers", "Strong buying pressure", "The tape has no meaning"], a: 0, why: "Large Bid prints plus tiny buys = distribution / weakness." }
        },
        m4l3: {
          title: "Key order-flow patterns",
          sections: [
            { t: "p", x: "Recurring patterns on Level 2 and Time & Sales that add confirmation or warning:" },
            { t: "ul", items: ["🟢 Absorption: a large offer is steadily eaten while the Bid underneath holds. When the offer disappears, price can jump. One of the strongest entry confirmations.", "🔴 Distribution: large sells into the Bid mixed with small green buys while price stalls. A large seller unloading into retail.", "⚠️ Bid disappearance: a large resting bid is suddenly pulled → the floor is gone and price can drop fast.", "🚫 Stacked offers: multiple large offers at close prices = strong resistance; don't expect a clean break without absorption."] },
            { t: "call", tone: "warn", title: "Walls can be fake", x: "Level 2 changes in fractions of a second and large orders can be pulled. Never rely on it alone; use limit orders and a clear stop." }
          ],
          check: { q: "A large offer is eaten bit by bit while the Bid beneath holds, then the offer vanishes. What is this?", options: ["Absorption and potential strength", "Distribution", "Bid disappearance"], a: 0, why: "Sustained buying into a large offer with a steady Bid = absorption; its disappearance can spark a move." }
        },
        m4l4: {
          title: "Linking order flow to entries and exits",
          sections: [
            { t: "p", x: "Order flow is a confirmation and management layer, not a decoration:" },
            { t: "ul", items: ["Before entry: check whether a large offer sits between you and your target — adjust the target or R:R.", "Before entry: a strong Bid beneath you reduces risk and gives a logical stop area.", "In the trade: watch for offer absorption (positive) or large distribution prints (negative).", "If the big Bid disappears or the tape turns heavy red, exit partially/fully or tighten your stop per plan.", "Prefer limit orders for exits, especially in thin books."] },
            { t: "call", tone: "info", title: "Ideal scenario", x: "Clean chart setup + supportive order flow + calculated risk. If one is missing, reduce size or pass." }
          ],
          check: { q: "You are long and a large Bid suddenly disappears while heavy red prints hit the Bid. Best response?", options: ["Wait and hope", "Review the trade: partial/full exit or tighter stop according to your plan", "Buy more as it falls"], a: 1, why: "Bid disappearance plus heavy selling invalidates the thesis. The plan and stop decide." }
        }
      },
      quiz: [
        { q: "An offer wall is:", options: ["A large buy order below price", "A large sell order above price", "A trading halt"], a: 1, why: "An offer wall is a large ask acting as a temporary ceiling." },
        { q: "Absorption of a sell wall with a steady Bid, then the wall vanishes, suggests:", options: ["Potential strength", "Strong bearish signal", "Nothing"], a: 0, why: "Absorption can precede an upward move once supply clears." },
        { q: "A large Bid disappearing suddenly means:", options: ["Liquidity improved", "The floor weakened; faster downside risk", "A confirmed rally"], a: 1, why: "Bid disappearance is a warning sign." },
        { q: "Large sells on the Bid with tiny buys on the Ask while price stalls is:", options: ["Absorption", "Distribution", "Stacked offers"], a: 1, why: "Large selling into small buyers is distribution." }
      ]
    },

    /* ---------------- m5 ---------------- */
    m5: {
      title: "Risk Management",
      desc: "Entry/stop/target, position sizing, R and R:R, daily limits, scaling out, FOMO and overtrading, and your written trading plan.",
      lessons: {
        m5l1: {
          title: "The core equation: entry / stop / target",
          sections: [
            { t: "p", x: "Before any trade, these numbers must be written down:" },
            { t: "kv", items: [{ k: "Entry", v: "The price at which your signal triggers the trade." }, { k: "Stop loss", v: "The invalidation level (below a low/support/candle) — exit is mandatory." }, { k: "Target", v: "At least a first realistic target based on a level or R:R." }] },
            { t: "call", tone: "warn", title: "No trade without a stop", x: "Never buy first and look for a stop later. No logical stop = no trade." },
            { t: "p", x: "The stop is not random or a fixed number for every trade: it is the point where the idea is wrong. If you would not accept losing that much to let the idea play out, your size is too large." }
          ],
          check: { q: "The logical stop for a long is:", options: ["Below the invalidation level (low/support/candle), not a random fixed number", "Always −5%", "Above the entry"], a: 0, why: "A stop is logical when it represents invalidation, read from the chart." }
        },
        m5l2: {
          title: "Position sizing",
          sections: [
            { t: "p", x: "Position sizing keeps the loss known in advance if the stop triggers." },
            { t: "call", tone: "ok", title: "The two formulas", x: "Risk $ = account × risk %  |  Shares = Risk $ ÷ (Entry − Stop)" },
            { t: "p", x: "Example: $5,000 account, 0.5% risk = $25. Entry $5.00, stop $4.90 (a $0.10 stop). Shares = 25 ÷ 0.10 = 250. Position value = $1,250 (25% of the account)." },
            { t: "ul", items: ["Same risk $ does not mean the same share count: tighter stop → more shares.", "Common learning range: 0.25%–0.75% risk per trade (higher requires proven experience).", "Keep total position value within account/broker limits.", "Include commissions and expected slippage in your thinking."] },
            { t: "call", tone: "info", title: "Try it", x: "The interactive risk calculator does this math for you." }
          ],
          check: { q: "$10,000 account, 1% risk ($100), entry $20, stop $19.50. How many shares?", options: ["100", "200", "500"], a: 1, why: "Stop distance $0.50 → 100 ÷ 0.50 = 200 shares; total risk $100." }
        },
        m5l3: {
          title: "R, R:R and the daily limit",
          sections: [
            { t: "p", x: "Think in R to keep decisions clear:" },
            { t: "ul", items: ["1R = the amount you risk on the trade. Risk $25 → 1R = $25.", "R:R = (Target − Entry) ÷ (Entry − Stop). Entry 5.00, stop 4.90, target 5.30 → 3R.", "An unrealistic far target is not real R:R — the target must be reachable by the stock's actual movement.", "Daily loss limit: e.g. 2–3% or 3R. Hit it → stop for the day, no exceptions.", "Maximum trades per day — prevents overtrading."] },
            { t: "p", x: "Expectancy = (Win% × AvgWinR) − (Loss% × AvgLossR). Example: 50% win rate, 2R average win, 1R average loss → 0.5×2 − 0.5×1 = +0.5R per trade." },
            { t: "call", tone: "info", title: "Win rate is not the whole story", x: "A lower win rate with high R:R can be profitable, and vice versa. What matters is expectancy over a large sample." }
          ],
          check: { q: "You hit your daily loss limit with time left in the session. What now?", options: ["Stop trading for today", "Increase size to win it back", "Take smaller and smaller trades"], a: 0, why: "The daily limit is a pre-committed red line protecting capital and psychology." }
        },
        m5l4: {
          title: "Scaling out and managing the trade",
          sections: [
            { t: "p", x: "You do not have to exit all at once. Scaling out locks in part of the profit and reduces risk on the remainder:" },
            { t: "ul", items: ["Partial exit at a first target (e.g. 1R or a key high/resistance).", "Then move the stop to breakeven or trail it with structure (higher low) on the runner.", "Manual exit: if the reason for entry is gone or order flow reverses, exit even before the stop.", "Time stop: exit or reduce if nothing happens after a set number of candles.", "Never move the stop further away."] },
            { t: "call", tone: "warn", title: "Plan your exits in advance", x: "Partial-exit percentages and targets are decided before entry, not improvised on the screen." }
          ],
          check: { q: "Main purpose of scaling out?", options: ["Lock in part of the profit and lower risk on the rest", "Guarantee a win on every trade", "Increase loss if price reverses"], a: 0, why: "Scaling converts some open profit into realised profit and reduces exposure to a reversal." }
        },
        m5l5: {
          title: "FOMO, overtrading and revenge trading",
          sections: [
            { t: "p", x: "Most account damage is behavioural, not analytical:" },
            { t: "ul", items: ["FOMO: entering after the move has started and price is extended. If you missed it, let it go — wait for a fresh setup.", "Overtrading: too many trades with no qualifying setup. Set a daily trade cap and pause after consecutive losses.", "Revenge trading: doubling size after a loss to recover fast. Take a 30–60 minute break and review.", "Euphoria sizing: increasing size after a winning streak. Keep risk % fixed and update monthly at most.", "Averaging down: adding to a loser or moving the stop. The stop stays where it belongs."] },
            { t: "call", tone: "ok", title: "Discipline is structure, not feelings", x: "Written rules + real stop orders + forced breaks + a journal." }
          ],
          check: { q: "After a loss you feel the urge to open a big trade immediately to recover. This is called:", options: ["Revenge trading", "Position sizing", "Scaling out"], a: 0, why: "That is revenge trading; the fix is a forced break and respecting the daily loss limit." }
        },
        m5l6: {
          title: "Trading plan and journal",
          sections: [
            { t: "p", x: "A written plan is the difference between trading and gambling. Include:" },
            { t: "ul", items: ["Universe/filter: small caps passing the five-filter checklist.", "Setups: Break→Retest→Hold, VWAP bounce/reclaim, EMA 9 pullback.", "Entry/stop/target/size rules and examples.", "Risk: per-trade %, daily loss limit, max trades.", "Hours: first two hours of the session; when to stop.", "Journal: before/after chart, reason for entry, exit, result, rule adherence, lesson."] },
            { t: "p", x: "Weekly review: go through the week's trades, find strengths, weaknesses and repeated mistakes, and choose one improvement for next week." }
          ],
          check: { q: "The most important part of a journal?", options: ["Recording adherence, reasons and lessons — not just P&L", "Only counting winning trades", "Hiding losing trades"], a: 0, why: "The journal is a learning tool: adherence and reasoning matter more than a single day's result." }
        }
      },
      quiz: [
        { q: "$5,000 account, 0.5% risk, entry $5.00, stop $4.90. Shares?", options: ["125", "250", "500"], a: 1, why: "Risk $25; stop distance $0.10 → 25 ÷ 0.10 = 250 shares." },
        { q: "Entry $10, stop $9.50, target $11. R:R?", options: ["1R", "2R", "3R"], a: 1, why: "(11−10) ÷ (10−9.50) = 1 ÷ 0.5 = 2R." },
        { q: "Best behaviour after two consecutive losses?", options: ["Double size to recover", "Short break and review adherence", "Open five quick trades"], a: 1, why: "A pause and review prevent revenge trading." },
        { q: "The purpose of scaling out is to:", options: ["Lock in part of the profit and reduce risk on the rest", "Increase size", "Move the stop further away"], a: 0, why: "Scaling out realises some profit and lowers exposure." }
      ]
    },

    /* ---------------- m6 ---------------- */
    m6: {
      title: "Psychology & Discipline",
      desc: "Fear, greed and stress, sticking to the plan, demo before real money, and a daily routine.",
      lessons: {
        m6l1: {
          title: "Fear, greed and stress",
          sections: [
            { t: "p", x: "Psychology is not optional in scalping — it is part of the strategy. Fear and greed push you off plan." },
            { t: "ul", items: ["Fear: hesitation on entries or exiting too early.", "Greed: oversizing, raising targets, cancelling planned partials.", "Stress: cancelling stops or freezing while losses grow.", "Boredom: low-quality trades in a quiet market."] },
            { t: "call", tone: "info", title: "Control comes from structure", x: "Small fixed risk, real stop orders, written rules and forced breaks after limits." }
          ],
          check: { q: "What best reduces emotional decisions during a trade?", options: ["Written rules, real stop orders and small risk", "Staring at the chart with no plan", "Changing size based on feelings"], a: 0, why: "Pre-committed structure reduces on-the-fly decisions." }
        },
        m6l2: {
          title: "Sticking to the plan",
          sections: [
            { t: "p", x: "Mistakes are normal; repeating the same mistake is the difference between a trader and a gambler. Commitment means:" },
            { t: "ul", items: ["Enter only when setup conditions are met; skip what does not qualify.", "Execute stops and targets as planned.", "A small controlled loss is part of trading, not an insult.", "Grade yourself on adherence, not on one trade's outcome.", "After two consecutive losses: 30–60 minute break and review."] },
            { t: "call", tone: "ok", title: "Definition of a good trade", x: "A good trade is one executed according to plan. P&L is a long-run result, not a grade on you." }
          ],
          check: { q: "A good scalping trade is:", options: ["Only a winning trade", "A trade executed according to a clear plan with defined risk, even if it loses", "A trade entered on a strong feeling"], a: 1, why: "Process adherence is what builds long-run results." }
        },
        m6l3: {
          title: "Demo before real money",
          sections: [
            { t: "p", x: "The demo account is your right to train without losing money. As the community puts it: you do not have to lose money to learn." },
            { t: "ul", items: ["Treat the demo seriously: same size logic, same rules, same journal.", "Move to real money only after you have proven adherence and consistency over enough time.", "If you go live, start tiny (the community mentions around $500 and very small share sizes such as up to 5 shares at first) and scale slowly.", "If strategy or psychology breaks down, go back to demo."] },
            { t: "call", tone: "warn", title: "Beware of this advice", x: "Anyone telling you to go live with real money 'to learn' — walk away. Losing real money while still learning is not a necessary fee." }
          ],
          check: { q: "When do you move from demo to a real account?", options: ["After the first winning demo trade", "After enough time proving adherence and consistent execution of the strategy on demo", "After hearing about a strong opportunity"], a: 1, why: "The transition is based on evidence of discipline and readiness, not one trade or a hot tip." }
        },
        m6l4: {
          title: "The daily trader routine",
          sections: [
            { t: "p", x: "A consistent routine makes a big difference:" },
            { t: "steps", items: [{ title: "Pre-market", x: "Check session times and economic news; run the scanner and build a watchlist of 2–5 names." }, { title: "Plan", x: "Write entry, stop, target and size per stock; set the daily loss limit and trade cap." }, { title: "During the session", x: "Stay focused, follow the plan, no chasing or boredom trades. Note ideas." }, { title: "After the session", x: "Review trades, save charts, write lessons." }, { title: "Weekly", x: "Full performance review and one improvement point." }] },
            { t: "call", tone: "info", title: "No trade is a decision", x: "Trading is not a daily race. Some days have no qualifying setup — sitting out is the right trade." }
          ],
          check: { q: "The first practical step before the open?", options: ["Buy the first top gainer you see", "Prepare a filtered watchlist and write the plan for each stock", "Open a trade and figure out the stop later"], a: 1, why: "Preparation turns your decisions from screen reactions into a calculated plan." }
        }
      },
      quiz: [
        { q: "Overtrading means:", options: ["Taking too many trades without qualifying conditions", "Scaling out", "Widening the stop"], a: 0, why: "Overtrading is usually driven by boredom, FOMO or revenge." },
        { q: "A big move leaves without you. Best action?", options: ["Chase it at any price", "Let it go and wait for a fresh setup", "Enter full size to make up for it"], a: 1, why: "Chasing is FOMO. Another setup always comes." },
        { q: "Moving to a real account should happen:", options: ["After a demo period proving discipline and execution", "After two days", "When a friend shares a hot ticker"], a: 0, why: "Serious demo work is a precondition for real money." },
        { q: "After the session you should:", options: ["Review trades and record lessons", "Forget the whole day", "Open a recovery trade"], a: 0, why: "Daily and weekly review drive improvement." }
      ]
    },

    /* ---------------- m7 ---------------- */
    m7: {
      title: "Platforms & Practical Steps",
      desc: "Community tools, the three starting steps, workshop/private sessions and live schedule, and protecting yourself from scams.",
      lessons: {
        m7l1: {
          title: "Community tools",
          sections: [
            { t: "p", x: "Tools mentioned in the Calm Capital community FAQ (always check the official Discord for updates):" },
            { t: "ul", items: ["TrendVision: scanner, alerts, news and ticker research inside Discord.", "Webull: charts and analysis.", "Interactive Brokers (IBKR) and TWS: execution, with community videos on registration and setup.", "CPRO: a broker described as available to open from Egypt.", "Sahm: an app mentioned as offering free Level 2 after registration.", "Stream Deck or a joystick alternative: fast execution shortcuts."] },
            { t: "call", tone: "info", title: "Each platform has an explainer channel", x: "The community says every platform has its own channel — ask there. Links are in the Community FAQ tab." }
          ],
          check: { q: "What is the official source for platform and schedule updates?", options: ["The official Discord and its channels", "Random internet posts", "Private messages"], a: 0, why: "Official updates come from the community's official channels." }
        },
        m7l2: {
          title: "The community's starting steps",
          sections: [
            { t: "p", x: "The path the community recommends:" },
            { t: "steps", items: [{ title: "Ahmed's educational videos", x: "Watch as many as possible on YouTube, write down your questions, review the playlist." }, { title: "Discord and live trading", x: "The community describes a $45/month VIP membership including the scanner — daily live trading with mentors." }, { title: "Workshop or private session", x: "Offline workshop, Private Online, or both, to connect theory with practice and ask your questions." }, { title: "Demo, then real", x: "Practice on demo until adherence is solid, then go live small." }] },
            { t: "call", tone: "warn", title: "Important note", x: "Membership and workshops are paid offerings of the Calm Capital group and details may change. Verify prices and dates through official links. This app is useful for learning even before any subscription." }
          ],
          check: { q: "What is the first step recommended before any subscription?", options: ["Subscribe immediately", "Watch the educational videos and collect questions", "Open a real account"], a: 1, why: "Videos come first because they are the foundation for the live sessions and workshops." }
        },
        m7l3: {
          title: "Workshop, private sessions and live schedule",
          sections: [
            { t: "p", x: "Summary from the community FAQ (verify details and dates on the official Discord):" },
            { t: "table", head: ["Item", "Details as stated in the community"], rows: [["Offline workshop (US Stocks Scalping)", "4 hours: 2.5h theory + 1.5h practical — basics, stock selection, chart analysis, order flow, risk management. Runs periodically on Fridays."], ["Private Online", "2-hour session, $100, beginners usually need about 3 sessions; scheduled directly with the mentor after watching the videos and preparing questions."], ["Daily live trading", "Weekly schedule: Ahmed an hour before the open daily; Daif (psychology) Sundays; Sayed Tue/Thu; Mostafa Wed/Fri; Khaled El-Kady Sat/Mon."]] },
            { t: "call", tone: "warn", title: "If live sessions do not play", x: "Per the FAQ: from outside Egypt you may need a VPN to watch the stream. Inside Egypt, contact the community team (Shorouk or Omar)." }
          ],
          check: { q: "Length of the offline US Stocks Scalping workshop?", options: ["2 hours", "4 hours (2.5 theory + 1.5 practical)", "A full day"], a: 1, why: "Per the FAQ: 4 hours, including 1.5 hours of practical application." }
        },
        m7l4: {
          title: "Safety: avoid scams",
          sections: [
            { t: "p", x: "One of the most important points in the FAQ: protect your account and money. The team does not DM members asking for money or selling services." },
            { t: "ul", items: ["Anyone claiming to be from the team (Ahmed/Shorouk/Khaled…) who DMs you asking for money or selling signals/subscriptions is likely a scam.", "Payments only via official channels and links.", "The team does not take a share of profits or ask for transfers to personal accounts.", "Never send payment details, passwords or verification codes to anyone.", "Do not trust an account just because it uses a team member's name or photo — fake accounts exist.", "If contacted privately: do not pay, do not share data, and report it via official channels."] },
            { t: "call", tone: "warn", title: "Clear red flag", x: "Anyone promising guaranteed profits or 'entry into a trade' for a fee is not teaching — it is a scam." }
          ],
          check: { q: "An account claiming to be from the Calm Capital team DMs you for a subscription transfer. What do you do?", options: ["Transfer quickly before the offer closes", "Do not pay, share nothing, verify through official channels and report it", "Send a photo of your card"], a: 1, why: "That is a scam pattern. Payments only via official links." }
        }
      },
      quiz: [
        { q: "The community's first step?", options: ["Open a real account", "Watch Ahmed's educational videos", "Buy stocks"], a: 1, why: "Videos first, then questions, live sessions and the workshop." },
        { q: "Someone DMs you offering paid signals claiming to be from the team. You:", options: ["Transfer money", "Refuse and report through official channels", "Share your account credentials"], a: 1, why: "The team does not sell services or request transfers in private." },
        { q: "The Private Online session length is:", options: ["30 minutes", "2 hours", "4 hours"], a: 1, why: "Per the FAQ: a 2-hour session." },
        { q: "Per the FAQ, if you are outside Egypt and the live stream does not work:", options: ["You may need a VPN", "You only need to change browser", "You must pay again"], a: 0, why: "The FAQ notes viewers abroad often need a VPN." }
      ]
    },

    /* ---------------- m8 ---------------- */
    m8: {
      title: "Platform Setup: IBKR/TWS & CPRO/cPro",
      desc: "Account types and pricing, market data (L1/L2/DOM/Time & Sales), advanced charts, scanner & watchlists, hotkeys and attached orders, workspace organisation, plus opening a CPRO account, the free cPro demo and configuring cPro.",
      lessons: {
        m8l1: {
          title: "Cash vs Margin accounts — and the 2026 rule change",
          sections: [
            { t: "p", x: "Before opening a brokerage account you choose the account type. A cash account trades only your own available funds; a margin account lets you borrow from the broker (leverage) with margin requirements and bigger risk." },
            { t: "ul", items: ["Cash account: you buy with settled funds. US stock settlement is T+1 (one business day). Buying with unsettled funds and selling before settlement can trigger a Good Faith Violation (GFV).", "Margin account: leverage and short selling, with margin monitored during the day. Leverage magnifies losses just like gains — size comes from allowed risk, not from available borrowing power.", "2026 update: FINRA Regulatory Notice 26-10 (April 2026) replaced the old day-trading margin requirements — including the Pattern Day Trader definition and the $25,000 minimum — with Intraday Margin Standards, effective June 4, 2026, with a phase-in period for firms until October 20, 2027.", "In practice: no $25,000 day-trading minimum and no trade-count PDT designation in the new framework; instead your broker monitors equity during the session against your actual positions. Any intraday margin deficit must be covered as promptly as possible.", "Note: some brokers may still apply the old rules until their phase-in completes, and brokers can impose stricter house requirements. A $2,000 minimum to use margin (Reg T) generally remains — ask your broker what actually applies."] },
            { t: "call", tone: "info", title: "For the new scalper", x: "Start on a paper account. Ask your broker two questions: are you applying the new intraday margin standards or the old rules, and what are your margin/maintenance requirements?" },
            { t: "call", tone: "warn", title: "Rules change", x: "Account rules and fees vary by country, account type and broker. This lesson is educational, dated December 2026 — verify with FINRA and your broker before opening an account." }
          ],
          check: { q: "Under FINRA's 2026 update, what replaced the $25,000 minimum and the Pattern Day Trader designation?", options: ["Intraday Margin Standards that monitor equity during the session", "A $10,000 daily trading minimum", "A full ban on day trading"], a: 0, why: "Regulatory Notice 26-10 replaced old day-trading margin rules with intraday margin standards, phased in by October 2027." }
        },
        m8l2: {
          title: "IBKR Pro vs Lite · Fixed vs Tiered",
          sections: [
            { t: "p", x: "Interactive Brokers offers more than one account type and commission structure. The choice affects scalping costs and execution quality, especially with many trades." },
            { t: "table", head: ["Option", "Idea", "Notes"], rows: [["IBKR Lite", "Zero commission on US stocks in eligible markets", "Uses payment for order flow (PFOF); availability varies by country/client — check yours"], ["IBKR Pro", "Explicit commissions + advanced routing and professional tools", "Usually the active trader's choice for execution quality"], ["Fixed Pricing", "Flat per-share commission with min/max per order", "Easier to calculate and predict"], ["Tiered Pricing", "Variable commission by monthly volume", "Can be cheaper for very active traders; harder to predict"]] },
            { t: "call", tone: "info", title: "Commissions are part of the equation", x: "Many trades × small cost = a real monthly number. Price commissions into your R:R and risk plan." },
            { t: "call", tone: "warn", title: "Figures are indicative and change", x: "Fees and account type availability vary by country and account-opening date. Check IBKR official pages. Community videos on IBKR registration and TWS setup are linked in the Community FAQ." }
          ],
          check: { q: "Which IBKR pricing model charges a flat amount per share with min/max per order?", options: ["Tiered", "Fixed", "Paper"], a: 1, why: "Fixed = flat per-share commission with min/max; Tiered varies with monthly volume." }
        },
        m8l3: {
          title: "Market data: Level 1, Level 2, DOM and Time & Sales",
          sections: [
            { t: "p", x: "To read liquidity in small caps properly, distinguish four data layers in a platform like TWS:" },
            { t: "kv", items: [{ k: "Level 1", v: "Best bid/ask, last price and volume. Enough to monitor names; not enough to read walls." }, { k: "Level 2 — Market Depth", v: "Full order book: bid and ask sizes at multiple price levels with venues." }, { k: "DOM — Depth of Market", v: "A price ladder showing depth, where you can enter orders with one click and see your working orders on the ladder." }, { k: "Time & Sales", v: "The tape of every print: price, size and whether it hit the Bid or lifted the Ask." }] },
            { t: "ul", items: ["Level 2 and DOM usually require a paid market-data subscription for the exchanges where the stock trades.", "Alternatives exist: the Sahm app was mentioned in the community as offering free Level 2 after registration, and brokers may include some data depending on account type.", "Without the right data, reading absorption, walls and sudden bid disappearance is guesswork."] },
            { t: "call", tone: "warn", title: "Data is a cost", x: "Monthly data fees and commissions belong in your trading cost budget. Determine what you actually need on demo first." }
          ],
          check: { q: "The screen that displays price as a ladder and lets you enter orders and see working orders on it is:", options: ["Time & Sales", "DOM (Depth of Market)", "Watchlist"], a: 1, why: "DOM = Depth of Market: the price ladder with depth and fast order entry." }
        },
        m8l4: {
          title: "Advanced charts: EMA, VWAP and levels",
          sections: [
            { t: "p", x: "In TWS or any advanced charting platform, a clean chart beats a crowded one. The minimum for scalping:" },
            { t: "ul", items: ["Candlesticks on the right timeframes: 1m for entries, 15m for context, 4H for the bigger trend; 10s for micro execution.", "Volume always visible below the chart.", "EMA 9 on the execution chart (optionally 15m for confirmation), and session VWAP on active small caps.", "Key levels: HOD, open, pre-market high/low, prior close, whole-dollar levels, supply/demand zones.", "Alerts on key levels instead of staring; save a chart template to return quickly to the same layout."] },
            { t: "call", tone: "ok", title: "Quick recipe", x: "Candles + volume + EMA 9 + VWAP + horizontal key levels = a clean chart covering most pre-trade needs. Extra indicators add clutter, not skill." }
          ],
          check: { q: "Session VWAP is calculated from:", options: ["The start of the regular session", "The start of the week", "A trader's first trade"], a: 0, why: "Session VWAP starts at the regular-session open and acts as an intraday institutional reference." }
        },
        m8l5: {
          title: "Scanner and watchlists",
          sections: [
            { t: "p", x: "The platform scanner (or TrendVision) is where your day starts; the watchlist turns scanner output into something followable." },
            { t: "ul", items: ["Run the scanner pre-market with filters: price $2–$20, change +10% or more, RVOL/volume, float if available, trend.", "Track catalysts/news from the news feed or scanner, not from the chart alone.", "Watchlists: short lists (2–5 names) per category — today's list, watch, yesterday's names. Long lists create noise.", "Alerts at your levels (resistance break, support touch, HOD break) instead of staring.", "After the session, log what worked and what failed to improve your filter."] },
            { t: "call", tone: "info", title: "Ready scanner", x: "Save scanner filters as presets so you can launch the morning routine in one click." }
          ],
          check: { q: "Best shape for a daily scalping watchlist?", options: ["A short list of 2–5 names from the scanner with levels and alerts", "Every stock above $5", "Any ticker someone mentioned"], a: 0, why: "Short focused lists reduce distraction and improve attention." }
        },
        m8l6: {
          title: "Hotkeys and attached orders (Bracket)",
          sections: [
            { t: "p", x: "Fast execution is a double-edged sword: it saves seconds in scalping, but mistakes are expensive. Use it only when predefined and tested on demo." },
            { t: "ul", items: ["Hotkeys: shortcuts for ready orders — sell 50%, sell 25%, Cancel All, buy a preset quantity. Keep them few and deliberate.", "Order confirmation: leave it on while learning; remove it only after real practice on demo.", "Attached orders (Bracket): an entry order (limit/market) with an attached stop loss and take profit, linked with OCA (One-Cancels-All).", "Example: BUY 250 LMT @ 5.05 → once filled: SELL 250 STP @ 4.94 + SELL 250 LMT @ 5.27; one cancels the other.", "Attached orders rest on the broker's server — a big advantage if your connection drops.", "Stop Market in a thin small cap during fast moves can fill far away (slippage). Some traders use Stop Limit or judge by liquidity."] },
            { t: "call", tone: "warn", title: "No one-click without training", x: "Do not use one-click trading live while learning. Practise on demo until you know where every button is and what every order does." }
          ],
          check: { q: "The main benefit of attached orders?", options: ["Entry, stop and target are placed together automatically, so each trade has a clear exit plan", "They cancel the stop when price moves", "They double the position size"], a: 0, why: "Brackets turn the stop and target into real attached orders instead of relying on discipline under pressure." }
        },
        m8l7: {
          title: "Workspace optimisation",
          sections: [
            { t: "p", x: "A clean workspace is not a luxury — a cluttered screen makes the most important information (price and time) harder to read. A simple scalping layout:" },
            { t: "ul", items: ["The stock's 1m chart in the centre and the largest element.", "Level 2 / DOM next to the chart, Time & Sales below or beside it.", "Watchlist/scanner in a narrow sidebar.", "A fixed order ticket and P&L area, clearly separated from the order book.", "One workspace for pre-market monitoring, one for execution; save them with clear names.", "Reduce distractions during the session: notifications off, comfortable font size."] },
            { t: "call", tone: "info", title: "Layout test", x: "If you keep searching for the wrong button, the layout needs work. Practise your layout for a week on demo before going live." }
          ],
          check: { q: "The main rule of screen organisation?", options: ["Key tools (chart, L2, order entry) are clear and close without clutter, and the layout is saved", "As many windows as possible", "Every tool must be on a separate monitor"], a: 0, why: "The goal is reducing search time and improving decision speed — simplicity plus saved layouts." }
        },
        m8l8: {
          title: "CPRO: account opening and the free demo",
          sections: [
            { t: "p", x: "CPRO (the cPro platform powered by CAP it ALL) is a popular execution option in the Calm Capital community for US stocks, offered by Mondeum Capital (UK) Limited, authorised and regulated by the FCA (FRN 583632). The information below was checked against official pages in December 2026 and can change — always verify on the official site and in your account." },
            { t: "steps", items: [
              { title: "1) Register", x: "Sign up at the client portal portal.mondeumcapital.co.uk/register (or via the Calm Capital Stock Match page) and fill in your personal details." },
              { title: "2) Documents", x: "Upload a valid photo ID (passport / driving licence / national ID) and proof of address dated within 3 months (utility bill or bank statement)." },
              { title: "3) Review", x: "Typically 1–2 business days; you receive one email for the client portal and another with trading-platform credentials after activation." },
              { title: "4) Funding", x: "Minimum deposit for CPro is about $100 (vs $500 for DAS Trader Pro). Fund from a bank account in your own name only — no third-party transfers." },
              { title: "5) Platform activation", x: "Once the deposit arrives, an activation email brings the platform download links, username and temporary password." }
            ]},
            { t: "table", head: ["Account / platform", "Best for", "Official notes (Dec 2026)"], rows: [
              ["Active — CPro", "Active day traders (scalping)", "Up to 4:1 leverage during the session and 2:1 extended hours, with equity ≥ $100; hotkeys and L2 enabled by default."],
              ["Active — DAS Trader Pro", "Professional DAS traders", "$500 minimum; 4:1 leverage above $500, 1:1 below it."],
              ["Standard — CAP it ALL", "Swing / longer-term investors", "Cash or Standard Plus with leverage depending on type; a different platform from cPro."]
            ]},
            { t: "ul", items: [
              "Free demo: from the data-plans page capitall.pro/data-plan — a full cPro demo for 14 days with no credit card; the free plan uses 15-minute delayed data.",
              "The demo is ideal for memorising order buttons, hotkeys and the layout, but it does not reproduce live execution speed, slippage or order rejection.",
              "After the 14 days: ask your Account Manager or client services about an extension or reactivation.",
              "Demo accounts use the same platform; always check you are on an official capitall.trade / mondeumcapital.co.uk domain before entering credentials."
            ]},
            { t: "call", tone: "info", title: "Protection and regulation", x: "Per the official site: Mondeum Capital (UK) is FCA-authorised (FRN 583632), client money is held in segregated accounts at ClearBank and eligible claimants have FSCS protection up to £85,000. This is not a profit guarantee; leveraged trading is high risk and some jurisdictions (including US tax residents according to the site) are not served — verify your legal eligibility." },
            { t: "call", tone: "warn", title: "Promotional offers", x: "The Calm Capital × CPro offer at review time: 100% deposit match up to $5,000 in stock, $0 commission and $0 ECN fees until 31 March 2027, $100 minimum. This is a commercial promotion with its own T&Cs — read them on the official site; it is not a recommendation or a profit guarantee." }
          ],
          check: { q: "What is the approximate minimum deposit for a CPro account per Mondeum pages in December 2026?", options: ["$100", "$500", "$5,000"], a: 0, why: "CPro accounts start at $100; DAS Trader Pro requires $500." }
        },
        m8l9: {
          title: "Configuring cPro: install, layout, hotkeys and Level 2",
          sections: [
            { t: "p", x: "After opening the account (or the demo), configure the platform before your first trade. Goal: one clear screen, memorised keys, and order confirmation left on while learning." },
            { t: "kv", items: [
              { k: "Access", v: "Web version at web.capitall.trade, or Windows/Mac downloads from the official cPro page. Requirements: 300MB disk, 2GB RAM minimum (4GB recommended), 1.5GHz CPU." },
              { k: "Hotkeys", v: "Enabled on Active accounts; verify status in platform settings (the official FAQ includes a CPro-hotkeys screenshot). Bind keys only for repeated actions." },
              { k: "Level 2", v: "Enabled by default on Active accounts, subject to market-data fees per the pricing page; the free demo uses 15-minute delayed data." },
              { k: "Smart routing", v: "Smart Order Routing sends orders to the best available route; review routing settings and do not change them randomly." }
            ]},
            { t: "steps", items: [
              { title: "1) First login", x: "Sign in with activation details, change the temporary password, and confirm the account number and demo/live mode." },
              { title: "2) Arrange windows", x: "Watchlist + 1m and 10s charts + Level 2 + Time & Sales + Order Ticket/Positions — following the same layout logic as the interactive guide in this app." },
              { title: "3) Configure charts", x: "Candles + Volume + EMA9 + VWAP + level lines; save a chart template and a workspace layout." },
              { title: "4) Program hotkeys", x: "Entry at a preset size, sell 25%/50%/all, Cancel All and cancel last order — test every key on demo." },
              { title: "5) Keep confirmation on", x: "Leave order-confirmation dialogs enabled while learning, turn on fill sounds/alerts, and never use one-click on a live account before training." }
            ]},
            { t: "table", head: ["Zone", "Suggested place", "Job"], rows: [
              ["Watchlist", "Left", "Stocks that passed the filter (5–8 max) with alerts."],
              ["Charts", "Centre", "1m for levels/exits, 10s for entry timing."],
              ["Level 2 + T&S", "Right of charts", "Intention (book) and truth (tape) side by side."],
              ["Order ticket + Positions", "Bottom/right", "Order entry, stop/target and position monitoring."]
            ]},
            { t: "ul", items: [
              "Emergency keys: Cancel All for working orders and Close/Flat for the position — practise them on demo so you don't search during a crisis.",
              "Use the Close button to flatten an existing position instead of a manual sell that could open a short by mistake, especially with hotkeys.",
              "Pre/post-market sessions accept limit orders only; pre-market starts 4:00 am ET and post-market runs to 8:00 pm (Fridays may end at 5:00 pm depending on the vendor).",
              "Settlement is T+1; withdrawals are available after trades and deposits settle (typically two business days).",
              "If CPro cash equity falls below $100, leverage is removed and the account becomes cash-only; any margin deficit is handled per broker policy before liquidation.",
              "TradingView integration is available to Mondeum UK clients: open the Trading Panel, choose Mondeum and log in; analysis and orders run from TradingView while accounts and funding stay with the broker."
            ]},
            { t: "call", tone: "warn", title: "Fees to budget for", x: "Platform and/or monthly market-data fees may apply (one promotional material cited Level 2 data around $29.50/month), varying by plan and country. Fees are generally non-prorated and charged on the last day of the month — check the official pricing page before funding, and ask to postpone activation to the next month if you fund but won't use the platform immediately." },
            { t: "call", tone: "ok", title: "Pre-session cPro routine", x: "Open the saved layout → run scanner/watchlist → check L2 and T&S → verify hotkeys and Cancel All → review stop and size per trade. Same routine as the guide: one screen, decision from chart + L2 + tape together." }
          ],
          check: { q: "After programming entry/sell hotkeys in cPro, what do you do first?", options: ["Use them immediately at full size live", "Test every key on the demo with order confirmation still enabled", "Delete all confirmation dialogs for speed"], a: 1, why: "Hotkeys are fast tools; test them on demo first and keep confirmations while learning." }
        }
      },
      quiz: [
        { q: "Which account trades only settled owned funds and does not use margin?", options: ["Cash Account", "Margin Account", "No difference"], a: 0, why: "Cash uses owned settled funds; margin allows borrowing and leverage with margin requirements." },
        { q: "Why do active traders often prefer IBKR Pro to Lite?", options: ["Zero commission on everything", "Advanced order routing and professional tools for an explicit commission", "Higher leverage than Pro"], a: 1, why: "Pro offers advanced routing and tools for active traders, with explicit commissions instead of PFOF." },
        { q: "Time & Sales displays:", options: ["Every executed trade: price, size and whether it hit Bid or Ask", "Only best bid/ask quotes", "Company financials"], a: 0, why: "Time & Sales is the tape of executions, read alongside Level 2." },
        { q: "OCA in attached orders means:", options: ["One-Cancels-All: when one order fills the linked order is cancelled", "Order Can Adjust: price adjusts automatically", "Execute at any price"], a: 0, why: "OCA links the stop and target so filling one cancels the other." },
        { q: "Minimum deposit for an active CPro account (Dec 2026 review)?", options: ["$100", "$500", "$25,000"], a: 0, why: "CPro starts at $100; DAS at $500; $25,000 was the old PDT rule replaced in 2026." },
        { q: "What is true about the cPro demo?", options: ["A free ~14-day demo with possibly delayed data, good for hotkeys and layout", "A permanent demo with full live data", "Demo access requires a $5,000 deposit"], a: 0, why: "The free demo runs 14 days via data plans; free data is delayed 15 minutes." }
      ]
    }
  }
};
