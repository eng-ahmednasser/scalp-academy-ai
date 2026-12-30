/* =========================================================
   English content pack — Advanced modules m9–m12,
   advanced glossary defs (28, parallel to ADV_GLOSSARY_AR),
   advanced exam (10) and tips (10).
   ========================================================= */

const ADV_EN = {
  modules: {
    /* ---------------- m9 ---------------- */
    m9: {
      title: "Market Microstructure & Events",
      desc: "Where your order actually executes, advanced orders & TIF, short selling & SSR, halts & LULD, dilution and offerings, and spoofing/icebergs/dark pools.",
      lessons: {
        m9l1: {
          title: "NBBO, ECNs and market makers: where your order executes",
          sections: [
            { t: "p", x: "Your order does not necessarily go straight to an exchange. The broker routes it to a market center: an exchange, a market maker, an ECN, or an internalizer within the broker itself." },
            { t: "kv", items: [{ k: "NBBO", v: "The best bid and lowest ask across all exchanges. Reg NMS requires execution at prices no worse than the NBBO." }, { k: "ECN", v: "An electronic network matching buy and sell orders; displayed limit orders rest in its book." }, { k: "Market Maker", v: "A firm ready to buy and sell at quoted prices, earning the spread." }, { k: "PFOF", v: "Payment for order flow: a market maker pays the broker for routing client orders to it (the IBKR Lite model)." }, { k: "SMART Routing", v: "IBKR's smart order router: searches venues for the best combination of price, liquidity and speed." }] },
            { t: "ul", items: ["Level 2 aggregates orders from many venues, which is why different market makers/venues appear at the same price.", "PFOF can deliver faster fills or price improvement, but carries a potential conflict of interest; SEC/FINRA require best execution and disclosures (Rules 605/606).", "Displayed limit orders sit in the book and get priority by price then time."] },
            { t: "call", tone: "info", title: "Practical takeaway", x: "You don't need to memorise every venue — just understand that the quote you see is the best public price at that instant, and your fill can differ by cents depending on route and crowding." }
          ],
          check: { q: "The NBBO means:", options: ["The best bid and lowest ask across all exchanges", "Yesterday's closing price", "Average volume over 5 minutes"], a: 0, why: "NBBO = National Best Bid and Offer, the top public quotes across venues." }
        },
        m9l2: {
          title: "Advanced orders and TIF (Time-in-Force)",
          sections: [
            { t: "p", x: "Beyond Limit/Market/Stop, order types and fields control how long an order lives and how it behaves on execution. Each has a use in scalping and a cost in flexibility:" },
            { t: "table", head: ["Type / Field", "Idea", "Scalping note"], rows: [["Limit (LMT)", "Buy/sell at a set price or better", "Core small-cap tool: protects from slippage, may not fill"], ["Market (MKT)", "Immediate fill at any available price", "Fast but slippage-prone in fast or wide-spread names"], ["Stop (STP)", "Triggers at a price then becomes a market order", "Standard stop loss; place beyond obvious crowded levels"], ["Stop Limit (STP LMT)", "Triggers then becomes a limit order", "Prevents bad fills but may not execute if price gaps"], ["Trailing Stop", "Follows price in your favour by a fixed amount or %", "For runner management; never moves against you"], ["MIT / LIT", "Triggers when price touches a level", "Can be useful for entries at a specific pullback level"], ["DAY / GTC / GTD", "Valid today / until cancelled / until a date", "GTC stays alive for days — monitor or cancel forgotten orders"], ["IOC / FOK", "Fill what you can immediately, cancel rest / all-or-nothing", "For fast exits or strict size control"], ["OPG / MOC / LOC", "Opening or closing auction orders", "Handled at the open/close; not every type supports them"]] },
            { t: "call", tone: "warn", title: "Check the TIF matrix", x: "Not every order type supports every TIF or every broker (e.g. Trailing Stop does not support IOC). Check broker docs and test on demo." }
          ],
          check: { q: "The key difference between Stop Limit and a regular Stop?", options: ["At trigger it becomes a limit order at a set price instead of executing at any price", "It fills immediately at any price", "It has no trigger price"], a: 0, why: "A regular stop becomes a market order; a stop limit becomes a limit order and may not fill." }
        },
        m9l3: {
          title: "Short selling and SSR (Rule 201)",
          sections: [
            { t: "p", x: "Short selling means selling borrowed shares hoping to buy them back cheaper. It requires a margin account, a locate (confirmation shares can be borrowed) and a borrow fee that can spike in hard-to-borrow names." },
            { t: "ul", items: ["Risk is theoretically unlimited: price can rise without bound and a short squeeze can be violent in low floats.", "Reg SHO requires a locate before short sales and has rules on delivering/failing to deliver.", "SSR — SEC Rule 201 (Alternative Uptick Rule): if a stock drops 10% or more from the prior close during regular hours, SSR activates for the rest of that day AND the entire next trading day.", "During SSR, short sales may only be executed at a price ABOVE the national best bid (NBB) — shorts cannot hit the bid. Some platforms show an SSR tag."] },
            { t: "call", tone: "info", title: "Why long traders should care", x: "On an SSR stock, immediate short-selling pressure is reduced because shorts can't hit the bid — but that is NOT a buy signal. Holders can still sell and the stock can keep falling. If you plan to short, SSR makes entry harder." }
          ],
          check: { q: "A stock is down 12% from yesterday's close. Under SSR:", options: ["Short sales must be priced above the national best bid for the rest of today and tomorrow", "The stock is halted for 5 minutes", "All sell orders are cancelled automatically"], a: 0, why: "SSR triggers after a ≥10% drop and lasts the rest of the day plus the next day; shorts must sell above the NBB." }
        },
        m9l4: {
          title: "LULD bands and trading halts",
          sections: [
            { t: "p", x: "Hot small caps move violently, and exchanges have automatic guardrails: LULD (Limit Up/Limit Down) for single stocks, market-wide circuit breakers for the whole market, and news-driven halts." },
            { t: "ul", items: ["LULD sets price bands around a 5-minute reference price. Bands vary by tier and price:", "Tier 2 (most stocks): 10% above $3, 20% between $0.75–$3, and the lesser of $0.15 or 75% below $0.75. Tier 1 (S&P 500 / Russell 1000 and some ETPs): 5% above $3 and 20% between $0.75–$3.", "Bands double during the last 25 minutes (3:35–4:00 pm ET) for certain groups. LULD does not apply pre-market/after-hours or to OTC stocks.", "When price hits a band a Limit State begins; if it persists for 15 seconds → 5-minute Trading Pause (extendable by 5 minutes) and reopening auction.", "Market-wide circuit breakers: S&P 500 −7% (Level 1) or −13% (Level 2) before 3:25 pm → 15-minute halt; −20% (Level 3) → close for the day."] },
            { t: "call", tone: "warn", title: "What happens to your trade in a halt?", x: "Resting orders may stay live and the reopening price can be far from the last trade — your stop is not guaranteed to fill near the price you saw. Reduce size before a stock gets LULD/halt-prone; don't chase +100% moves in minutes." }
          ],
          check: { q: "If a Limit State lasts 15 seconds without price returning inside the band:", options: ["A 5-minute trading pause, then a reopening auction", "The stock is closed for the day", "All open orders are cancelled"], a: 0, why: "A 15-second limit state triggers a 5-minute pause (extendable), then an auction reopens the stock." }
        },
        m9l5: {
          title: "Dilution and offerings",
          sections: [
            { t: "p", x: "One of the biggest small-cap risks: the company sells new shares, increasing supply above a small float and changing the supply/demand equation. Offering buyers often sell into your rallies." },
            { t: "ul", items: ["Types: follow-on, registered direct (discounted), PIPE, warrants, convertible notes, and ATM programs — gradual sales into the open market through a sales agent with no single big headline.", "Filings to watch: 424B5 (offering/ATM prospectus), S-3 (shelf), 8-K (agreement/private sale) — search EDGAR quickly.", "The offering price and warrant exercise price become magnets/overhead supply; a stock up +100% then pricing an offering below market = likely pressure on every bounce.", "Not a law: strong demand can still squeeze the stock higher, but the odds and R:R are against a late buyer."] },
            { t: "call", tone: "info", title: "Quick pre-trade routine for hot stocks", x: "Before buying an extended mover: check news + EDGAR (offering/shelf/ATM) + float changes. If fresh supply exists, pass or reduce size and holding time." }
          ],
          check: { q: "A stock is up 80% then prices a new offering at a discount to the market. Closest read?", options: ["Likely selling pressure from new holders at the offering price — risky for longs", "Positive news that guarantees a continued rally", "Offerings don't affect float"], a: 0, why: "New supply at a discount can be sold into strength — an overhang." }
        },
        m9l6: {
          title: "Hidden orders: spoofing, icebergs and dark pools",
          sections: [
            { t: "p", x: "Level 2 does not show everything. Some orders hide their true size, some are fake and pulled before execution, and some trades happen away from the public book." },
            { t: "ul", items: ["Iceberg: a large order displayed in small slices that refresh automatically; you see a small size repeating at the same price with large prints on the tape.", "Spoofing / layering: placing large fake orders to create an illusion of pressure, then cancelling before they execute — illegal in the US and penalised by regulators.", "Dark pools / ATS: off-book venues; their trades don't appear in the NBBO and may not show on Level 2 — some appear late in reports.", "Wash trading: matched trades between related parties to create fake volume — also illegal."] },
            { t: "call", tone: "warn", title: "Read layers together", x: "A wall alone proves nothing: it could be an iceberg being absorbed or a spoof about to be pulled. Absorption on the tape + price action + volume give confidence — not a static Level 2 screenshot." }
          ],
          check: { q: "Spoofing means:", options: ["Placing large orders intending to cancel before execution to fake pressure — an illegal practice", "Buying stocks and holding for years", "A type of fast limit order"], a: 0, why: "Spoofing is intentional market deception and is prohibited." }
        }
      },
      quiz: [
        { q: "Main benefit of SMART Routing?", options: ["Routing across venues to improve execution price and liquidity", "Guaranteeing profit on every trade", "Removing broker commissions"], a: 0, why: "Smart routers search multiple execution venues for the best available outcome." },
        { q: "During SSR, short selling is allowed:", options: ["Only above the national best bid", "At any price", "Never"], a: 0, why: "Rule 201 prohibits short sales at or below the NBB." },
        { q: "A Tier 2 stock priced at $5 mid-session has an LULD band of about:", options: ["10%", "5%", "20%"], a: 0, why: "Tier 2 above $3 uses 10% bands (doubling in the last 25 minutes)." },
        { q: "Which is a warning sign of potential dilution in a hot small cap?", options: ["A fresh 424B5/new offering priced below the market", "High trading volume", "A rising VWAP"], a: 0, why: "A new offering adds supply and creates likely selling pressure on rallies." }
      ]
    },

    /* ---------------- m10 ---------------- */
    m10: {
      title: "Advanced Strategies & Trade Management",
      desc: "Market context, ORB/First Pullback/Micro Pullback/HOD Break, live trade management with MAE/MFE, IF-THEN discipline rules, and an A+ playbook.",
      lessons: {
        m10l1: {
          title: "Market context and sectors: wind at your back?",
          sections: [
            { t: "p", x: "Before analysing the stock, read the market. A great long setup in a collapsing market usually fails; the same setup with market support is much easier." },
            { t: "ul", items: ["Indices: SPY, QQQ, IWM — above or below their daily VWAP, and their 15m slope.", "VIX: rising/volatile VIX means bigger swings; reduce size rather than widening stops.", "Sector: check sector ETFs and peers — is your stock leading them or dragged by a weak sector?", "Relative strength: +20% while the market is red is positive, but if the market panics that strength can turn into fast distribution.", "Economic calendar: CPI, FOMC, NFP, mega-cap earnings — avoid fresh entries right before them or cut size.", "Regime: trending (clean moves) vs choppy (no follow-through). Scalping dies in chop."] },
            { t: "call", tone: "info", title: "Four winds", x: "Market, sector, higher-timeframe trend and volume. If 3 are against you, treat the setup as a B setup with smaller size — or pass." }
          ],
          check: { q: "SPY breaks below VWAP and all sectors are red while your stock is up. Best approach?", options: ["Reduce size / increase caution because the wind is against the trade", "Double size because your stock is strongest", "Ignore the market completely"], a: 0, why: "Headwinds lower the probability of success; size should match setup quality." }
        },
        m10l2: {
          title: "Advanced patterns: ORB, First Pullback, Micro Pullback, HOD Break",
          sections: [
            { t: "p", x: "After mastering Break → Retest → Hold and VWAP bounces, these are the momentum-stock patterns. Define every one before price moves:" },
            { t: "kv", items: [{ k: "Opening Range Breakout (ORB)", v: "Mark the high/low of the first 5/15/30 minutes and trade the break on volume with a clear close. 5m is fastest and noisiest; 15/30 is cleaner with a wider stop." }, { k: "First Pullback", v: "After a strong push, the first controlled dip (less than half the move given back, lighter volume, holding the level/VWAP), then buy above the pullback candle's high; stop under the pullback low." }, { k: "Micro Pullback", v: "A very shallow dip (one or two small candles) in a strong trend that does not reach EMA 9, then a new break. Common in runners." }, { k: "HOD Break", v: "Break of the High of Day on strong volume after consolidation; enter above the break or on a retest, stop under the level/base." }, { k: "Half/Whole Dollar", v: "Levels like $5.00 and $5.50 attract orders; holding above $5.00 is a signal, failing back below is a trap." }] },
            { t: "call", tone: "warn", title: "A pattern is an organising tool, not a magic wand", x: "The same shape fails without volume and context. Master one or two patterns over a large sample before adding more." }
          ],
          check: { q: "When is a First Pullback valid?", options: ["Lighter volume than the push and holding a key level (usually gives back less than half)", "Heavier volume than the push and losing VWAP", "After four consecutive bounces"], a: 0, why: "A healthy pullback is quiet, on lower volume, and holds the level or VWAP." }
        },
        m10l3: {
          title: "Live trade management: scale out, MAE/MFE and runners",
          sections: [
            { t: "p", x: "Entry is half the story; management decides the final R. Your exit plan must be written before entry: stop, first target, partial levels, invalidation and time stop." },
            { t: "ul", items: ["Scale out: partial at 1R or resistance, move the stop to breakeven / trail with structure, leave a runner with a trailing stop.", "MAE (Maximum Adverse Excursion): the worst open move against you. If winners consistently show small MAE (<0.5R), entry timing is strong or you can tighten the stop slightly.", "MFE (Maximum Favorable Excursion): the best open profit before exit. If MFE is much bigger than your fixed target, your exits are leaving money — test a runner.", "Adding only to winners: after new confirmation (break/retest) with smaller size; never add to a loser.", "Manual exit / time stop: if the entry reason is gone (order flow flips, Bid vanishes) or price hasn't moved after N candles — exit before the stop."] },
            { t: "call", tone: "info", title: "From your journal", x: "Record MAE and MFE in R for every trade. After 30–50 trades you'll see whether stops are right, exits are early, and entries endure too much heat." }
          ],
          check: { q: "If all your winning trades first endure a big adverse move, the likely explanation is:", options: ["Stop too far / entry timing not ideal — review MAE and entry", "You need more size", "You should cancel stops"], a: 0, why: "Large MAE in winners means you're absorbing heat before profit — fix entry and stop rather than increasing size." }
        },
        m10l4: {
          title: "IF-THEN rules and acting under pressure (tilt)",
          sections: [
            { t: "p", x: "Psychology research suggests 'if X happens, then I will do Y' plans (implementation intentions) link a concrete cue to a concrete action and improve follow-through — studies are general, not trading-specific, but the format is highly practical under pressure." },
            { t: "ul", items: ["Tilt is an emotional state (after a loss, a win, boredom) that pushes you off rules: rushing, oversizing, cancelling stops, chasing recovery.", "Write behavioural rules: 'If I lose two trades in a row, then I close the platform for 30 minutes.' 'If I want to move my stop, then I take my hand off the mouse and write it in the journal.' 'If I hit the daily loss limit, then I stop for the day.'", "Replacement actions beat prohibitions: 'don't trade' is harder than 'stand up, leave the desk for ten minutes'.", "Pre-mortem: before the session, imagine a losing day and write three likely causes and the rule that would prevent each.", "Review weekly: which rule broke most? Repeated breaks need environmental changes or smaller size — not more willpower."] },
            { t: "call", tone: "ok", title: "Strong phrasing example", x: "'If a stock runs +X% before I enter, then it is not mine and I go back to my watchlist. If I feel the urge to enter before conditions are met, then I write the reason in the journal and wait for a candle close.'" }
          ],
          check: { q: "Which is the strongest rule?", options: ["If I lose two trades in a row, I close the platform for 30 minutes (specific cue + action)", "Try not to trade when upset", "Be more disciplined"], a: 0, why: "Strong rules have an unmistakable cue and a concrete, measurable behaviour." }
        },
        m10l5: {
          title: "Building your playbook: the A+ checklist",
          sections: [
            { t: "p", x: "A playbook is a small set of unambiguous setups. For each: market conditions, stock conditions, technical conditions, entry, stop, target and management. You trade A+ only, not everything." },
            { t: "ul", items: ["A+ checklist (10 points): five filters green + fresh strong catalyst + high RVOL + market/sector supportive + above VWAP & EMA 9 + supportive order flow (absorption/buying) + no fresh offering/dilution + no dangerous scheduled event + a clear playbook setup + realistic R:R ≥ 1.5–2 with a logical stop.", "One or two missing → B setup: smaller size or pass. Three missing → no trade.", "Track per-setup stats: sample size, win rate, average R, expectancy, profit factor, max losing streak, average MAE/MFE.", "Less is more: 2–3 mastered setups beat 10 sloppy ones. Review the playbook monthly and change one rule at a time."] },
            { t: "call", tone: "info", title: "Testing rule", x: "Any addition to the playbook must be tested on demo / a fresh sample for long enough before risking real money. Past results are not a guarantee." }
          ],
          check: { q: "Best approach to building a playbook?", options: ["Defined conditions per setup + trade journal + periodic statistical review", "A new setup experiment every day", "Collecting other people's signals"], a: 0, why: "A playbook is built on defined rules and refined with disciplined statistical review." }
        }
      },
      quiz: [
        { q: "ORB on the first 5 minutes vs 15 minutes?", options: ["Faster but more fakeouts", "Slower and always cleaner", "Identical"], a: 0, why: "A shorter range gives an earlier trigger and tighter stop but more noise and fakeouts." },
        { q: "MAE in a winning trade means:", options: ["Worst adverse move against you while in the trade", "Best open profit", "Total commissions"], a: 0, why: "Maximum Adverse Excursion measures how far price went against you." },
        { q: "Adding to an open position should be:", options: ["Only to winners, after fresh confirmation, with smaller size", "To losers to lower the average", "Any size with no conditions"], a: 0, why: "Disciplined adds are to winners after new confirmation, never to losers." },
        { q: "A good playbook has:", options: ["A few setups with defined conditions and tracked stats", "Every pattern with no rules", "Ready-made signals from others"], a: 0, why: "Few mastered setups beat many sloppy ones." }
      ]
    },

    /* ---------------- m11 ---------------- */
    m11: {
      title: "Probability & Capital Management",
      desc: "Expectancy and profit factor, losing streaks and drawdown maths, risk of ruin and sizing models, and backtesting / statistical review.",
      lessons: {
        m11l1: {
          title: "Expectancy and profit factor",
          sections: [
            { t: "p", x: "Win rate alone is not enough. Expectancy tells you the average return per trade in R:" },
            { t: "call", tone: "ok", title: "Formula", x: "E = (Win% × AvgWinR) − (Loss% × AvgLossR). If average loss is 1R: E = W × AvgWinR − (1 − W)." },
            { t: "ul", items: ["Example A: 40% wins with 2R average → E = 0.4×2 − 0.6×1 = +0.2R per trade.", "Example B: 55% wins with 1R → E = 0.55 − 0.45 = +0.10R.", "Example C: 48% wins with 1R → E = −0.04R (expected loss before costs).", "Profit Factor = gross profit ÷ gross loss; PF > 1 means profit, and positive E ⇔ PF > 1.", "Cost-free break-even win rate = 1 ÷ (1 + AvgWinR). With 2R you need ≥ 33.3%; with 1R you need ≥ 50%.", "Costs (commission + spread + slippage) reduce E; many trades in wide-spread stocks can create an illusory edge."] },
            { t: "call", tone: "warn", title: "Small-sample risk", x: "Positive E over 20 trades is not proof of an edge; randomness can produce a winning sample. Sizing up and trusting the strategy needs a large sample." }
          ],
          check: { q: "35% win rate, average win 3R, average loss 1R. Expectancy per trade?", options: ["+0.4R", "−0.4R", "Zero"], a: 0, why: "0.35×3 − 0.65×1 = 1.05 − 0.65 = +0.40R." }
        },
        m11l2: {
          title: "Losing streaks and drawdown: expectancy is not a straight line",
          sections: [
            { t: "p", x: "Even with positive expectancy, short-term results are random. Expect losing streaks and be ready for them both mathematically and psychologically." },
            { t: "ul", items: ["Probability of at least one 5-loss streak in 100 trades: about 81% at a 50% win rate and 98% at 40%.", "Probability of an 8-loss streak in 100 trades: about 49% at 40% win rate and 17% at 50%.", "Compounded drawdown after N consecutive losses at risk r: (1−r)^N. At 1%: 10 losses ≈ 9.6%, 15 ≈ 14%, 20 ≈ 18%. At 2%: 20 losses ≈ 33%. At 5%: 20 losses ≈ 64%.", "Losses to reach a drawdown L: ln(1−L) ÷ ln(1−r). To −50%: ≈69 at 1%, ≈35 at 2%, ≈14 at 5%.", "Recovery: a 20% drawdown needs +25% to recover; a 50% drawdown needs +100%. Protecting capital comes before any profit target."] },
            { t: "call", tone: "info", title: "Test the numbers", x: "Use the Lab in this app: enter win rate, average win/loss and risk %, and simulate 500 paths of a trade sequence." }
          ],
          check: { q: "Risking 2% per trade (compounded) and losing 10 in a row. Closest drawdown?", options: ["About 18%", "About 2%", "About 50%"], a: 0, why: "1 − 0.98^10 ≈ 18.3%." }
        },
        m11l3: {
          title: "Risk of ruin and sizing models",
          sections: [
            { t: "p", x: "Risk of ruin is the probability of losing a large part of the account (set your own threshold, e.g. −50%) before reaching your goals. Even with a positive edge, oversized risk lets normal randomness hit your loss threshold before the edge shows up." },
            { t: "ul", items: ["Rule of thumb: with a given edge, lower risk per trade sharply lowers ruin probability — but slows growth.", "With zero or negative expectancy, ruin (if you keep trading indefinitely) is a matter of time regardless of size; smaller size only delays it.", "Models: Fixed Fractional (fixed % of account — most common), Fixed Dollar, Volatility-based (ATR), Kelly (theoretical and aggressive — not for discretionary trading without deep experience).", "Exposure limits: total open risk across positions ≤ 1–1.5R, and avoid 3 correlated positions in the same sector.", "Size is a function of equity, allowed risk and stop distance only — not confidence or a need to recover."] },
            { t: "call", tone: "warn", title: "Never martingale", x: "Doubling size after a loss to recover faster is the fastest way to blow up. Losers are part of a probability game, not an insult." }
          ],
          check: { q: "With the same strategy, lowering risk per trade:", options: ["Reduces drawdowns and ruin probability while slowing growth", "Makes profits grow faster", "Makes no difference"], a: 0, why: "Lower risk reduces path volatility and ruin probability and lowers growth rate." }
        },
        m11l4: {
          title: "Backtesting and verification: from feeling to statistics",
          sections: [
            { t: "p", x: "An edge is not a feeling — it is a number measured on repeated, recorded decisions. Historical backtests, replay and demo all use the same rules and the same journal." },
            { t: "ul", items: ["Before judging a setup: sample ≥ 30–50 trades with the same setup and market conditions.", "Overfitting: tweaking rules on the same old data until results look great produces a fantasy that won't repeat. Keep rules simple and test on unseen data.", "Record per trade: date, symbol, setup, market context, entry/stop/target, R:R, exit, final R, MAE, MFE, adherence and lesson.", "Per setup track: sample, win%, AvgWinR, AvgLossR, E, PF, max drawdown, longest losing streak, average MAE/MFE.", "Change one rule at a time and log before/after; changing many variables hides what actually helped."] },
            { t: "call", tone: "ok", title: "Decision quality ≠ outcome", x: "Grade each trade 'followed plan' or 'violation' regardless of P&L. Profits from violations are luck; the real statistic is adherence + expectancy." }
          ],
          check: { q: "After only 15 trades you see a 60% win rate. Best response?", options: ["Too small a sample — keep recording before concluding an edge", "The strategy is guaranteed; size up now", "Change the strategy daily"], a: 0, why: "15 trades is not enough to judge an edge; randomness can produce a positive sample." }
        }
      },
      quiz: [
        { q: "Expectancy E = +0.1R per trade means:", options: ["Average gain of 0.1R per trade over the long run", "Every trade will make 0.1R", "Guaranteed"], a: 0, why: "E is an average expected value over a large sample, not each trade's result." },
        { q: "Break-even win rate with 2R average win and 1R loss (no costs)?", options: ["33.3%", "50%", "66.7%"], a: 0, why: "1 ÷ (1 + 2) ≈ 33.3%." },
        { q: "Profit factor of 1.5 means:", options: ["Every $1 lost is matched by $1.50 of gross profit", "A 1.5% win rate", "A guaranteed 1.5R per trade"], a: 0, why: "PF = gross profit ÷ gross loss." },
        { q: "Overfitting a backtest means:", options: ["Tuning rules to past data until perfect, so it fails on new data", "Entering live trades", "Raising commissions"], a: 0, why: "Excess fitting to historical data creates unrealisable results." }
      ]
    },

    /* ---------------- m12 ---------------- */
    m12: {
      title: "Advanced Execution & Professional Habits",
      desc: "Aggressive vs passive execution and slippage, TWS advanced orders/TIF/hotkeys, taxes/settlement/records, and the demo-to-live transition with continuous improvement.",
      lessons: {
        m12l1: {
          title: "Execution: aggressive vs passive and handling slippage",
          sections: [
            { t: "p", x: "Your execution method determines the actual R:R. The same idea can win with smart execution or lose to slippage." },
            { t: "ul", items: ["Passive: a limit order inside the spread (e.g. bid + $0.02). Better price, but may not fill if price runs.", "Aggressive: limit at ask + cents, or market. Faster, but pays the spread/slippage.", "Entries on strong breakouts need speed; exits in thin stocks need care: limit orders split into pieces, market only in emergencies.", "If your order isn't filling while price runs with you, walk/reprice it — or accept the trade is gone.", "Partial fills: adjust stop/target to the filled quantity, not the original size.", "Build slippage into size: effective stop distance = technical stop + expected spread/slippage."] },
            { t: "call", tone: "warn", title: "The spread is a silent cost", x: "A $0.25 spread on a $5 stock is about 5% round-trip! That can equal the entire target of a small scalp. Check the spread on Level 2 before every entry." }
          ],
          check: { q: "You need to exit 1,000 shares in a thin small cap with a weak Bid and distant Ask. Best to reduce slippage?", options: ["Split the exit into limit orders/parts while studying depth", "Market order for the full size immediately", "Cancel the stop and wait"], a: 0, why: "A large market order in a thin book fills far away; splitting and limits reduce impact." }
        },
        m12l2: {
          title: "TWS advanced: SMART, TIF, hotkeys and templates",
          sections: [
            { t: "p", x: "TWS (Interactive Brokers) packs tools that make execution faster and less error-prone — if you practise on demo and verify support for each order type." },
            { t: "ul", items: ["SMART routing and the Adaptive algo: Adaptive tries to improve price between the spread with priority Urgent / Normal / Patient; not all order types are supported inside brackets — check docs.", "TRAIL / TRAIL LIMIT for the runner after scaling out.", "Bracket / OCA: entry + stop + target; one fills, the other cancels.", "TIF: DAY / GTC / GTD / IOC / FOK, plus OPG/MOC/LOC for auction orders. Know the support matrix.", "Presets and order defaults: quantity, stop, TIF and confirmations; keep Order Confirmation on while learning.", "Hotkeys: Cancel All, Flatten, sell 50%/25%, quick buy — few, fixed, tested on demo.", "Templates: save chart templates and workspaces (monitor vs execution)."] },
            { t: "call", tone: "info", title: "Simplicity rule", x: "Every new tool (algo, hotkey, template) enters a verification phase. One mistake with a new feature while learning can cost big. Paper-trade it first." }
          ],
          check: { q: "How does a Trailing Stop work?", options: ["Moves with price in your favour by a set distance and never moves against you", "Automatically buys on dips", "Only closes at a fixed target"], a: 0, why: "A trailing stop follows price favourably by a fixed amount or percentage." }
        },
        m12l3: {
          title: "Taxes, settlement and records (awareness)",
          sections: [
            { t: "p", x: "This is general awareness about US markets, not tax advice. Tax treatment depends on your country of residence, account type and instrument — consult a tax professional." },
            { t: "ul", items: ["US Wash Sale Rule (IRC §1091): if you sell a security at a loss and buy the same or substantially identical security within 61 days (30 before + sale day + 30 after), the loss is disallowed for now and added to the new cost basis. The window bites scalpers who quickly re-enter the same ticker.", "The rule applies to losses only: selling at a gain and buying back tomorrow is not a wash sale (in the US).", "T+1 settlement (since May 2024): trades settle next business day; the tax year is based on trade date, not settlement. In cash accounts, buying with unsettled funds can cause GFV.", "Keep broker statements and annual summaries, and export records regularly — scalping produces many trades.", "In your own country, check local rules on trading profits/transfers with a professional."] },
          { t: "call", tone: "warn", title: "Important check", x: "If you sell at a loss and re-buy the same stock the same day or the next day, you are inside a potential wash-sale window in the US. Know your country's rules and your broker's reporting." }
          ],
          check: { q: "The US Wash Sale Rule disallows a loss if you buy the same security within:", options: ["A 61-day window (30 days before and 30 after the sale)", "The same day only", "Only 7 days"], a: 0, why: "The window is 61 days: 30 days before the sale through 30 days after." }
        },
        m12l4: {
          title: "The demo-to-live plan and continuous improvement",
          sections: [
            { t: "p", x: "The demo is an exam, not a game. Before going live, set clear gates — the transition is based on proven adherence, not boredom or excitement." },
            { t: "ul", items: ["Suggested gates (educational): ≥ 40–60 demo trades following the rules; documented adherence ≥ 90%; positive expectancy on a sufficient sample; no serious rule breaks for 3 weeks; known max drawdown; mastery of all orders and the platform.", "First 4–8 real weeks: smallest size (e.g. 1–5 shares or 0.25% risk); the goal is learning real execution: stress, spread, speed, fills.", "Scale slowly: after 30–50 stable live trades with adherence, reduce risk gradually — no jumps.", "Weekly review: what works, what broke, one new rule or adjustment; monthly review of performance, commissions and behaviour.", "If you break rules or hit daily/weekly limits: stop and reassess; if losses become undisciplined, return to demo — that is wisdom, not failure."] },
            { t: "call", tone: "ok", title: "Reminder", x: "Most people lose early not because they are foolish, but because they went live before building statistics and discipline. The right path is slower — and it gets you there." }
          ],
          check: { q: "First thing to do after starting a real account?", options: ["Smallest size, same rules as demo, and document psychological/execution gaps", "Biggest size to make up for demo time", "No stop until you get used to it"], a: 0, why: "Starting tiny turns the transition into low-risk learning." }
        }
      },
      quiz: [
        { q: "A limit exit in a thin small cap with a weak Bid: best approach?", options: ["Split the exit into parts and watch depth", "Market order for full size", "Cancel the stop"], a: 0, why: "Splitting reduces market impact and allows better fills." },
        { q: "US wash-sale window?", options: ["61 days", "5 days", "3 months"], a: 0, why: "30 days before + sale day + 30 days after." },
        { q: "Adaptive Algo 'Patient' priority means:", options: ["Scans more prices and waits longer for better execution", "Fills immediately at any price", "Only executes during certain hours"], a: 0, why: "Patient scans slower with a higher chance of price improvement." },
        { q: "A key gate before going from demo to live?", options: ["Documented adherence and positive expectancy on a sufficient sample", "One week on demo", "Hearing about a hot stock"], a: 0, why: "The transition relies on organised evidence, not time or excitement." }
      ]
    }
  }
};

/* Parallel to ADV_GLOSSARY_AR (28 items) */
const ADV_GLOSSARY_EN_DEFS = [
  "The best bid and lowest ask across all exchanges; Reg NMS requires executions no worse than the NBBO.",
  "An electronic network that automatically matches buy and sell orders; displayed limit orders rest in its book.",
  "Payment for order flow: a market maker pays the broker for routing client orders to it; can bring faster fills/price improvement but carries a conflict of interest.",
  "IBKR's smart order router that chooses the best execution venue among exchanges, market makers and ECNs.",
  "Time-in-Force: how long an order stays alive — DAY, GTC, GTD, IOC (fill what you can, cancel rest), FOK (all or cancel).",
  "An order that becomes a limit order when a trigger price is reached; protects from bad fills but may never execute if price runs.",
  "A stop that follows price in your favour by a fixed amount or percentage and never moves against you; used to protect runner profits.",
  "Selling borrowed shares hoping to buy them back lower; needs a margin account, a locate and borrow fees.",
  "Short Sale Restriction (SEC Rule 201): after a ≥10% drop from the prior close, shorts can only sell above the national best bid for the rest of the day and the next day.",
  "Broker confirmation that shares are available to borrow before executing a short sale (Reg SHO).",
  "A sharp rise in a heavily shorted stock forcing short sellers to buy back shares, adding fuel to the move; common in low floats.",
  "Limit Up/Limit Down: automatic price bands around a 5-minute reference price; holding at a band for 15 seconds triggers a 5-minute trading pause. Bands vary by tier and price.",
  "Market-wide halts: S&P 500 drops of 7% or 13% pause all trading for 15 minutes; 20% closes for the day.",
  "An increase in issued shares from new offerings, warrants or debt conversion, diluting ownership and adding supply.",
  "At-the-market offering: a program selling new shares gradually into the open market through a sales agent at prevailing prices; potential persistent selling pressure.",
  "A 424B5 prospectus reveals the details of a new offering or ATM; an S-3 shelf registration lets the company sell later.",
  "Entering large orders intended to be cancelled before execution to fake supply/demand pressure — an illegal practice.",
  "A large order displayed in small slices that refresh automatically; you see small repeating sizes at the same price.",
  "Marking the high/low of the first 5/15/30 regular-session minutes and trading the break on volume with a clear close.",
  "After a strong breakout, the first quiet dip (usually gives back less than half, on lighter volume, holding the level/VWAP); enter above the pullback candle's high.",
  "A very shallow one-or-two candle dip within a strong trend that doesn't reach EMA 9, followed by a new breakout; frequent in runners.",
  "Maximum Adverse Excursion: the worst open move against you during the trade, measured in R; used to calibrate stops and entries.",
  "Maximum Favorable Excursion: the best open profit reached before exit, measured in R; used to evaluate targets and runners.",
  "Gross profit ÷ gross loss. Above 1 means net gross profit; positive expectancy corresponds to PF > 1.",
  "The probability of losing a large share of the account (set in advance) before reaching your goals; falls sharply with lower risk per trade and is high with negative expectancy.",
  "Personal rules written as 'If cue X happens, then I will do Y', linking an observable trigger to a specific action.",
  "US tax rule (IRC §1091): selling at a loss and buying the same/substantially identical security within 61 days (30 before + sale day + 30 after) disallows the loss currently.",
  "Under the 2026 intraday margin standards: any shortfall in account equity during the session versus what your positions require must be covered as promptly as possible."
];

const ADV_EXAM_EN = [
  { q: "The NBBO is:", options: ["The best bid and lowest ask across all exchanges", "Yesterday's close", "5-minute average volume"], a: 0, why: "NBBO = National Best Bid and Offer across venues." },
  { q: "During SSR (Rule 201), short sales are:", options: ["Only above the national best bid", "At any price", "Banned completely"], a: 0, why: "SSR prevents shorts from hitting the bid." },
  { q: "Under LULD, a Limit State lasting 15 seconds leads to:", options: ["A 5-minute pause then a reopening auction", "A close for the day", "Cancellation of all orders"], a: 0, why: "15 seconds at the band triggers a 5-minute trading pause (extendable)." },
  { q: "A stock up 80% prices a new offering at a discount. Closest read?", options: ["Potential selling pressure on rallies from new supply", "Guaranteed continuation higher", "No effect on float"], a: 0, why: "New supply at a discount can be sold into any bounce." },
  { q: "A valid First Pullback is:", options: ["On lighter volume than the push and holding the key level/VWAP", "On heavier volume than the push", "After four bounces"], a: 0, why: "Healthy pullbacks are quiet, on lower volume and hold the level." },
  { q: "MAE in a winning trade is:", options: ["The worst open move against you during the trade", "The best open profit", "The commission"], a: 0, why: "Maximum Adverse Excursion measures adverse movement." },
  { q: "Expectancy = +0.2R per trade means:", options: ["Average gain of 0.2R per trade over the long run", "Every trade gains 0.2R", "Guaranteed profit"], a: 0, why: "Expectancy is an average over a large sample." },
  { q: "Losing 10 straight trades at 2% compounded risk gives a drawdown near:", options: ["18%", "2%", "50%"], a: 0, why: "1 − 0.98^10 ≈ 18.3%." },
  { q: "The US wash-sale window for a loss is:", options: ["61 days (30 before, sale day, 30 after)", "Same day only", "One week"], a: 0, why: "Loss sale + re-buy within 61 days disallows the loss currently." },
  { q: "Best description of a Trailing Stop?", options: ["A stop that follows price in your favour by a set distance and never backs up", "A fixed stop that never moves", "A buy order at support"], a: 0, why: "Trailing stops trail price only in the trade's favour." }
];

const ADV_TIPS_EN = [
  "Before chasing a hot small cap, check news and EDGAR for a fresh offering.",
  "The four winds: market, sector, trend and volume — if 3 are against you, cut size or pass.",
  "Expect losing streaks: 2% risk across 10 straight losses is a drawdown of about 18%.",
  "Big MAE in your winners? Review entries and stops before increasing size.",
  "Write one new IF-THEN rule each week and track whether you follow it.",
  "In LULD/halt-prone stocks, price can reopen far away — cut size before the move.",
  "A Stop Limit protects from bad prices but can leave you unfilled; not always right for fast exits.",
  "The spread is a silent cost — a $0.25 spread on a $5 stock is about 5%.",
  "With negative expectancy, smaller size only delays ruin — it doesn't prevent it.",
  "Change one playbook rule at a time and test it on a fresh sample."
];
