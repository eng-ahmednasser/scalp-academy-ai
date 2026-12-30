/* =========================================================
   English pack for Hands-on Challenges (all 11 stocks, 8 scenarios, 7 tape rounds)
   Numeric data, verdicts and correct-option flags come from the Arabic base data.
   ========================================================= */

const CHALLENGES_EN = {
  scanner: {
    NOVX: { name: "NovaX Bio — small biotech", catalyst: "FDA approval for a new drug", reason: "All five filters are green: price in range, strong move, RVOL 9.4x, tiny 3.8M float and a strong fresh catalyst. Worth a watchlist slot — not a guarantee; you still need a chart and a plan." },
    SLPY: { name: "Sleepy Corp — slow services", catalyst: "None", reason: "No movement today (+2% only), no unusual volume (RVOL 1.1x), no catalyst, and a large 62M float. Not a scalping stock today." },
    PENY: { name: "PennyWave — low-priced stock", catalyst: "Social media promotion", reason: "Sub-$1 penny stock with only promotional 'news'. Even with high RVOL and low float this is very high risk — the filter says pass." },
    VERO: { name: "Vero Grid — energy solutions", catalyst: "New supply contract", reason: "All filters within guidelines: $6.75 price, +14%, RVOL 5.8x, 8.5M float and a clear catalyst (new contract). Eligible for the watchlist with an entry/stop plan." },
    MEGA: { name: "MegaCore — mid-sized company", catalyst: "Quarterly earnings", reason: "It has a catalyst and decent move, but RVOL 3.1x is below 5x and the 28M float is above the range. Not top priority today — watch-only at best." },
    FALL: { name: "Fallen Inc — negative news", catalyst: "Bad earnings and lowered guidance", reason: "Downtrend, −28% and negative catalyst. Our strategy hunts strong long opportunities — chasing a falling stock is high risk for a beginner." },
    HALO: { name: "Halo Aero — government contracts", catalyst: "New government contract", reason: "$9.40 price, +26% move, RVOL 6.4x, 12M float (low) and a strong catalyst. A candidate for the watchlist provided there is a clear chart setup." },
    DILU: { name: "DiluTech — financing / new offering", catalyst: "Priced a new 424B5 stock offering at a discount", reason: "The 'catalyst' is new supply, not demand. A discounted offering adds shares and potential selling pressure on any bounce, and the stock is already +46% today. Pass." },
    SQUZ: { name: "SqueezeRock — ultra-low float", catalyst: "New contract + high short interest", reason: "Only 1.6M float, RVOL 7.3x, fresh catalyst and an uptrend — worth watching. Tiny float means violent two-way volatility: a plan and calculated size are mandatory." },
    CHOP: { name: "ChopKing — move with no news", catalyst: "None", reason: "Price, change, RVOL and float look acceptable — but where is the catalyst? Moves without news often chop out fast. Treat as a B setup with tiny size or pass." },
    LATE: { name: "LateRush — catalyst is stale", catalyst: "News from 4 hours ago; stock has doubled", reason: "+142% already and the catalyst is old — entering now is chasing the end of a move. Even if it continues, the logical stop is far away and R:R is poor (FOMO)." }
  },

  scenarios: {
    "break-retest": {
      title: "Break → Retest → Hold", tag: "Entry pattern",
      context: "The stock broke $5.00 resistance on strong volume, ran to $5.12, then pulled back to test $5.00. The last candle (at the red line) closed back above $5.00 with a green body.",
      question: "What is the best decision now that price held above the $5.00 zone?",
      options: [
        { text: "Enter immediately after the first break without waiting for confirmation", fb: "Entering the first break can work, but it is higher risk and more fakeout-prone. The retest gives a clearer stop." },
        { text: "Wait for the retest and hold, then enter above the hold candle's high with a stop below the retest low", fb: "" },
        { text: "Use the whole account because the pattern is guaranteed", fb: "No pattern is guaranteed. Size comes from allowed risk, not confidence." }
      ],
      why: "The best entry in Break → Retest → Hold comes after price returns to test the level and holds above it. Entering above the hold candle's high with a stop below the retest low (about $4.94) gives clear invalidation and good R:R.",
      outcome: "After the hold candle price continued to 5.30+. The plan — entry 5.05, stop 4.94, target 5.27 — was about 2R and the stop was never touched."
    },
    "false-break": {
      title: "False breakout", tag: "Classic trap",
      context: "The stock traded under $3.30 resistance for a while, then broke to $3.36. A large red candle followed, closing at $3.24 — back below $3.30 on heavy selling volume. Red line marks the decision candle.",
      question: "Price broke $3.30 then closed back below it on heavy selling volume. Best decision?",
      options: [
        { text: "Buy now because the break already happened", fb: "Closing below the level on heavy selling volume invalidated the break. Buying here is exactly what the trap wants." },
        { text: "Likely a false breakout: stay out, and exit if you are already in", fb: "" },
        { text: "Average down to lower my cost", fb: "Adding to a losing position after invalidation is one of the most dangerous habits. The stop exists for a reason." }
      ],
      why: "A decisive close below the level after a break on heavy selling volume invalidates the long thesis (false breakout). Do not enter; if already in, execute the stop without debate.",
      outcome: "After the red close the stock fell to 2.94. Any long at 3.24 would have hit its 3.16 stop for −1R within two candles; passing protected capital."
    },
    "vwap-bounce": {
      title: "VWAP bounce", tag: "With-trend entry",
      context: "The stock is trending above VWAP (gold line) and EMA 9 (blue line). After a 4.19 high it pulled back calmly to 4.10–4.12 where VWAP and EMA 9 meet. The last candle was a green bounce.",
      question: "Best decision as price bounces from VWAP and EMA 9 with a green candle?",
      options: [
        { text: "Sell because price dropped from the high", fb: "The drop was a calm pullback to dynamic support in an uptrend — selling here fights the trend." },
        { text: "Enter above the bounce candle's high with a stop below the pullback low (under VWAP/EMA 9)", fb: "" },
        { text: "Wait for price to run far higher to be sure", fb: "Waiting to be 'sure' gives a late entry, a larger stop and worse R:R. A good setup is entered near the level." }
      ],
      why: "In an uptrend, a pullback to VWAP/EMA 9 followed by a green candle gives a with-trend entry and a logical stop below the pullback low. That stop marks the invalidation.",
      outcome: "After the bounce candle the stock rallied to 4.35+. Entry 4.16, stop 4.06, target 4.34 delivered about 1.8R and the stop was untouched."
    },
    "fomo-run": {
      title: "Chasing a rocket (FOMO)", tag: "Discipline",
      context: "The stock ran from 3.10 to 6.80 today (+115%) on huge consecutive candles. Price is very far from EMA 9 and VWAP. You are flat and watching.",
      question: "The stock is +115% and you're not in. What is the right action?",
      options: [
        { text: "Buy full size before it runs even more", fb: "That is FOMO. Buying after such an extension usually means buying the end of the move with a stop far too wide." },
        { text: "Pass: price is far too extended and risk is not calculable; wait for a new setup or a cleaner stock", fb: "" },
        { text: "Buy tiny size with a huge stop because 'maybe it keeps going'", fb: "Tiny size with a huge stop is not risk management — it is chasing with extra steps. There is no valid setup." }
      ],
      why: "A massive vertical extension far from the averages after a +100% day is very high risk to chase. Passing is the professional decision. If you miss it, a fresh setup always comes.",
      outcome: "After the decision candle the stock faded: 6.45 → 6.30 → 6.05 → 5.80. Any chase at 6.82 would have hit the 6.35 stop for −1R. Passing was right."
    },
    "ema-pullback": {
      title: "Pullback inside an uptrend", tag: "Trend",
      context: "Clear uptrend: higher highs and higher lows, price above EMA 9 (blue) and VWAP (gold). After a 4.93 high, price pulled back with three small red candles to EMA 9. The last green candle closed at 4.87.",
      question: "Best decision in an uptrend after a pullback to EMA 9?",
      options: [
        { text: "Enter above the confirmation candle's high with a stop below the pullback low", fb: "" },
        { text: "Wait for EMA 9 to break below and sell", fb: "EMA 9 is still under price and rising, and price is still above VWAP. No break has happened; this would be fighting the trend." },
        { text: "Buy full size because the trend is strong", fb: "Trend strength does not excuse ignoring position size. Size = allowed risk ÷ stop distance, always." }
      ],
      why: "Uptrend + a shallow pullback to EMA 9 + a green confirmation candle = with-trend entry. The stop under the pullback low (~4.79) is close and the target rides continuation. Trading with the trend is easier than against it.",
      outcome: "After the confirmation candle price rallied to 5.24. Entry 4.89, stop 4.79, target 5.09 was 2R and the stop held."
    },
    "hod-break": {
      title: "High-of-Day break (HOD Break)", tag: "Advanced pattern",
      context: "The stock rallied to a 6.40 high of day, then consolidated calmly between 6.28 and 6.40 for five candles. The last candle (at the line) broke 6.40 and closed at 6.45 with a strong body and higher volume than the base candles.",
      question: "High-of-day break after consolidation on strong volume. Best decision?",
      options: [
        { text: "Pass because the stock has already risen 'enough'", fb: "Rising is not a reason to pass by itself; a break after a tight consolidation on volume is a well-known continuation setup (HOD Break) when there is room and a logical stop." },
        { text: "Enter above the break candle's high with a stop below the consolidation area / break candle low", fb: "" },
        { text: "Enter full size with no stop — the break is guaranteed", fb: "No break is guaranteed; many fail. Full size with no stop blows up accounts." }
      ],
      why: "A HOD break after a tight base on higher volume signals potential continuation. Entering above the break candle high (~6.46) with a stop below the base (~6.31) gives clear invalidation against a target at the move's extension — about 2R.",
      outcome: "After the break candle price climbed: 6.52 → 6.58 → 6.64 → 6.70 → 6.80. Entry 6.46, stop 6.31, target 6.76 delivered 2R with the stop untouched."
    },
    "offering": {
      title: "Dilution offering (424B5) after a run", tag: "Dilution trap",
      context: "The stock ran from 3.20 to 6.15 (+92%). After the close the company priced a new stock offering at $5.10 with warrants. It opened at 5.12 with a huge red candle (at the line).",
      question: "After a new offering priced at 5.10 and an open at 5.12, what is the best action for a scalper?",
      options: [
        { text: "Buy because the price dropped 17% and looks cheap", fb: "Relative cheapness is not a buy reason: the offering added new supply at 5.10 and new holders may sell into any bounce." },
        { text: "Pass/wait: the new offering adds selling pressure, 5.10 is now a reference, and the float grew", fb: "" },
        { text: "Full size — openings always bounce", fb: "There is no rule that openings bounce after an offering; sometimes it is the start of a long slide." }
      ],
      why: "A new offering priced below the last close plus warrants means extra supply and likely selling pressure on bounces. Not a law — squeezes happen — but odds and R:R are against the buyer after the news.",
      outcome: "Price weakened: 5.05 → 4.95 → 4.88 → 4.70 → 4.40. A long at 5.12 would have hit the 4.95 stop for −1R. Passing was the right call."
    },
    "vwap-loss": {
      title: "VWAP breakdown on selling volume: opportunity or trap?", tag: "Wrong-side trade",
      context: "The stock was trending above VWAP (gold line). After a 4.38 high it lost VWAP with three red candles, and the last candle (at the line) closed at 4.22 below it on rising selling volume.",
      question: "Price broke below VWAP on selling volume. What is the best action for a long-only trader?",
      options: [
        { text: "Buy now because the stock is cheaper", fb: "Losing VWAP on selling volume means sellers are in control; 'cheap' is not a reason to buy a broken trend." },
        { text: "Pass and wait for a reclaim of VWAP on volume and a hold above it before considering a long", fb: "" },
        { text: "Buy full size with a very tight stop", fb: "Oversized size against broken structure is a fast loss; a tiny stop gets noisy out." }
      ],
      why: "Losing VWAP on heavy selling volume is a weakness signal that invalidates the long thesis. A new long thesis needs a reclaim and hold above VWAP on volume first.",
      outcome: "The stock kept falling: 4.18 → 4.14 → 4.08 → 3.98 → 3.86. Any buy at 4.22 with a 4.10 stop was stopped for −1R within three candles."
    }
  },

  tape: {
    absorb: {
      title: "A sell wall being absorbed… and steady demand",
      level: "Beginner",
      context: "NOVX is above VWAP and pressing $5.00. Watch Level 2 and Time & Sales:",
      question: "What is happening on Level 2 and the tape?",
      options: [
        { text: "A large sell order at 5.02 is being absorbed gradually while demand underneath holds — potential strength", fb: "" },
        { text: "Distribution: large selling into small buyers", fb: "Distribution shows as large red sells on the Bid with tiny buys. Here it is the opposite: large buying prints into the offer." },
        { text: "Bid disappearance", fb: "The Bid underneath is steady and present. What is being consumed is the offer above." }
      ],
      why: "An 18,000 offer sits at 5.02 while the tape shows repeated buys lifting that offer, and the Bid at 5.00–5.01 holds. That is absorption. If the offer clears, price can move quickly — but wait for confirmation and place your stop under 5.00 / the low.",
      reveal: "Minutes later the 18,000 offer was gone, the 5.01 Bid held, and price broke 5.02 to 5.08. A stop under 5.00 gave defined risk."
    },
    distribute: {
      title: "Large sells… and small buyers", level: "Intermediate",
      context: "The stock is +70% today near its 6.20 high of day. Price is almost flat despite heavy activity:",
      question: "Closest read of the tape?",
      options: [
        { text: "Strong accumulation — enter now", fb: "Accumulation shows as large green buys lifting offers. This is the opposite." },
        { text: "Distribution signs: big sells hitting the Bid against tiny buys while price stalls — be careful, reduce or stay out", fb: "" },
        { text: "Just normal activity with no meaning", fb: "Prints of 42,000, 28,000 and 30,000 on the Bid are not normal for a small cap. The sell/buy size gap is huge." }
      ],
      why: "Distribution: huge red Bid prints against tiny green buys while price stalls. A large player is unloading into small buyers. When small demand runs out, price usually weakens.",
      reveal: "Within minutes price broke 6.18 and 6.17 and slid to 6.02. Buying at 6.20 would have turned into a fast loss."
    },
    bidgone: {
      title: "The big Bid is gone!", level: "Intermediate",
      context: "NOVX near 6.70. A moment ago a large Bid (6.60 × 9,000) was holding as support. Now Level 2 shows:",
      question: "What is the priority right now?",
      options: [
        { text: "Add to longs because the stock is cheaper after a small dip", fb: "Cheaper, yes — but the support that held it (the big Bid) vanished and stacked offers sit above. That is weakness, not a discount." },
        { text: "Warning: stacked offers above + a big Bid pulled + rising sell prints — do not enter; if in, exit or reduce", fb: "" },
        { text: "Place a large buy order at 6.60 and wait", fb: "6.60 was defended by a big Bid that has already disappeared. Placing an order there without analysis is hoping, not trading." }
      ],
      why: "Bid disappearance + stacked offers is a dangerous mix: the floor was removed and large offers are stacked above (6.70 / 6.71 / 6.72). Logically: no entry; if in a trade, exit or reduce and tighten the stop.",
      reveal: "Sell orders began hitting the new Bid and price dropped from 6.70 to 6.55 within minutes."
    },
    realbuy: {
      title: "VWAP reclaim on real volume", level: "Advanced",
      context: "NOVX reclaimed VWAP at 4.20 after a pullback. The Bid is stepping up and green prints keep coming:",
      question: "Best read of the tape and Level 2?",
      options: [
        { text: "Real buyers lifting offers with rising size and a strong Bid above VWAP — a potential positive confirmation", fb: "" },
        { text: "Distribution and heavy selling", fb: "There are no large sells on the Bid. The overwhelming majority are buys on the Ask with increasing size." },
        { text: "The tape has no meaning without indicators", fb: "Level 2 and Time & Sales are real supply/demand data; read with the chart they are powerful." }
      ],
      why: "Consecutive Ask prints with increasing size (1500 → 2000 → 2600 → 3000 → 3800), a strong Bid at 4.20–4.21 and a stepping-up Bid = real buying pressure after reclaiming VWAP. Potential plan: entry above 4.23, stop under 4.19 or the candle low, target 1.5–2R, noting the offers at 4.23–4.24 must be consumed.",
      reveal: "Offers at 4.23 and 4.24 were eaten and price ran to 4.31. Entering above 4.23 with a 4.18 stop risked $0.05 for $0.08+."
    },
    "thin-book": {
      title: "Thin book and wide spread", level: "Intermediate",
      context: "A newly listed small cap. Here is the Level 2 before you enter — look at the spread and depth:",
      question: "What is the best way to handle this book?",
      options: [
        { text: "Enter full size with a market order — fills are guaranteed", fb: "With a $0.25 spread and thin depth, a large market order will fill far away and move price against you instantly." },
        { text: "Limit orders with tiny size only — or better, pass: wide spread and thin depth", fb: "" },
        { text: "Place a large buy order at 5.00 and wait", fb: "Only 400 shares sit at 5.00, and more sellers may appear if your order is large — that is not real support." }
      ],
      why: "A $0.25 spread on a $5 stock is about 5% round trip. With depth of only 100–800 shares, any size will move price. Rule: limit orders with very small size, or pass because the opportunity is not suitable.",
      reveal: "A 500-share market order could have filled at 5.28–5.30 instead of 5.25, leaving the 5.00 bid far away. The teaching decision: pass or tiny limit size."
    },
    iceberg: {
      title: "Small size repeating on the offer… iceberg?", level: "Advanced",
      context: "NOVX reclaimed VWAP at 4.50 and trades at 4.55. The 4.55 offer looks small but keeps refreshing, and the Bid underneath is strong:",
      question: "Closest read of Level 2 and the tape?",
      options: [
        { text: "Buyers absorbing the 4.55 offers (size being consumed/refreshed) with a strong Bid above VWAP — potential positive pressure", fb: "" },
        { text: "Large distribution into small buyers", fb: "Distribution is large red sells hitting the Bid. Here most prints are buys on the Ask in large sizes." },
        { text: "The tape has no meaning", fb: "The sequence + location (above VWAP) + strong Bid = clear evidence of buying pressure." }
      ],
      why: "The 4.55 offer shows small size but prints keep hitting it in large sizes (300, 400, 500), then it refreshes and 4.56 appears — iceberg / hidden selling being absorbed. With a strong Bid from 4.52 to 4.54 above VWAP, pressure favours buyers as long as 4.54/4.53 hold.",
      reveal: "The 4.55 offer was fully absorbed and 4.56 broke on an 800-share print; price ran to 4.68. Potential plan: entry above 4.56, stop under 4.52 (below the strong Bid), target 1.5–2R."
    },
    "news-reopen": {
      title: "Reopening after a news halt", level: "Advanced",
      context: "The stock was halted on news and just resumed: Level 2 is nearly empty, prices are far apart, and sizes are large in scattered places:",
      question: "First minutes after reopening. What is best?",
      options: [
        { text: "Enter full size immediately before it flies", fb: "After a halt the book is thin and the spread is huge — a market order here can fill at an awful price." },
        { text: "Wait: the spread is wide and prices unstable — watch for a minute or two until it tightens and a direction appears, then use small size and a logical stop", fb: "" },
        { text: "Sell everything and exit the market", fb: "An urgent market exit into a thin book can be worse than waiting; the right move is to stay out and let prices stabilise first." }
      ],
      why: "After a halt, fills are unbalanced and the spread is wide while orders re-accumulate. Participating with size or market orders is very dangerous. Wait 1–2 minutes, watch the spread tighten and the first clear structure, then decide small with a logical stop.",
      reveal: "In the first minute the range stretched between 6.60 and 7.10, then the spread started tightening. Market orders at the first second filled far away; waiting gave a clearer price and stop."
    }
  }
};
