import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateExposure,
  calculatePnl,
  calculatePositionSize,
  calculateRiskReward,
  calculateSpread,
} from "../src/calculations.mjs";

const assertClose = (actual, expected, tolerance = 1e-10) => {
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${actual} to be within ${tolerance} of ${expected}`);
};

test("position sizing matches the documented $10 risk example", () => {
  const result = calculatePositionSize({ riskAmount: 10, entryPrice: 5, stopPrice: 4.9 });
  assert.equal(result.shares, 100);
  assertClose(result.actualRisk, 10);
  assert.equal(result.exposure, 500);
  assertClose(result.unusedRisk, 0);
});

test("position sizing floors shares and applies both share and exposure caps", () => {
  const byRisk = calculatePositionSize({ riskAmount: 1, entryPrice: 5, stopPrice: 4.7 });
  assert.equal(byRisk.shares, 3);
  const capped = calculatePositionSize({ riskAmount: 10, entryPrice: 5, stopPrice: 4.9, maxShares: 25, maxExposure: 100 });
  assert.equal(capped.shares, 20);
  assertClose(capped.actualRisk, 2);
});

test("position sizing supports a short position", () => {
  const result = calculatePositionSize({ riskAmount: 10, entryPrice: 5, stopPrice: 5.1, side: "short" });
  assert.equal(result.shares, 100);
  assertClose(result.stopDistance, 0.1);
});

test("position sizing rejects stops on the wrong side", () => {
  assert.throws(() => calculatePositionSize({ riskAmount: 10, entryPrice: 5, stopPrice: 5 }), /long stop/);
  assert.throws(() => calculatePositionSize({ riskAmount: 10, entryPrice: 5, stopPrice: 4.9, side: "short" }), /short stop/);
});

test("position sizing rejects invalid values and limits", () => {
  assert.throws(() => calculatePositionSize({ riskAmount: 0, entryPrice: 5, stopPrice: 4.9 }), /riskAmount/);
  assert.throws(() => calculatePositionSize({ riskAmount: 10, entryPrice: 5, stopPrice: 4.9, maxShares: -1 }), /maxShares/);
});

test("risk/reward calculates long and short setups", () => {
  assertClose(calculateRiskReward({ entryPrice: 5, stopPrice: 4.9, targetPrice: 5.2 }).ratio, 2);
  assertClose(calculateRiskReward({ entryPrice: 5, stopPrice: 5.1, targetPrice: 4.8, side: "short" }).ratio, 2);
  assert.throws(() => calculateRiskReward({ entryPrice: 5, stopPrice: 4.9, targetPrice: 4.8 }), /target/);
});

test("spread returns dollar and midpoint-percent values", () => {
  const result = calculateSpread({ bidPrice: 4.1, askPrice: 4.12 });
  assert.equal(result.bidPrice, 4.1);
  assert.equal(result.askPrice, 4.12);
  assertClose(result.spread, 0.02);
  assertClose(result.midpoint, 4.11);
  assertClose(result.spreadPercentMid, (0.02 / 4.11) * 100);
  assert.throws(() => calculateSpread({ bidPrice: 4.12, askPrice: 4.1 }), /askPrice/);
});

test("exposure is deterministic", () => {
  assert.deepEqual(calculateExposure({ shares: 100, price: 5 }), { shares: 100, price: 5, exposure: 500 });
  assert.throws(() => calculateExposure({ shares: -1, price: 5 }), /shares/);
});

test("P&L includes round-trip per-side slippage and total fees", () => {
  const result = calculatePnl({ entryPrice: 5, exitPrice: 5.2, shares: 100, slippagePerSharePerSide: 0.01, fees: 1 });
  assert.equal(result.side, "long");
  assertClose(result.grossPnl, 20);
  assertClose(result.slippageCost, 2);
  assert.equal(result.fees, 1);
  assertClose(result.netPnl, 17);
});

test("P&L handles short trades and validates costs and shares", () => {
  const result = calculatePnl({ side: "short", entryPrice: 5, exitPrice: 4.8, shares: 10 });
  assert.equal(result.side, "short");
  assertClose(result.grossPnl, 2);
  assert.equal(result.slippageCost, 0);
  assert.equal(result.fees, 0);
  assertClose(result.netPnl, 2);
  assert.throws(() => calculatePnl({ entryPrice: 5, exitPrice: 5, shares: 1.5 }), /whole number/);
  assert.throws(() => calculatePnl({ entryPrice: 5, exitPrice: 5, shares: 1, fees: -1 }), /fees/);
});
