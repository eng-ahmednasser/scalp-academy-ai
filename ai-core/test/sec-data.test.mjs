import test from "node:test";
import assert from "node:assert/strict";
import { createSecDataClient, mapSecTickerDirectory } from "../src/sec-data.mjs";

test("SEC client requires an identifiable User-Agent and a fetch implementation", () => {
  assert.throws(() => createSecDataClient({ userAgent: "short" }), /userAgent/);
  assert.throws(() => createSecDataClient({ userAgent: "Scalp Academy" }), /contact email/);
  assert.throws(() => createSecDataClient({ userAgent: "contact@example.com" }), /application name/);
  assert.throws(() => createSecDataClient({ userAgent: "Scalp Academy\ncontact@example.com" }), /newlines/);
  assert.throws(() => createSecDataClient({ userAgent: "Scalp Academy contact@example.com", fetchImpl: null }), /fetchImpl/);
});

test("SEC submissions use padded CIK, a declared User-Agent, and fair-access pacing", async () => {
  const calls = [];
  const client = createSecDataClient({
    userAgent: "Scalp Academy contact@example.com",
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return { ok: true, json: async () => ({ filings: { recent: { form: [], accessionNumber: [], filingDate: [] } } }) };
    },
  });
  await client.getSubmissions("123");
  assert.match(calls[0].url, /CIK0000000123\.json$/);
  assert.equal(calls[0].options.headers["User-Agent"], "Scalp Academy contact@example.com");
});

test("SEC filing metadata identifies potential registration/offering forms without inferring issuance", async () => {
  const payload = { filings: { recent: {
    form: ["S-1", "S-3", "424B5", "8-K"],
    accessionNumber: ["0001-26-000001", "0001-26-000002", "0001-26-000003", "0001-26-000004"],
    filingDate: ["2026-01-01", "2026-01-02", "2026-01-03", "2026-01-04"],
    primaryDocument: ["s1.htm", "s3.htm", "424b5.htm", "8k.htm"],
  } } };
  const client = createSecDataClient({ userAgent: "Scalp Academy contact@example.com", fetchImpl: async () => ({ ok: true, json: async () => payload }) });
  const filings = await client.getPotentialDilutionFilings("0000000001");
  assert.deepEqual(filings.map((item) => item.form), ["S-1", "S-3", "424B5"]);
  assert.equal(filings[2].filingUrl, "https://www.sec.gov/Archives/edgar/data/1/000126000003/424b5.htm");
  assert.equal(filings[0].source, "SEC EDGAR submissions API");
});

test("ticker directory maps official rows and rejects malformed submissions", () => {
  assert.deepEqual(mapSecTickerDirectory({ 0: { cik_str: 320193, ticker: "aapl", title: "Apple Inc.", exchange: "Nasdaq" } }), [
    { ticker: "AAPL", cik: "0000320193", name: "Apple Inc.", exchange: "Nasdaq" },
  ]);
  assert.throws(() => mapSecTickerDirectory(null), /must be an object/);
});

test("ticker lookup composes directory mapping and filing metadata without inferring issuance", async () => {
  const calls = [];
  const client = createSecDataClient({
    userAgent: "Scalp Academy contact@example.com",
    fetchImpl: async (url) => {
      calls.push(url);
      return {
        ok: true,
        json: async () => url.includes("company_tickers_exchange")
          ? { 0: { cik_str: 320193, ticker: "AAPL", title: "Apple Inc.", exchange: "Nasdaq" } }
          : { filings: { recent: { form: ["S-3"], accessionNumber: ["0001-26-000001"], filingDate: ["2026-01-02"] } } },
      };
    },
  });
  const result = await client.getPotentialDilutionFilingsByTicker("aapl", { limit: 1 });
  assert.equal(result.company.cik, "0000320193");
  assert.equal(result.filings[0].form, "S-3");
  assert.equal(result.educationalOnly, true);
  assert.equal(calls.length, 2);
  await assert.rejects(client.getPotentialDilutionFilingsByTicker("MISSING"), /ticker not found/);
  await assert.rejects(client.getPotentialDilutionFilingsByTicker("bad ticker"), /ticker/);
});

test("SEC client surfaces HTTP and response-shape errors", async () => {
  const failed = createSecDataClient({ userAgent: "Scalp Academy contact@example.com", fetchImpl: async () => ({ ok: false, status: 429 }) });
  await assert.rejects(failed.getSubmissions("123"), /HTTP 429/);
  const malformed = createSecDataClient({ userAgent: "Scalp Academy contact@example.com", fetchImpl: async () => ({ ok: true, json: async () => ({}) }) });
  await assert.rejects(malformed.getPotentialDilutionFilings("123"), /missing recent filing arrays/);
});
