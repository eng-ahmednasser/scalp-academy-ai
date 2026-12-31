import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_SCREEN_RULES,
  normalizeBar,
  normalizeBookSnapshot,
  normalizeHaltEvent,
  normalizeInstrumentReference,
  normalizeQuote,
  normalizeTrade,
  screenCandidate,
  screenCandidates,
  validateProviderManifest,
} from "../src/market-data.mjs";

const meta = { symbol: "$abc", timestamp: "2026-12-30T14:30:00Z", receivedAt: "2026-12-30T14:30:00.100Z", source: "fixture", dataMode: "simulated" };

test("quote normalization preserves timestamps, provider, and data delay", () => {
  const quote = normalizeQuote({ ...meta, bidPrice: 4.1, bidSize: 10, askPrice: 4.12, askSize: 20, lastPrice: 4.11 });
  assert.equal(quote.symbol, "ABC");
  assert.equal(quote.dataMode, "simulated");
  assert.equal(quote.receivedAt, "2026-12-30T14:30:00.100Z");
  assert.throws(() => normalizeQuote({ ...meta, bidPrice: 4.2, askPrice: 4.1 }), /askPrice/);
  assert.throws(() => normalizeQuote({ ...meta }), /must include/);
});

test("trade and bar normalizers reject invalid values and preserve unknown aggressor", () => {
  assert.equal(normalizeTrade({ ...meta, price: 4.1, size: 12 }).aggressor, "unknown");
  assert.throws(() => normalizeTrade({ ...meta, price: 4.1, size: 0 }), /size/);
  assert.equal(normalizeBar({ ...meta, interval: "1m", open: 4, high: 4.5, low: 3.9, close: 4.2, volume: 100 }).type, "bar");
  assert.throws(() => normalizeBar({ ...meta, interval: "1m", open: 4, high: 4.3, low: 4.2, close: 4, volume: 100 }), /low/);
});

test("book snapshots sort levels and halt/reference records normalize", () => {
  const book = normalizeBookSnapshot({ ...meta, bids: [{ price: 4.1, size: 2 }, { price: 4.11, size: 3 }], asks: [{ price: 4.2, size: 5 }] });
  assert.equal(book.bids[0].price, 4.11);
  assert.equal(normalizeHaltEvent({ ...meta, event: "resume", reason: "official status" }).event, "resume");
  assert.equal(normalizeInstrumentReference({ symbol: "ABC", asOf: meta.timestamp, source: "fixture", floatShares: 2_000_000 }).floatShares, 2_000_000);
});

test("provider manifest requires explicit terms and usage permissions", () => {
  const manifest = validateProviderManifest({ providerId: "fixture", dataTypes: ["quote", "trade"], modes: ["delayed"], termsReviewed: false, permissions: { display: true, nonDisplay: false, redistribution: false } });
  assert.equal(manifest.usableForNonDisplay, false);
  assert.throws(() => validateProviderManifest({ providerId: "x", dataTypes: ["quote"], modes: ["real-time"], termsReviewed: true, permissions: { display: true, nonDisplay: true, redistribution: false } }), /termsUrl/);
});

test("candidate screen distinguishes qualified review, incomplete, and failed inputs", () => {
  const candidate = { symbol: "ABC", price: 5, floatShares: 2_000_000, dailyVolume: 1_500_000, rvol: 6, bidPrice: 4.99, askPrice: 5, catalystVerified: true, filingReview: "reviewed" };
  assert.equal(screenCandidate(candidate).status, "watchlist-candidate");
  assert.equal(screenCandidate({ ...candidate, floatShares: 500_000 }).float.lowerFloatSizeCaution, true);
  assert.equal(screenCandidate({ ...candidate, filingReview: "pending" }).status, "needs-review");
  assert.equal(screenCandidate({ ...candidate, rvol: null }).status, "needs-review");
  assert.equal(screenCandidate({ ...candidate, price: 16 }).status, "not-qualified");
  assert.equal(screenCandidates([candidate], DEFAULT_SCREEN_RULES).length, 1);
  assert.throws(() => screenCandidate(candidate, { ...DEFAULT_SCREEN_RULES, maxPrice: 1 }), /ranges are invalid/);
});
