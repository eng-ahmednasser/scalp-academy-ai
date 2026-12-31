/**
 * Provider- and UI-independent trading arithmetic.
 * These helpers perform calculations only; they do not provide trade advice.
 */

const SIDES = new Set(["long", "short"]);

function positiveFinite(name, value) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a finite number greater than zero`);
  }
  return value;
}

function nonNegativeFinite(name, value) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be a finite number greater than or equal to zero`);
  }
  return value;
}

function validateSide(side) {
  if (!SIDES.has(side)) throw new TypeError('side must be "long" or "short"');
  return side;
}

function validateStopDirection(side, entryPrice, stopPrice) {
  if (side === "long" && stopPrice >= entryPrice) {
    throw new RangeError("a long stop must be below the entry price");
  }
  if (side === "short" && stopPrice <= entryPrice) {
    throw new RangeError("a short stop must be above the entry price");
  }
}

/**
 * Size a position from a fixed maximum loss and stop distance.
 * `maxExposure` is a notional cap; `maxShares` is a share-count cap.
 * Shares are floored to whole shares. No rounding is applied to prices.
 */
export function calculatePositionSize({
  riskAmount,
  entryPrice,
  stopPrice,
  side = "long",
  maxShares = Infinity,
  maxExposure = Infinity,
}) {
  positiveFinite("riskAmount", riskAmount);
  positiveFinite("entryPrice", entryPrice);
  positiveFinite("stopPrice", stopPrice);
  validateSide(side);
  validateStopDirection(side, entryPrice, stopPrice);

  if (!(maxShares === Infinity || (Number.isFinite(maxShares) && maxShares >= 0))) {
    throw new RangeError("maxShares must be a non-negative finite number or Infinity");
  }
  if (!(maxExposure === Infinity || (Number.isFinite(maxExposure) && maxExposure >= 0))) {
    throw new RangeError("maxExposure must be a non-negative finite number or Infinity");
  }

  const stopDistance = Math.abs(entryPrice - stopPrice);
  const riskLimitedShares = riskAmount / stopDistance;
  const exposureLimitedShares = maxExposure / entryPrice;
  const rawShares = Math.min(riskLimitedShares, maxShares, exposureLimitedShares);
  const shares = Math.floor(rawShares + Number.EPSILON * Math.max(1, Math.abs(rawShares)));
  const actualRisk = shares * stopDistance;

  return {
    side,
    entryPrice,
    stopPrice,
    stopDistance,
    riskPerShare: stopDistance,
    maxRisk: riskAmount,
    shares,
    exposure: shares * entryPrice,
    actualRisk,
    unusedRisk: riskAmount - actualRisk,
  };
}

/** Return the planned reward-to-risk ratio for a stop and target. */
export function calculateRiskReward({ entryPrice, stopPrice, targetPrice, side = "long" }) {
  positiveFinite("entryPrice", entryPrice);
  positiveFinite("stopPrice", stopPrice);
  positiveFinite("targetPrice", targetPrice);
  validateSide(side);
  validateStopDirection(side, entryPrice, stopPrice);

  const rewardDistance = side === "long" ? targetPrice - entryPrice : entryPrice - targetPrice;
  if (rewardDistance <= 0) {
    throw new RangeError(`a ${side} target must be beyond the entry in the profitable direction`);
  }
  const riskDistance = Math.abs(entryPrice - stopPrice);

  return { side, riskDistance, rewardDistance, ratio: rewardDistance / riskDistance };
}

/** Calculate the inside spread and its percentage of the quote midpoint. */
export function calculateSpread({ bidPrice, askPrice }) {
  positiveFinite("bidPrice", bidPrice);
  positiveFinite("askPrice", askPrice);
  if (askPrice < bidPrice) throw new RangeError("askPrice must be greater than or equal to bidPrice");
  const spread = askPrice - bidPrice;
  const midpoint = (askPrice + bidPrice) / 2;
  return { bidPrice, askPrice, spread, midpoint, spreadPercentMid: (spread / midpoint) * 100 };
}

/** Calculate position notional exposure. */
export function calculateExposure({ shares, price }) {
  if (!Number.isFinite(shares) || shares < 0) {
    throw new RangeError("shares must be a finite number greater than or equal to zero");
  }
  positiveFinite("price", price);
  return { shares, price, exposure: shares * price };
}

/**
 * Calculate trade P&L. `slippagePerSharePerSide` is charged on both entry and
 * exit; `fees` is the total round-trip fee amount in account currency.
 */
export function calculatePnl({
  side = "long",
  entryPrice,
  exitPrice,
  shares,
  slippagePerSharePerSide = 0,
  fees = 0,
}) {
  validateSide(side);
  positiveFinite("entryPrice", entryPrice);
  positiveFinite("exitPrice", exitPrice);
  if (!Number.isFinite(shares) || shares < 0 || !Number.isInteger(shares)) {
    throw new RangeError("shares must be a non-negative whole number");
  }
  nonNegativeFinite("slippagePerSharePerSide", slippagePerSharePerSide);
  nonNegativeFinite("fees", fees);

  const direction = side === "long" ? 1 : -1;
  const grossPnl = (exitPrice - entryPrice) * shares * direction;
  const slippageCost = slippagePerSharePerSide * shares * 2;
  const netPnl = grossPnl - slippageCost - fees;
  return { side, grossPnl, slippageCost, fees, netPnl };
}
