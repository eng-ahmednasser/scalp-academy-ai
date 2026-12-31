export const PERMISSION_LEVELS = Object.freeze({
  education: 0,
  marketRead: 1,
  marketAnalyze: 2,
  applicationRead: 3,
  applicationInteract: 4,
  demoOrderPrepare: 5,
  demoOrderExecute: 6,
});

export const ACTION_POLICIES = Object.freeze({
  "education.answer": { level: 0, approval: false },
  "market.read": { level: 1, approval: false },
  "market.analyze": { level: 2, approval: false },
  "application.read": { level: 3, approval: false },
  "application.interact": { level: 4, approval: true },
  "broker.order.prepare.demo": { level: 5, approval: false },
  "broker.order.execute.demo": { level: 6, approval: true, demoOnly: true },
  "broker.order.execute.live": { level: 99, approval: true, liveForbidden: true },
});

function approvalIsValid(approval, action, environment, now) {
  if (!approval || approval.approved !== true) return false;
  if (approval.action !== action || approval.environment !== environment) return false;
  if (typeof approval.approvalId !== "string" || !approval.approvalId.trim()) return false;
  if (typeof approval.approvedBy !== "string" || !approval.approvedBy.trim()) return false;
  const expiresAt = Date.parse(approval.expiresAt);
  return Number.isFinite(expiresAt) && expiresAt > now;
}

/** Policy decision helper. Identity/approval values must come from a trusted host, not a model. */
export function authorizeAction({ action, permissionLevel = -1, environment = "local", approval = null, now = Date.now(), allowDemoExecution = false } = {}) {
  const rule = ACTION_POLICIES[action];
  const base = { action: action ?? null, environment, requiredLevel: rule?.level ?? null, permissionLevel, allowed: false };
  if (!rule) return { ...base, reason: "unknown-action" };
  if (rule.liveForbidden || environment === "live" && action.startsWith("broker.order.execute.")) return { ...base, reason: "live-execution-disabled" };
  if (rule.demoOnly && environment !== "demo") return { ...base, reason: "demo-environment-required" };
  if (!Number.isInteger(permissionLevel) || permissionLevel < 0 || permissionLevel > PERMISSION_LEVELS.demoOrderExecute) return { ...base, reason: "invalid-permission-level" };
  if (permissionLevel < rule.level) return { ...base, reason: "insufficient-permission-level" };
  if (rule.demoOnly && !allowDemoExecution) return { ...base, reason: "demo-execution-disabled-by-policy" };
  if (rule.approval && !approvalIsValid(approval, action, environment, now)) return { ...base, reason: "explicit-approval-required" };
  return { ...base, allowed: true, reason: "allowed" };
}

export class ToolDeniedError extends Error {
  constructor(decision) {
    super(`Tool action denied: ${decision.reason}`);
    this.name = "ToolDeniedError";
    this.decision = decision;
  }
}

/** Minimal in-process tool registry with policy checks and content-free audit events. */
export function createToolRegistry({ audit = () => {}, allowDemoExecution = false, clock = () => Date.now() } = {}) {
  if (typeof audit !== "function" || typeof clock !== "function") throw new TypeError("audit and clock must be functions");
  const tools = new Map();
  const consumedApprovalIds = new Set();
  return Object.freeze({
    register({ name, action, handler, description = "" }) {
      if (typeof name !== "string" || !/^[a-z][a-z0-9._-]+$/.test(name)) throw new TypeError("tool name must be lowercase kebab/dot notation");
      if (typeof action !== "string" || !ACTION_POLICIES[action]) throw new TypeError("tool action must have a declared policy");
      if (typeof handler !== "function") throw new TypeError("tool handler must be a function");
      if (tools.has(name)) throw new Error(`tool already registered: ${name}`);
      tools.set(name, { name, action, handler, description: String(description) });
    },
    list({ permissionLevel = -1, environment = "local" } = {}) {
      return [...tools.values()].filter((tool) => authorizeAction({ action: tool.action, permissionLevel, environment, allowDemoExecution }).allowed)
        .map(({ name, action, description }) => ({ name, action, description }));
    },
    async invoke(name, input, context = {}) {
      const tool = tools.get(name);
      if (!tool) throw new Error(`unknown tool: ${name}`);
      const decision = authorizeAction({
        action: tool.action,
        permissionLevel: context.permissionLevel,
        environment: context.environment ?? "local",
        approval: context.approval,
        now: clock(),
        allowDemoExecution,
      });
      const approvalId = context.approval?.approvalId;
      if (decision.allowed && ACTION_POLICIES[tool.action].approval && consumedApprovalIds.has(approvalId)) {
        const replayDecision = { ...decision, allowed: false, reason: "approval-already-used" };
        audit({ type: "tool.denied", name: tool.name, action: tool.action, reason: replayDecision.reason, traceId: context.traceId ?? null });
        throw new ToolDeniedError(replayDecision);
      }
      if (decision.allowed && ACTION_POLICIES[tool.action].approval) consumedApprovalIds.add(approvalId);
      const eventBase = {
        timestamp: new Date(clock()).toISOString(),
        type: decision.allowed ? "tool.authorized" : "tool.denied",
        toolName: tool.name,
        action: tool.action,
        environment: decision.environment,
        permissionLevel: decision.permissionLevel,
        reason: decision.reason,
        traceId: typeof context.traceId === "string" ? context.traceId : null,
      };
      audit(eventBase);
      if (!decision.allowed) throw new ToolDeniedError(decision);
      try {
        const result = await tool.handler(input, Object.freeze({ ...context }));
        audit({ ...eventBase, timestamp: new Date(clock()).toISOString(), type: "tool.succeeded" });
        return result;
      } catch (error) {
        audit({ ...eventBase, timestamp: new Date(clock()).toISOString(), type: "tool.failed", errorType: error?.name ?? "Error" });
        throw error;
      }
    },
  });
}
