const SEC_SUBMISSIONS_URL = "https://data.sec.gov/submissions/CIK";
const SEC_TICKERS_URL = "https://www.sec.gov/files/company_tickers_exchange.json";
const MIN_REQUEST_GAP_MS = 120;
let lastRequestStartedAt = 0;
let requestQueue = Promise.resolve();

function normalizeCik(cik) {
  const digits = String(cik ?? "").replace(/^CIK/i, "");
  if (!/^\d{1,10}$/.test(digits)) throw new TypeError("cik must contain 1 to 10 digits");
  return digits.padStart(10, "0");
}
function validateUserAgent(userAgent) {
  if (typeof userAgent !== "string" || /[\r\n]/.test(userAgent)) {
    throw new TypeError("userAgent must identify the application and include contact details; newlines are not allowed");
  }
  const value = userAgent.trim();
  const email = /[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+/.exec(value);
  if (!email || value.slice(0, email.index).trim().length < 3) {
    throw new TypeError("userAgent must include an application name and contact email");
  }
  return value;
}

async function enqueueRequest(operation) {
  const current = requestQueue.then(async () => {
    const wait = MIN_REQUEST_GAP_MS - (Date.now() - lastRequestStartedAt);
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    lastRequestStartedAt = Date.now();
    return operation();
  });
  requestQueue = current.then(() => undefined, () => undefined);
  return current;
}

export function createSecDataClient({ userAgent, fetchImpl = globalThis.fetch } = {}) {
  const agent = validateUserAgent(userAgent);
  if (typeof fetchImpl !== "function") throw new TypeError("fetchImpl must be a function");

  async function getJson(url) {
    return enqueueRequest(async () => {
      const response = await fetchImpl(url, {
        method: "GET",
        headers: { "User-Agent": agent, Accept: "application/json" },
        redirect: "follow",
      });
      if (!response?.ok) throw new Error(`SEC request failed with HTTP ${response?.status ?? "unknown"}`);
      return response.json();
    });
  }

  async function getPotentialDilutionFilings(cik, { limit = 20 } = {}) {
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new RangeError("limit must be an integer from 1 to 100");
    const normalizedCik = normalizeCik(cik);
    const data = await getJson(`${SEC_SUBMISSIONS_URL}${normalizedCik}.json`);
    const recent = data?.filings?.recent;
    if (!recent || !Array.isArray(recent.form) || !Array.isArray(recent.accessionNumber) || !Array.isArray(recent.filingDate)) {
      throw new TypeError("SEC submissions response is missing recent filing arrays");
    }
    const cikPath = String(Number(normalizedCik));
    const rows = [];
    for (let i = 0; i < recent.form.length; i += 1) {
      const form = recent.form[i];
      if (!/^(S-1|S-3|424B\d?)$/i.test(form)) continue;
      const accessionNumber = recent.accessionNumber[i];
      const primaryDocument = recent.primaryDocument?.[i] ?? null;
      const accessionPath = typeof accessionNumber === "string" ? accessionNumber.replace(/-/g, "") : null;
      rows.push({
        cik: normalizedCik,
        form,
        filedAt: recent.filingDate[i] ?? null,
        accessionNumber: accessionNumber ?? null,
        primaryDocument,
        filingUrl: accessionPath && primaryDocument
          ? `https://www.sec.gov/Archives/edgar/data/${cikPath}/${accessionPath}/${encodeURIComponent(primaryDocument)}`
          : null,
        source: "SEC EDGAR submissions API",
      });
      if (rows.length >= limit) break;
    }
    return rows;
  }

  return Object.freeze({
    async getSubmissions(cik) {
      const normalizedCik = normalizeCik(cik);
      return getJson(`${SEC_SUBMISSIONS_URL}${normalizedCik}.json`);
    },
    async getTickerDirectory() {
      return getJson(SEC_TICKERS_URL);
    },
    async getPotentialDilutionFilings(cik, { limit = 20 } = {}) {
      return getPotentialDilutionFilings(cik, { limit });
    },
    async getPotentialDilutionFilingsByTicker(ticker, options = {}) {
      const normalizedTicker = requiredTicker(ticker);
      const directory = mapSecTickerDirectory(await getJson(SEC_TICKERS_URL));
      const company = directory.find((row) => row.ticker === normalizedTicker);
      if (!company) throw new RangeError(`ticker not found in SEC company directory: ${normalizedTicker}`);
      return {
        company,
        filings: await getPotentialDilutionFilings(company.cik, options),
        source: "SEC EDGAR submissions API",
        educationalOnly: true,
      };
    },
  });
}

function requiredTicker(value) {
  if (typeof value !== "string" || !/^[A-Za-z0-9.-]{1,15}$/.test(value.trim())) {
    throw new TypeError("ticker must be a 1–15 character symbol");
  }
  return value.trim().toUpperCase();
}

export function mapSecTickerDirectory(payload) {
  if (!payload || typeof payload !== "object") throw new TypeError("ticker directory must be an object");
  const rows = Array.isArray(payload) ? payload : Object.values(payload);
  return rows.filter((row) => row && typeof row.ticker === "string" && Number.isInteger(Number(row.cik_str)))
    .map((row) => ({ ticker: row.ticker.trim().toUpperCase(), cik: String(row.cik_str).padStart(10, "0"), name: row.title ?? null, exchange: row.exchange ?? null }))
    .filter((row) => row.ticker);
}
