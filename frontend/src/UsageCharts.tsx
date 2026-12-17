import { Input } from "./components/ui";
import React, { useEffect, useState } from "react";
import type { Point, UsageAnalysis } from "./project-client";
import type { PraxisUsageHost } from "./contracts";

export function costTotal(items: Point[]) {
  return [
    "USD " + money(items.reduce((sum, p) => sum + p.usd_micros, 0)),
    "CNY " + money(items.reduce((sum, p) => sum + p.cny_micros, 0)),
  ].join(" · ");
}
function money(amount: number) {
  return (amount / 1e6).toLocaleString(undefined, { maximumFractionDigits: 6 });
}
function Line({
  data,
  metric,
  label,
  index,
  setIndex,
}: {
  data: Point[];
  metric: "tokens" | "usd_micros" | "cny_micros";
  label: string;
  index: number;
  setIndex(i: number): void;
}) {
  const max = Math.max(1, ...data.map((d) => d[metric]));
  const fmt = (n: number) => (metric === "tokens" ? n.toLocaleString() : money(n));
  const x = (i: number) => 4 + (392 * i) / Math.max(1, data.length - 1);
  const y = (d: Point) => 92 - (d[metric] * 84) / max;
  const point = data[index]!;
  return (
    <div className="pu-chart">
      <strong>
        {label} · {fmt(point[metric])}
      </strong>
      <small>{point.key} UTC</small>
      <svg
        role="img"
        aria-label={label}
        viewBox="0 0 400 100"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          if (box.width)
            setIndex(
              Math.max(
                0,
                Math.min(data.length - 1, Math.round(((e.clientX - box.left) / box.width) * (data.length - 1))),
              ),
            );
        }}
      >
        {[8, 50, 92].map((h) => (
          <path key={h} stroke="#dce3ed" d={"M4 " + h + " H396"} />
        ))}
        <polyline
          fill="none"
          stroke={metric === "tokens" ? "#2663cd" : "#00796b"}
          strokeWidth="2"
          points={data.map((d, i) => x(i) + "," + y(d)).join(" ")}
        />
        <circle fill="currentColor" cx={x(index)} cy={y(point)} r="3" />
      </svg>
      <small>
        {data[0]?.key} — {data.at(-1)?.key} · max {fmt(max)}
      </small>
    </div>
  );
}
export function UsageCharts({ data, host }: { data: UsageAnalysis; host: PraxisUsageHost }) {
  const zh = host.locale === "zh-CN";
  const [index, setIndex] = useState(data.days.length - 1);
  const [names, setNames] = useState<Record<string, Map<string, string>>>({});
  useEffect(() => {
    const ctrl = new AbortController();
    for (const [key, source] of [
      ["members", host.choices?.members],
      ["departments", host.choices?.organizations],
    ] as const) {
      if (source && data[key].length)
        void source(ctrl.signal)
          .then((rows) => {
            if (!ctrl.signal.aborted)
              setNames((old) => ({ ...old, [key]: new Map(rows.map((r) => [r.value, r.label])) }));
          })
          .catch(() => {});
    }
    return () => ctrl.abort();
  }, [data, host]);
  const charts = { index, setIndex, data: data.days };
  return (
    <section className="pu-analysis">
      <div className="pu-plot-grid">
        <Line {...charts} label="Token" metric="tokens" />
        <Line {...charts} label="USD" metric="usd_micros" />
        <Line {...charts} label="CNY" metric="cny_micros" />
      </div>
      <Input
        type="range"
        min={0}
        max={data.days.length - 1}
        value={index}
        onChange={(e) => setIndex(Number(e.target.value))}
        aria-label={zh ? "选择入账日期" : "Recorded day"}
      />
      <p>
        {zh
          ? "按 UTC 入账日汇总，Token 含输入、输出和缓存读写。部门采用请求发起时的直属组织。"
          : "UTC posting date. Tokens include input, output and cache reads and writes. Department at admission."}
      </p>
      <div className="pu-plot-grid">
        {(["usd_micros","cny_micros"] as const).map(metric=>{
          const total=data.providers.reduce((sum,p)=>sum+p[metric],0)
          if(!total)return null
          return <div className="pu-chart" key={metric}><strong>{zh?"供应商成本占比":"Cost by provider"} · {metric==="usd_micros"?"USD":"CNY"}</strong>
            {data.providers.filter(p=>p[metric]>0).sort((a,b)=>b[metric]-a[metric]).map(p=><div key={p.key} className="pu-share">
              <span>{p.key}</span><progress max={total} value={p[metric]}/><span>{money(p[metric])} · {(p[metric]*100/total).toFixed(1)}%</span>
            </div>)}</div>
        })}
      </div>
      <div className="pu-plot-grid">
        {(["departments", "members", "models"] as const).map((key, i) => (
          <div key={key}>
            <strong>
              {(zh ? ["部门", "成员", "模型"] : ["Departments", "Members", "Models"])[i]} · Token Top 10
            </strong>
            {!data[key].length && <p>—</p>}
            {data[key].map((p, n) => (
              <details key={p.key}>
                <summary title={p.key}>
                  <span>
                    {n + 1}. {names[key]?.get(p.key) || p.key || (zh ? "未分配" : "Unassigned")}
                  </span>
                  <b>{p.tokens.toLocaleString()}</b>
                </summary>
                <div>
                  USD {money(p.usd_micros)} · CNY {money(p.cny_micros)}
                </div>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
