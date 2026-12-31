import test from "node:test";
import assert from "node:assert/strict";
import { authorizeAction, createToolRegistry, PERMISSION_LEVELS, ToolDeniedError } from "../src/policy.mjs";

const now = Date.parse("2026-12-30T12:00:00Z");
const approval = { approvalId: "approval-1", action: "application.interact", environment: "local", approved: true, approvedBy: "user", expiresAt: "2026-12-30T12:05:00Z" };

test("permission levels gate educational, read, analysis, and application actions", () => {
  assert.equal(authorizeAction({ action: "education.answer", permissionLevel: 0 }).allowed, true);
  assert.equal(authorizeAction({ action: "market.read", permissionLevel: 0 }).reason, "insufficient-permission-level");
  assert.equal(authorizeAction({ action: "market.analyze", permissionLevel: 2 }).allowed, true);
  assert.equal(authorizeAction({ action: "application.read", permissionLevel: 3 }).allowed, true);
  assert.equal(authorizeAction({ action: "application.interact", permissionLevel: 4, approval, now }).allowed, true);
  assert.equal(authorizeAction({ action: "application.interact", permissionLevel: 4 }).reason, "explicit-approval-required");
  assert.equal(authorizeAction({ action: "application.interact", permissionLevel: 4, approval, now }).allowed, true);
});

test("approval is scoped, expires, and cannot enable live execution", () => {
  const scoped = { ...approval, action: "broker.order.execute.demo", environment: "demo" };
  assert.equal(authorizeAction({ action: "application.interact", permissionLevel: 4, approval: { ...approval, expiresAt: "2026-12-30T11:59:00Z" }, now }).reason, "explicit-approval-required");
  assert.equal(authorizeAction({ action: "broker.order.execute.demo", permissionLevel: 6, environment: "demo", approval: scoped, now }).reason, "demo-execution-disabled-by-policy");
  assert.equal(authorizeAction({ action: "broker.order.execute.demo", permissionLevel: 6, environment: "demo", approval: scoped, now, allowDemoExecution: true }).allowed, true);
  assert.equal(authorizeAction({ action: "broker.order.execute.demo", permissionLevel: 6, environment: "live", approval: scoped, now, allowDemoExecution: true }).reason, "live-execution-disabled");
  assert.equal(authorizeAction({ action: "broker.order.execute.live", permissionLevel: 6, environment: "live", approval: scoped, now, allowDemoExecution: true }).reason, "live-execution-disabled");
  assert.equal(authorizeAction({ action: "unknown", permissionLevel: 6 }).reason, "unknown-action");
  assert.equal(authorizeAction({ action: "education.answer", permissionLevel: 99 }).reason, "invalid-permission-level");
});

test("tool registry blocks before handler, and audit records never include tool input", async () => {
  const events = [];
  let called = false;
  const registry = createToolRegistry({ audit: (event) => events.push(event), clock: () => now });
  registry.register({ name: "market.quote", action: "market.read", handler: async (input) => { called = true; return input.symbol; } });
  await assert.rejects(registry.invoke("market.quote", { symbol: "ABC", apiKey: "secret" }, { permissionLevel: 0, traceId: "t-1" }), ToolDeniedError);
  assert.equal(called, false);
  assert.equal(events[0].type, "tool.denied");
  assert.equal(Object.hasOwn(events[0], "input"), false);
  const result = await registry.invoke("market.quote", { symbol: "ABC", apiKey: "secret" }, { permissionLevel: PERMISSION_LEVELS.marketRead, traceId: "t-2" });
  assert.equal(result, "ABC");
  assert.deepEqual(events.slice(1).map((event) => event.type), ["tool.authorized", "tool.succeeded"]);
  assert.ok(events.every((event) => !JSON.stringify(event).includes("secret")));
});

test("registry validates declarations, hides gated tools, and redacts failed result details", async () => {
  const events = [];
  const registry = createToolRegistry({ audit: (event) => events.push(event), clock: () => now });
  assert.throws(() => registry.register({ name: "Bad Name", action: "market.read", handler: () => null }), /tool name/);
  assert.throws(() => registry.register({ name: "bad.action", action: "unknown", handler: () => null }), /declared policy/);
  registry.register({ name: "demo.submit", action: "broker.order.execute.demo", handler: () => { throw new Error("sensitive message"); } });
  assert.deepEqual(registry.list({ permissionLevel: 6, environment: "demo" }), []);
  await assert.rejects(registry.invoke("demo.submit", {}, { permissionLevel: 6, environment: "demo" }), ToolDeniedError);
  assert.equal(events.at(-1).reason, "demo-execution-disabled-by-policy");
  assert.ok(events.every((event) => !JSON.stringify(event).includes("sensitive message")));
});

test("registry consumes an approval ID after one authorized action", async () => {
  const registry = createToolRegistry({ clock: () => now });
  let calls = 0;
  registry.register({ name: "app.click", action: "application.interact", handler: () => ++calls });
  const context = { permissionLevel: 4, environment: "local", approval };
  assert.equal(await registry.invoke("app.click", {}, context), 1);
  await assert.rejects(registry.invoke("app.click", {}, context), (error) => error instanceof ToolDeniedError && error.decision.reason === "approval-already-used");
  assert.equal(calls, 1);
});
