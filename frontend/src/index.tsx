import React from "react";
import { createRoot } from "react-dom/client";
import styles from "./styles.css?inline";
import { UsagePage } from "./UsagePage";
import { PolicyPage } from "./PolicyPage";
import { assertHost, usageCapabilities, usageManagementCapabilities, type MountedPraxisUsageModule, type PraxisUsageHost, type UsageScope } from "./contracts";

const styleMarker = "praxis-llm-usage-module-v0.2.11";
let mountCount = 0;

type Mount = (container: HTMLElement, host: PraxisUsageHost) => MountedPraxisUsageModule;
type SourceModuleRegistration = {
  moduleKey: string;
  ownerService: string;
  version: string;
  exports: Record<string, Mount>;
};

declare global {
  interface Window {
    __PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?: {
      register(value: SourceModuleRegistration): void;
    };
  }
}

function mount(container: HTMLElement, host: PraxisUsageHost, scope: UsageScope): MountedPraxisUsageModule {
  if (!(container instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  assertHost(host);
  if (!host.hasCapability(usageCapabilities[scope])) throw new TypeError("Praxis Usage capability is missing");
  ensureStyles();
  mountCount += 1;
  const root = createRoot(container);
  root.render(<UsagePage host={host} scope={scope} />);
  let mounted = true;
  return {
    unmount() {
      if (!mounted) return;
      mounted = false;
      root.unmount();
      mountCount -= 1;
      if (mountCount === 0) document.querySelector(`style[data-praxis-module="${styleMarker}"]`)?.remove();
    },
  };
}

export function mountPraxisUsageOwnModule(container: HTMLElement, host: PraxisUsageHost): MountedPraxisUsageModule {
  return mount(container, host, "own");
}

export function mountPraxisUsageTenantModule(container: HTMLElement, host: PraxisUsageHost): MountedPraxisUsageModule {
  return mount(container, host, "tenant");
}

export function mountPraxisUsagePolicyModule(container: HTMLElement, host: PraxisUsageHost): MountedPraxisUsageModule {
	if (!(container instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
	assertHost(host);
	if (!host.hasCapability(usageManagementCapabilities.policyManage)) throw new TypeError("Praxis Usage policy capability is missing");
	ensureStyles();
	mountCount += 1;
	const root = createRoot(container);
	root.render(<PolicyPage host={host} />);
	let mounted = true;
	return {
		unmount() {
			if (!mounted) return;
			mounted = false;
			root.unmount();
			mountCount -= 1;
			if (mountCount === 0) document.querySelector(`style[data-praxis-module="${styleMarker}"]`)?.remove();
		},
	};
}

function ensureStyles(): void {
  if (document.querySelector(`style[data-praxis-module="${styleMarker}"]`)) return;
  const element = document.createElement("style");
  element.dataset.praxisModule = styleMarker;
  element.textContent = styles;
  document.head.append(element);
}

window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__?.register({
  moduleKey: "praxis-llm-usage",
  ownerService: "praxis-llm-usage",
  version: "0.2.11",
  exports: { mountPraxisUsageOwnModule, mountPraxisUsageTenantModule, mountPraxisUsagePolicyModule },
});

export type { MountedPraxisUsageModule, PraxisUsageHost } from "./contracts";
