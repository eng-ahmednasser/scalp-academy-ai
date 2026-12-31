import { normalizeBar } from "./market-data.mjs";

function nonNegative(name, value) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(`${name} must be a non-negative finite number`);
  return value;
}
function positive(name, value) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be a positive finite number`);
  return value;
}
function assertLevel(side, entry, stop, target) {
  if (side === "long" ? stop >= entry : stop <= entry) throw new RangeError(`${side} stop must be on the loss side of entry`);
  if (target != null && (side === "long" ? target <= entry : target >= entry)) throw new RangeError(`${side} target must be on the profitable side of entry`);
}

function fillReferencePrice(reference, action, side, spreadPerShare, slippagePerSharePerSide) {
  const halfSpread = spreadPerShare / 2;
  const adverse = halfSpread + slippagePerSharePerSide;
  const isEntry = action === "entry";
  if (side === "long") return isEntry ? reference + adverse : reference - adverse;
  return isEntry ? reference - adverse : reference + adverse;
}

/**
 * Replay closed-bar strategy signals with next-bar-open fills and explicit costs.
 * `strategy` is deterministic code supplied by the caller; this engine never calls a model or broker.
 */
export function runBarReplay({ bars, strategy, parameters = {}, initialEquity = 10_000, costs = {} }) {
  if (!Array.isArray(bars) || bars.length < 2) throw new TypeError("bars must contain at least two historical bars");
  if (typeof strategy !== "function") throw new TypeError("strategy must be a deterministic function");
  positive("initialEquity", initialEquity);

  const normalizedBars = bars.map((bar) => Object.freeze(normalizeBar(bar)));
  for (let i = 1; i < normalizedBars.length; i += 1) {
    if (Date.parse(normalizedBars[i].timestamp) <= Date.parse(normalizedBars[i - 1].timestamp)) throw new RangeError("bar timestamps must be strictly increasing");
    if (normalizedBars[i].symbol !== normalizedBars[0].symbol) throw new TypeError("all bars must use the same symbol");
  }
  const spreadPerShare = nonNegative("spreadPerShare", costs.spreadPerShare ?? 0);
  const slippagePerSharePerSide = nonNegative("slippagePerSharePerSide", costs.slippagePerSharePerSide ?? 0);
  const feePerSharePerSide = nonNegative("feePerSharePerSide", costs.feePerSharePerSide ?? 0);
  const flatFeePerSide = nonNegative("flatFeePerSide", costs.flatFeePerSide ?? 0);
  const maxShares = costs.maxShares ?? Infinity;
  if (!(maxShares === Infinity || (Number.isInteger(maxShares) && maxShares >= 0))) throw new RangeError("maxShares must be a non-negative whole number or Infinity");

  const trades = [];
  const skippedEntries = [];
  const equityCurve = [{ timestamp: normalizedBars[0].timestamp, equity: initialEquity }];
  let equity = initialEquity;
  let peakEquity = initialEquity;
  let maxDrawdown = 0;
  let maxDrawdownPct = 0;
  let position = null;
  let pending = null;

  function closePosition(referenceExit, timestamp, reason) {
    const direction = position.side === "long" ? 1 : -1;
    const grossPnl = (referenceExit - position.entryReferencePrice) * position.shares * direction;
    const spreadCost = spreadPerShare * position.shares;
    const slippageCost = 2 * slippagePerSharePerSide * position.shares;
    const fees = 2 * (feePerSharePerSide * position.shares + flatFeePerSide);
    const netPnl = grossPnl - spreadCost - slippageCost - fees;
    const entryFillPrice = fillReferencePrice(position.entryReferencePrice, "entry", position.side, spreadPerShare, slippagePerSharePerSide);
    const exitFillPrice = fillReferencePrice(referenceExit, "exit", position.side, spreadPerShare, slippagePerSharePerSide);
    const trade = {
      symbol: normalizedBars[0].symbol,
      side: position.side,
      shares: position.shares,
      signalAt: position.signalAt,
      entryAt: position.entryAt,
      exitAt: timestamp,
      entryReferencePrice: position.entryReferencePrice,
      entryFillPrice,
      exitReferencePrice: referenceExit,
      exitFillPrice,
      stopPrice: position.stopPrice,
      targetPrice: position.targetPrice,
      exitReason: reason,
      grossPnl,
      spreadCost,
      slippageCost,
      fees,
      netPnl,
    };
    trades.push(trade);
    equity += netPnl;
    peakEquity = Math.max(peakEquity, equity);
    maxDrawdown = Math.max(maxDrawdown, peakEquity - equity);
    maxDrawdownPct = Math.max(maxDrawdownPct, peakEquity > 0 ? (peakEquity - equity) / peakEquity : 0);
    equityCurve.push({ timestamp, equity });
    position = null;
    return trade;
  }

  function enter(signal, bar, signalAt) {
    if (!["long", "short"].includes(signal.side)) throw new TypeError('entry side must be "long" or "short"');
    if (!Number.isInteger(signal.shares) || signal.shares <= 0) throw new RangeError("entry shares must be a positive whole number");
    if (signal.shares > maxShares) throw new RangeError("entry exceeds maxShares");
    positive("stopPrice", signal.stopPrice);
    if (signal.targetPrice != null) positive("targetPrice", signal.targetPrice);
    const gapThroughStop = signal.side === "long" ? bar.open <= signal.stopPrice : bar.open >= signal.stopPrice;
    const gapThroughTarget = signal.targetPrice != null && (signal.side === "long" ? bar.open >= signal.targetPrice : bar.open <= signal.targetPrice);
    if (gapThroughStop || gapThroughTarget) {
      skippedEntries.push({ symbol: bar.symbol, side: signal.side, signalAt, evaluatedAt: bar.timestamp, referenceOpen: bar.open, stopPrice: signal.stopPrice, targetPrice: signal.targetPrice ?? null, reason: gapThroughStop ? "entry-gap-through-stop" : "entry-gap-through-target" });
      return;
    }
    assertLevel(signal.side, bar.open, signal.stopPrice, signal.targetPrice);
    position = { side: signal.side, shares: signal.shares, stopPrice: signal.stopPrice, targetPrice: signal.targetPrice ?? null, entryReferencePrice: bar.open, signalAt, entryAt: bar.timestamp };
  }

  for (let index = 1; index < normalizedBars.length; index += 1) {
    const bar = normalizedBars[index];
    if (pending?.type === "entry") enter(pending.signal, bar, pending.signalAt);
    else if (pending?.type === "exit" && position) {
      const stopGapped = position.side === "long" ? bar.open <= position.stopPrice : bar.open >= position.stopPrice;
      if (stopGapped) closePosition(bar.open, bar.timestamp, "stop-gap");
      else closePosition(bar.open, bar.timestamp, pending.reason || "strategy-exit");
    }
    pending = null;

    if (position) {
      const stopHit = position.side === "long" ? bar.low <= position.stopPrice : bar.high >= position.stopPrice;
      const targetHit = position.targetPrice != null && (position.side === "long" ? bar.high >= position.targetPrice : bar.low <= position.targetPrice);
      if (stopHit) {
        const stopFill = position.side === "long" ? Math.min(bar.open, position.stopPrice) : Math.max(bar.open, position.stopPrice);
        closePosition(stopFill, bar.timestamp, "stop");
      } else if (targetHit) {
        closePosition(position.targetPrice, bar.timestamp, "target");
      }
    }

    const signal = strategy(Object.freeze({
      bar,
      index,
      history: Object.freeze(normalizedBars.slice(0, index + 1)),
      position: position ? Object.freeze({ ...position }) : null,
      realizedEquity: equity,
      parameters: Object.freeze({ ...parameters }),
    }));
    if (signal == null) continue;
    if (!signal || typeof signal !== "object") throw new TypeError("strategy must return an entry/exit action or null");
    if (signal.type === "enter") {
      if (position || pending) throw new Error("strategy attempted overlapping entries");
      pending = { type: "entry", signal: { ...signal }, signalAt: bar.timestamp };
    } else if (signal.type === "exit") {
      if (!position || pending) throw new Error("strategy requested exit without an open position");
      pending = { type: "exit", reason: typeof signal.reason === "string" ? signal.reason : "strategy-exit" };
    } else {
      throw new TypeError('strategy action type must be "enter" or "exit"');
    }
  }

  if (position) closePosition(normalizedBars.at(-1).close, normalizedBars.at(-1).timestamp, "end-of-data");
  const wins = trades.filter((trade) => trade.netPnl > 0);
  const losses = trades.filter((trade) => trade.netPnl < 0);
  const netWins = wins.reduce((sum, trade) => sum + trade.netPnl, 0);
  const netLossAbs = Math.abs(losses.reduce((sum, trade) => sum + trade.netPnl, 0));
  const grossWins = trades.filter((trade) => trade.grossPnl > 0).reduce((sum, trade) => sum + trade.grossPnl, 0);
  const grossLossAbs = Math.abs(trades.filter((trade) => trade.grossPnl < 0).reduce((sum, trade) => sum + trade.grossPnl, 0));
  const totalNetPnl = trades.reduce((sum, trade) => sum + trade.netPnl, 0);
  const totalFees = trades.reduce((sum, trade) => sum + trade.fees, 0);
  const totalSpreadCost = trades.reduce((sum, trade) => sum + trade.spreadCost, 0);
  const totalSlippageCost = trades.reduce((sum, trade) => sum + trade.slippageCost, 0);
  return {
    assumptions: { fillTiming: "next-bar-open after signal bar closes", entryGap: "skip entry when the open has crossed its stop or target", stopTargetConflict: "stop first", endOfData: "open position liquidated at final bar close", riskLimits: "caller supplies strategy risk sizing; only optional maxShares is enforced; buying power, equity, borrow, and notional exposure are not modeled", costs: { spreadPerShare, slippagePerSharePerSide, feePerSharePerSide, flatFeePerSide } },
    trades,
    skippedEntries,
    metrics: {
      tradeCount: trades.length,
      wins: wins.length,
      losses: losses.length,
      winRate: trades.length ? wins.length / trades.length : 0,
      grossProfit: grossWins,
      grossLoss: grossLossAbs,
      netWinningTrades: netWins,
      netLosingTradesAbs: netLossAbs,
      profitFactor: netLossAbs > 0 ? netWins / netLossAbs : null,
      averageWin: wins.length ? netWins / wins.length : 0,
      averageLoss: losses.length ? netLossAbs / losses.length : 0,
      expectancy: trades.length ? totalNetPnl / trades.length : 0,
      totalNetPnl,
      totalFees,
      totalSpreadCost,
      totalSlippageCost,
      endingEquity: equity,
      maxDrawdown,
      maxDrawdownPct,
      drawdownBasis: "closed-trade equity; intratrade drawdown is not modeled",
    },
    equityCurve,
  };
}
