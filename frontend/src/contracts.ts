export const usageAudience = "praxis-llm-usage" as const;

export type SupportedLocale = "en-US" | "zh-CN" | "ja-JP";
export type UsageScope = "own" | "tenant";

export const usageCapabilities = {
  own: "usage.own.read",
  tenant: "usage.tenant.read",
} as const satisfies Record<UsageScope, string>;

export const usageManagementCapabilities = {
	policyManage: "usage.policy.manage",
	creditAdjust: "usage.credit.adjust",
} as const;

export interface BrokerRequest {
  audience: typeof usageAudience;
  path: string;
  init?: RequestInit;
}

export interface PraxisUsageHost {
  availablePages?: string[];
  initialTab?: string;
  openModelPage?(path:string, tab:string):void;
  openTopups?: boolean;
  quotaActionsRef?: (slot: { actions: HTMLDivElement; history: HTMLDivElement | null; openHistory: () => void } | null) => void;
  choices?: Partial<Record<"members"|"organizations"|"roles", import("./choice").ChoiceSource>>;
  locale: string;
  hasCapability(capability: string): boolean;
  request(input: BrokerRequest): Promise<Response>;
}

export interface MountedPraxisUsageModule {
  unmount(): void;
}

export function assertHost(value: PraxisUsageHost): void {
  if (
    !value ||
    typeof value.locale !== "string" ||
    typeof value.hasCapability !== "function" ||
    typeof value.request !== "function"
  ) {
    throw new TypeError("Praxis Usage host contract is invalid");
  }
}
