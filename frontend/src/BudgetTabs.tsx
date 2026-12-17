import React from "react";
import type { PraxisUsageHost } from "./contracts";
import { Button } from "./components/ui";

const views = {
  overview: ["用量概览", "Overview", "利用概要"],
  invocations: ["调用记录","Calls","呼び出し履歴"],
  ledger: ["额度流水","Credit activity","クレジット履歴"],
  quotas: ["本月账户余额","Monthly balances","今月のアカウント残高"],
  policies: ["预算策略","Budget policies","予算ポリシー"],
  topups: ["追加审批","Top-up requests","追加承認"],
};
export type BudgetTab = keyof typeof views;
export function budgetTitle(host:PraxisUsageHost) {
  return host.locale === "zh-CN" ? "用量与预算" : host.locale === "ja-JP" ? "利用量と予算" : "Usage & budgets";
}
export function BudgetTabs({host,current,select}:{host:PraxisUsageHost; current:BudgetTab; select:(key:BudgetTab)=>void}) {
  const lang = host.locale === "zh-CN" ? 0 : host.locale === "ja-JP" ? 2 : 1;
  return <div data-praxis-tabs role="tablist" aria-label={budgetTitle(host)}>
    {(Object.keys(views) as BudgetTab[]).map(key=>{
      const policy = key==="policies" || key==="topups";
      const page = policy ? "/usage/policies" : "/usage/tenant";
      if (!host.hasCapability(policy?"usage.policy.manage":"usage.tenant.read") || (host.availablePages && !host.availablePages.includes(page))) return null;
      return <Button key={key} variant="ghost" role="tab" id={"usage-"+key} aria-selected={current===key} tabIndex={current===key?0:-1}
        onClick={()=>select(key)}>{views[key][lang]}</Button>
    })}
  </div>
}
