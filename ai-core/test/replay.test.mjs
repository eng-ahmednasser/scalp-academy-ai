import test from "node:test";
import assert from "node:assert/strict";
import { runBarReplay } from "../src/replay.mjs";

function bar(minute, { open = 5, high = 5.1, low = 4.9, close = 5 } = {}) {
  const timestamp = `2026-12-30T14:${String(minute).padStart(2, "0")}:00.000Z`;
  return { symbol: "ABC", timestamp, receivedAt: timestamp, source: "fixture", dataMode: "simulated", interval: "1m", open, high, low, close, volume: 100_000 };
}

test("replay uses next-bar-open fills and explicit spread, slippage, and fees", () => {
  const bars = [bar(0), bar(1), bar(2, { open: 5, high: 5.08, low: 4.98, close: 5.05 }), bar(3, { open: 5.1, high: 5.15, low: 5.08, close: 5.12 })];
  const result = runBarReplay({
    bars,
    initialEquity: 1000,
    costs: { spreadPerShare: 0.02, slippagePerSharePerSide: 0.005, feePerSharePerSide: 0.001 },
    strategy: ({ index, position }) => index === 1 ? { type: "enter", side: "long", shares: 100, stopPrice: 4.9, targetPrice: 5.2 } : index === 2 && position ? { type: "exit", reason: "lesson-example" } : null,
  });
  assert.equal(result.trades.length, 1);
  assert.equal(result.trades[0].entryReferencePrice, 5);
  assert.equal(result.trades[0].exitReferencePrice, 5.1);
  assert.equal(result.trades[0].exitReason, "lesson-example");
  assert.ok(Math.abs(result.trades[0].netPnl - 6.8) < 1e-10);
  assert.ok(Math.abs(result.metrics.totalNetPnl - 6.8) < 1e-10);
  assert.ok(Math.abs(result.metrics.endingEquity - 1006.8) < 1e-10);
  assert.equal(result.assumptions.fillTiming, "next-bar-open after signal bar closes");
});

test("stop is filled first when both stop and target trade inside one bar", () => {
  const bars = [bar(0), bar(1), bar(2, { open: 5, high: 5.2, low: 4.8, close: 5.1 })];
  const result = runBarReplay({ bars, strategy: ({ index }) => index === 1 ? { type: "enter", side: "long", shares: 10, stopPrice: 4.9, targetPrice: 5.1 } : null });
  assert.equal(result.trades[0].exitReason, "stop");
  assert.equal(result.trades[0].exitReferencePrice, 4.9);
  assert.equal(result.assumptions.stopTargetConflict, "stop first");
});

test("target fills at the limit target and an end-of-data position is closed at final close", () => {
  const targetBars = [bar(0), bar(1), bar(2, { open: 5, high: 5.12, low: 4.98, close: 5.1 })];
  const target = runBarReplay({ bars: targetBars, strategy: ({ index }) => index === 1 ? { type: "enter", side: "long", shares: 10, stopPrice: 4.9, targetPrice: 5.1 } : null });
  assert.equal(target.trades[0].exitReason, "target");
  assert.equal(target.trades[0].exitReferencePrice, 5.1);
  const openBars = [bar(0), bar(1), bar(2, { open: 5, high: 5.1, low: 4.99, close: 5.05 })];
  const final = runBarReplay({ bars: openBars, strategy: ({ index }) => index === 1 ? { type: "enter", side: "long", shares: 10, stopPrice: 4.9 } : null });
  assert.equal(final.trades[0].exitReason, "end-of-data");
  assert.equal(final.trades[0].exitReferencePrice, 5.05);
});

test("skips entries when the next bar opens through the stop or target", () => {
  const cases = [
    { side: "long", open: 4.8, stop: 4.9, target: 5.2, reason: "entry-gap-through-stop" },
    { side: "long", open: 5.3, stop: 4.9, target: 5.2, reason: "entry-gap-through-target" },
    { side: "short", open: 5.3, stop: 5.2, target: 4.8, reason: "entry-gap-through-stop" },
    { side: "short", open: 4.7, stop: 5.2, target: 4.8, reason: "entry-gap-through-target" },
  ];
  for (const example of cases) {
    const bars = [bar(0), bar(1), bar(2, { open: example.open, high: example.open + 0.1, low: example.open - 0.1, close: example.open })];
    const result = runBarReplay({ bars, strategy: ({ index }) => index === 1 ? { type: "enter", side: example.side, shares: 10, stopPrice: example.stop, targetPrice: example.target } : null });
    assert.equal(result.trades.length, 0);
    assert.equal(result.skippedEntries[0].reason, example.reason);
  }
});

test("replay reports closed-trade drawdown and net profit factor", () => {
  const bars = [bar(0), bar(1), bar(2, { open: 5, high: 5.2, low: 4.99, close: 5.1 }), bar(3, { open: 5.1, high: 5.2, low: 5, close: 5.1 }), bar(4, { open: 5, high: 5.01, low: 4.7, close: 4.8 })];
  let count = 0;
  const result = runBarReplay({ bars, strategy: ({ index, position }) => {
    if (!position && count === 0 && index === 1) { count += 1; return { type: "enter", side: "long", shares: 10, stopPrice: 4.5, targetPrice: 6 }; }
    if (position && count === 1 && index === 2) { count += 1; return { type: "exit" }; }
    if (!position && count === 2 && index === 3) { count += 1; return { type: "enter", side: "long", shares: 10, stopPrice: 4.9 }; }
    return null;
  } });
  assert.equal(result.metrics.tradeCount, 2);
  assert.ok(result.metrics.grossProfit > 0);
  assert.ok(result.metrics.grossLoss > 0);
  assert.ok(result.metrics.maxDrawdown > 0);
  assert.ok(result.metrics.profitFactor > 0);
});

test("replay rejects invalid bars, costs, and overlapping positions", () => {
  assert.throws(() => runBarReplay({ bars: [bar(0)], strategy: () => null }), /at least two/);
  assert.throws(() => runBarReplay({ bars: [bar(0), bar(1)], strategy: () => null, costs: { spreadPerShare: -1 } }), /spreadPerShare/);
  const bars = [bar(0), bar(1), bar(2), bar(3)];
  assert.throws(() => runBarReplay({ bars, strategy: ({ index }) => index < 3 ? { type: "enter", side: "long", shares: 1, stopPrice: 4 } : null }), /overlapping entries/);
});
