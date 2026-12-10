import { mountPraxisUsagePolicyModule, type PraxisUsageHost } from "./index";
import "./preview.css";

type PreviewState = "loaded" | "empty" | "loading" | "error" | "conflict";
type PreviewPolicy = {
  policy_id: string;
  scope_type: "tenant" | "user";
  subject_id?: string;
  period: "daily" | "monthly";
  base_credit_units: number;
  status: "active" | "disabled";
  revision: number;
};

const parameters = new URLSearchParams(window.location.search);
const locale = parameters.get("locale") ?? "en-US";
const state = (parameters.get("state") ?? "loaded") as PreviewState;
const canManage = parameters.get("permission") !== "denied";
const canAdjust = parameters.get("adjust") !== "hidden";

document.documentElement.lang = locale;

let policies: PreviewPolicy[] = [
  { policy_id: "engineering-monthly", scope_type: "tenant", period: "monthly", base_credit_units: 284_600_000, status: "active", revision: 4 },
  { policy_id: "security-reviewers-daily", scope_type: "user", subject_id: "security-reviewer-tokyo", period: "daily", base_credit_units: 2_400_000, status: "active", revision: 2 },
  { policy_id: "legacy-research-sandbox", scope_type: "user", subject_id: "research-user-long-identifier", period: "monthly", base_credit_units: 800_000, status: "disabled", revision: 7 },
];

const host: PraxisUsageHost = {
  locale,
  hasCapability(capability) {
    if (capability === "usage.policy.manage") return canManage;
    if (capability === "usage.credit.adjust") return canAdjust;
    return false;
  },
  async request(input) {
    if (input.audience !== "praxis-llm-usage") return json({ code: "invalid_audience" }, 403);
    const method = input.init?.method ?? "GET";
    if (method === "GET" && input.path.startsWith("/api/usage-management/v1/tenant/policies?")) {
      if (state === "loading") return pending(input.init?.signal);
      if (state === "error") return json({ code: "service_unavailable" }, 503);
      return json({ items: state === "empty" ? [] : policies });
    }
    if (method !== "POST") return json({ code: "method_not_allowed" }, 405);
    if (state === "conflict") return json({ code: "conflict" }, 409);
    const body = parseBody(input.init?.body);
    if (input.path.endsWith("/tenant/policies/create")) {
      const created: PreviewPolicy = {
        policy_id: stringField(body, "policy_id"), scope_type: enumField(body, "scope_type", ["tenant", "user"]),
        ...(body.scope_type === "user" ? { subject_id: stringField(body, "subject_id") } : {}),
        period: enumField(body, "period", ["daily", "monthly"]), base_credit_units: numberField(body, "base_credit_units"),
        status: "active", revision: 1,
      };
      policies = [created, ...policies];
      return json({ ...created, replayed: false }, 201, created.revision);
    }
    if (input.path.endsWith("/tenant/policies/update")) {
      const policyID = stringField(body, "policy_id");
      const existing = policies.find((policy) => policy.policy_id === policyID);
      if (!existing) return json({ code: "not_found" }, 404);
      const expectedRevision = requestRevision(input.init?.headers);
      if (expectedRevision !== existing.revision) return json({ code: "conflict" }, 409);
      const updated: PreviewPolicy = {
        ...existing,
        base_credit_units: numberField(body, "base_credit_units"),
        status: enumField(body, "status", ["active", "disabled"]),
        revision: expectedRevision + 1,
      };
      policies = policies.map((policy) => policy.policy_id === policyID ? updated : policy);
      return json({ ...updated, replayed: false }, 200, updated.revision);
    }
    if (input.path.endsWith("/tenant/credit-adjustments")) return json({ adjustment_id: stringField(body, "adjustment_id"), replayed: false }, 201);
    return json({ code: "not_found" }, 404);
  },
};

const container = document.getElementById("preview-module");
if (!(container instanceof HTMLElement)) throw new TypeError("Preview module container is missing");

try {
  mountPraxisUsagePolicyModule(container, host);
} catch {
  const denied = document.createElement("main");
  denied.className = "preview-denied";
  denied.setAttribute("role", "alert");
  const title = document.createElement("strong");
  title.textContent = "Access unavailable";
  const description = document.createElement("span");
  description.textContent = "This module is not loaded without the required capability.";
  denied.append(title, description);
  container.replaceChildren(denied);
}

function json(value: unknown, status = 200, revision?: number): Response {
  return new Response(JSON.stringify(value), { status, headers: { "Content-Type": "application/json", ...(revision === undefined ? {} : { ETag: `"${revision}"` }) } });
}

function requestRevision(headers?: HeadersInit): number {
  const raw = new Headers(headers).get("If-Match");
  if (raw === null || !/^"[1-9][0-9]*"$/.test(raw)) return 0;
  const revision = Number(raw.slice(1, -1));
  return Number.isSafeInteger(revision) ? revision : 0;
}

function pending(signal?: AbortSignal | null): Promise<Response> {
  return new Promise<Response>((_resolve, reject) => {
    signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), { once: true });
  });
}

function parseBody(value: BodyInit | null | undefined): Record<string, unknown> {
  if (typeof value !== "string") return {};
  const parsed = JSON.parse(value) as unknown;
  return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed) ? parsed as Record<string, unknown> : {};
}

function stringField(value: Record<string, unknown>, key: string): string {
  return typeof value[key] === "string" ? value[key] : "";
}

function numberField(value: Record<string, unknown>, key: string): number {
  return typeof value[key] === "number" ? value[key] : 0;
}

function enumField<const Value extends string>(value: Record<string, unknown>, key: string, allowed: readonly [Value, ...Value[]]): Value {
  const field = value[key];
  if (typeof field === "string" && allowed.includes(field as Value)) return field as Value;
  return allowed[0];
}
