import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "../backend/internal/httpapi/frontendmodule/assets");
const entry = "praxis-llm-usage-module.v0.2.15.js";
const moduleBasePath = "/praxis/modules/praxis-llm-usage/0.2.15";
const bytes = await readFile(resolve(output, entry));
const source = bytes.toString("utf8");
for (const forbidden of [
  "process.env.NODE_ENV",
  "sourceMappingURL=",
  "BEGIN PRIVATE KEY",
  "Authorization: Bearer",
  "@layer base{",
  ":root,:host{",
  "*,:after,:before,::backdrop",
  "button,input,select,optgroup,textarea",
  ".visible{",
  ".fixed{",
  ".container{",
  ".table{",
]) {
  if (source.includes(forbidden)) throw new Error(`frontend asset contains forbidden browser artifact: ${forbidden}`);
}
for (const file of await sourceFiles(resolve(root, "src"))) {
  const content = await readFile(file, "utf8");
  for (const forbidden of ["dangerouslySetInnerHTML", ".innerHTML", "eval(", "new Function("]) {
    if (content.includes(forbidden)) throw new Error(`frontend source contains forbidden executable content sink: ${forbidden}`);
  }
}
const digest = createHash("sha256").update(bytes).digest("hex");
const integrity = `sha256-${createHash("sha256").update(bytes).digest("base64")}`;

const descriptor = {
  schema: "praxis-console-source-module-v1",
  module_key: "praxis-llm-usage",
  owner_service: "praxis-llm-usage",
  version: "0.2.15",
  shell_contract_version: "praxis-console-shell-v1",
  frontend_entry: `${moduleBasePath}/${entry}`,
  content_digest_sha256: digest,
  integrity,
  routes: [
    {
      path: "/usage/me",
      export: "mountPraxisUsageOwnModule",
      required_capabilities: ["usage.own.read"]
    },
    {
      path: "/usage/tenant",
      export: "mountPraxisUsageTenantModule",
      required_capabilities: ["usage.tenant.read"]
    },
    {
      path: "/usage/policies",
      export: "mountPraxisUsagePolicyModule",
      required_capabilities: ["usage.policy.manage"]
    }
  ],
  navigation: [
    {
      group: "resources",
      key: "my-usage",
      route: "/usage/me",
      icon: "receipt-text",
      labels: {
        "en-US": "My usage",
        "zh-CN": "我的用量",
        "ja-JP": "自分の使用量"
      },
      required_capabilities: ["usage.own.read"]
    },
    {
      group: "resources",
      key: "organization-usage",
      route: "/usage/tenant",
      icon: "receipt-text",
      labels: {
        "en-US": "Organization usage",
        "zh-CN": "组织用量",
        "ja-JP": "組織の使用量"
      },
      required_capabilities: ["usage.tenant.read"]
    },
    {
      group: "resources",
      key: "usage-policies",
      route: "/usage/policies",
      icon: "receipt-text",
      labels: {
        "en-US": "Usage policies",
        "zh-CN": "用量与额度策略",
        "ja-JP": "使用量ポリシー"
      },
      required_capabilities: ["usage.policy.manage"]
    }
  ],
  api_bindings: [{
    audience: "praxis-llm-usage",
    path_prefixes: ["/api/usage-management/v1/"],
    methods: ["GET", "POST"],
    browser_session_path: "/api/usage/v1/auth"
  }],
  locales: ["en-US", "zh-CN", "ja-JP"],
  minimum_console_version: "0.1.0"
};

await writeFile(resolve(output, "module.json"), `${JSON.stringify(descriptor, null, 2)}\n`, { mode: 0o644 });

async function sourceFiles(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) result.push(...await sourceFiles(path));
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) result.push(path);
  }
  return result;
}
