import { calculateSpread } from "./calculations.mjs";

const DATA_MODES = new Set(["real-time", "delayed", "snapshot", "simulated", "unknown"]);
const DATA_TYPES = new Set(["quote", "trade", "bar", "book", "market-status", "halt", "instrument-reference"]);
const SIDES = new Set(["buy", "sell", "unknown"]);
const symbolPattern = /^[A-Z0-9][A-Z0-9.\-]{0,14}$/;

function requiredText(field, value) {
  if (typeof value !== "string" || !value.trim()) throw new TypeError(`${field} must be a non-empty string`);
  return value.trim();
}
function symbolValue(value) {
  const symbol = requiredText("symbol", value).replace(/^\$/, "").toUpperCase();
  if (!symbolPattern.test(symbol)) throw new TypeError("symbol must be a valid 1–15 character ticker");
  return symbol;
}
function positive(field, value) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${field} must be a finite number greater than zero`);
  return value;
}
function nonNegative(field, value) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(`${field} must be a finite number greater than or equal to zero`);
  return value;
}
function isoTimestamp(field, value) {
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) throw new TypeError(`${field} must be a valid timestamp`);
  return date.toISOString();
}
function eventMeta(record) {
  const source = requiredText("source", record.source);
  const dataMode = record.dataMode ?? "unknown";
  if (!DATA_MODES.has(dataMode)) throw new TypeError(`dataMode must be one of: ${[...DATA_MODES].join(", ")}`);
  return {
    symbol: symbolValue(record.symbol),
    timestamp: isoTimestamp("timestamp", record.timestamp),
    receivedAt: isoTimestamp("receivedAt", record.receivedAt),
    source,
    dataMode,
  };
}
function optionalNumber(field, value, validator) {
  return value == null ? null : validator(field, value);
}

/** Normalize a source quote while retaining feed mode and both timestamps. */
export function normalizeQuote(record) {
  const meta = eventMeta(record);
  const bidPrice = optionalNumber("bidPrice", record.bidPrice, positive);
  const askPrice = optionalNumber("askPrice", record.askPrice, positive);
  if (bidPrice != null && askPrice != null && askPrice < bidPrice) throw new RangeError("askPrice must be greater than or equal to bidPrice");
  const lastPrice = optionalNumber("lastPrice", record.lastPrice, positive);
  if (bidPrice == null && askPrice == null && lastPrice == null) throw new TypeError("quote must include bidPrice, askPrice, or lastPrice");
  return {
    type: "quote",
    ...meta,
    bidPrice,
    bidSize: optionalNumber("bidSize", record.bidSize, nonNegative),
    askPrice,
    askSize: optionalNumber("askSize", record.askSize, nonNegative),
    lastPrice,
    lastSize: optionalNumber("lastSize", record.lastSize, nonNegative),
    volume: optionalNumber("volume", record.volume, nonNegative),
    currency: record.currency == null ? null : requiredText("currency", record.currency).toUpperCase(),
  };
}

/** Normalize a reported trade. Aggressor direction remains unknown unless supplied by the feed. */
export function normalizeTrade(record) {
  const meta = eventMeta(record);
  positive("price", record.price);
  if (!Number.isInteger(record.size) || record.size <= 0) throw new RangeError("size must be a positive whole number of shares");
  const aggressor = record.aggressor ?? "unknown";
  if (!SIDES.has(aggressor)) throw new TypeError('aggressor must be "buy", "sell", or "unknown"');
  return {
    type: "trade",
    ...meta,
    price: record.price,
    size: record.size,
    aggressor,
    venue: record.venue == null ? null : requiredText("venue", record.venue),
    conditions: Array.isArray(record.conditions) ? record.conditions.map((value) => requiredText("condition", value)) : [],
  };
}

/** Normalize one OHLCV bar and reject impossible high/low relationships. */
export function normalizeBar(record) {
  const meta = eventMeta(record);
  for (const field of ["open", "high", "low", "close"]) positive(field, record[field]);
  nonNegative("volume", record.volume);
  if (record.high < Math.max(record.open, record.close, record.low)) throw new RangeError("high must be at least open, close, and low");
  if (record.low > Math.min(record.open, record.close, record.high)) throw new RangeError("low must be no greater than open, close, and high");
  return { type: "bar", ...meta, interval: requiredText("interval", record.interval), open: record.open, high: record.high, low: record.low, close: record.close, volume: record.volume };
}

function normalizeBookSide(levels, name, sortDirection) {
  if (!Array.isArray(levels)) throw new TypeError(`${name} must be an array`);
  return levels.map((level) => ({
    price: positive(`${name}.price`, level.price),
    size: nonNegative(`${name}.size`, level.size),
    venue: level.venue == null ? null : requiredText(`${name}.venue`, level.venue),
  })).sort((a, b) => sortDirection * (a.price - b.price));
}

/** Normalize a single displayed order-book snapshot; it makes no intent inference. */
export function normalizeBookSnapshot(record) {
  const meta = eventMeta(record);
  const bids = normalizeBookSide(record.bids ?? [], "bids", -1);
  const asks = normalizeBookSide(record.asks ?? [], "asks", 1);
  if (bids.length && asks.length && bids[0].price > asks[0].price) throw new RangeError("best bid cannot exceed best ask in a normalized book");
  return { type: "book", ...meta, bids, asks };
}

export function normalizeHaltEvent(record) {
  const meta = eventMeta(record);
  if (record.event !== "halt" && record.event !== "resume") throw new TypeError('event must be "halt" or "resume"');
  return { type: "halt", ...meta, event: record.event, reason: record.reason == null ? null : requiredText("reason", record.reason) };
}

export function normalizeInstrumentReference(record) {
  const symbol = symbolValue(record.symbol);
  return {
    type: "instrument-reference",
    symbol,
    asOf: isoTimestamp("asOf", record.asOf),
    source: requiredText("source", record.source),
    currency: record.currency == null ? null : requiredText("currency", record.currency).toUpperCase(),
    floatShares: optionalNumber("floatShares", record.floatShares, positive),
    sharesOutstanding: optionalNumber("sharesOutstanding", record.sharesOutstanding, positive),
  };
}

export function validateProviderManifest(manifest) {
  const providerId = requiredText("providerId", manifest.providerId);
  if (!Array.isArray(manifest.dataTypes) || manifest.dataTypes.length === 0) throw new TypeError("dataTypes must be a non-empty array");
  const dataTypes = [...new Set(manifest.dataTypes)];
  for (const type of dataTypes) if (!DATA_TYPES.has(type)) throw new TypeError(`unsupported data type: ${type}`);
  if (!Array.isArray(manifest.modes) || manifest.modes.length === 0 || manifest.modes.some((mode) => !DATA_MODES.has(mode))) throw new TypeError("modes must list supported data modes");
  if (typeof manifest.termsReviewed !== "boolean") throw new TypeError("termsReviewed must be boolean");
  if (manifest.termsReviewed && !manifest.termsUrl) throw new TypeError("termsUrl is required when termsReviewed is true");
  const permissions = manifest.permissions;
  if (!permissions || ["display", "nonDisplay", "redistribution"].some((key) => typeof permissions[key] !== "boolean")) throw new TypeError("permissions must declare display, nonDisplay, and redistribution booleans");
  return {
    providerId,
    dataTypes,
    modes: [...new Set(manifest.modes)],
    termsReviewed: manifest.termsReviewed,
    termsUrl: manifest.termsUrl ?? null,
    permissions: { display: permissions.display, nonDisplay: permissions.nonDisplay, redistribution: permissions.redistribution },
    usableForNonDisplay: manifest.termsReviewed && permissions.nonDisplay,
    usableForRedistribution: manifest.termsReviewed && permissions.redistribution,
  };
}

export const DEFAULT_SCREEN_RULES = Object.freeze({
  minPrice: 2,
  maxPrice: 15,
  minDailyVolume: 1_000_000,
  minRvol: 5,
  maxSpread: 0.05,
  preferredFloatMin: 1_000_000,
  preferredFloatMax: 3_000_000,
});

function thresholdResult(value, threshold, operator) {
  if (value == null) return { status: "unknown", value: null, threshold };
  if (!Number.isFinite(value)) return { status: "invalid", value, threshold };
  if (value < 0 || ((operator === "range" || operator === "gte") && value === 0)) return { status: "invalid", value, threshold };
  const pass = operator === "gte" ? value >= threshold : operator === "lte" ? value <= threshold : value >= threshold.min && value <= threshold.max;
  return { status: pass ? "pass" : "fail", value, threshold };
}

function validateScreenRules(rules) {
  for (const field of ["minPrice", "maxPrice", "minDailyVolume", "minRvol", "maxSpread", "preferredFloatMin", "preferredFloatMax"]) {
    if (!Number.isFinite(rules[field]) || rules[field] < 0) throw new RangeError(`screen rule ${field} must be a non-negative finite number`);
  }
  if (rules.minPrice <= 0 || rules.maxPrice < rules.minPrice || rules.preferredFloatMin <= 0 || rules.preferredFloatMax < rules.preferredFloatMin) {
    throw new RangeError("screen price and preferred-float ranges are invalid");
  }
}

/** Screen one user/provider-supplied candidate. A pass means review the name, never trade it. */
export function screenCandidate(candidate, rules = DEFAULT_SCREEN_RULES) {
  validateScreenRules(rules);
  const symbol = symbolValue(candidate.symbol);
  const price = thresholdResult(candidate.price, { min: rules.minPrice, max: rules.maxPrice }, "range");
  const dailyVolume = thresholdResult(candidate.dailyVolume, rules.minDailyVolume, "gte");
  const rvol = thresholdResult(candidate.rvol, rules.minRvol, "gte");
  let spread = { status: "unknown", value: null, threshold: rules.maxSpread };
  if (candidate.bidPrice != null && candidate.askPrice != null) {
    const result = calculateSpread({ bidPrice: candidate.bidPrice, askPrice: candidate.askPrice });
    spread = { status: result.spread <= rules.maxSpread ? "pass" : "fail", value: result.spread, threshold: rules.maxSpread };
  }
  const catalystStatus = candidate.catalystVerified === true ? "pass" : candidate.catalystVerified === false ? "fail" : "unknown";
  const catalyst = { status: catalystStatus, value: candidate.catalystVerified ?? null };
  const filingReview = ["reviewed", "potential-risk", "pending", "not-reviewed"].includes(candidate.filingReview) ? candidate.filingReview : "unknown";
  const floatShares = candidate.floatShares;
  const float = floatShares == null
    ? { status: "unknown", value: null, preferred: false }
    : !Number.isFinite(floatShares) || floatShares <= 0
      ? { status: "invalid", value: floatShares, preferred: false }
      : { status: "reported", value: floatShares, preferred: floatShares >= rules.preferredFloatMin && floatShares <= rules.preferredFloatMax, lowerFloatSizeCaution: floatShares < rules.preferredFloatMin };
  const checks = { price, dailyVolume, rvol, spread, catalyst };
  const statuses = [...Object.values(checks).map((check) => check.status), float.status === "reported" ? "pass" : float.status];
  const anyFail = statuses.includes("fail") || statuses.includes("invalid");
  const incomplete = statuses.includes("unknown") || filingReview === "unknown" || filingReview === "pending" || filingReview === "not-reviewed";
  const status = anyFail ? "not-qualified" : incomplete || filingReview === "potential-risk" ? "needs-review" : "watchlist-candidate";
  return { symbol, status, checks, float, filingReview, educationalOnly: true };
}

export function screenCandidates(candidates, rules = DEFAULT_SCREEN_RULES) {
  if (!Array.isArray(candidates)) throw new TypeError("candidates must be an array");
  return candidates.map((candidate) => screenCandidate(candidate, rules));
}
