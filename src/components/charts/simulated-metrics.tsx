"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type MetricPoint = { step: string; latency: number };

/** Live chart of the synthetic latency recorded by each simulation step. */
export function SimulatedMetrics({ data }: { data: MetricPoint[] }) {
  return (
    <figure>
      <figcaption className="flex items-center justify-between font-mono text-[0.62rem] tracking-[0.14em] text-subtle uppercase">
        <span>Response time (ms)</span>
        <span className="rounded bg-warning/15 px-1.5 py-px tracking-normal text-warning normal-case">
          simulated
        </span>
      </figcaption>
      <div
        className="relative mt-2 h-28"
        role="img"
        aria-label={
          data.length
            ? `Simulated response times: ${data.map((d) => `${d.latency} ms`).join(", ")}`
            : "No simulation data yet"
        }
      >
        {data.length === 0 && (
          <p className="absolute inset-0 z-10 grid place-items-center font-mono text-[0.68rem] text-subtle">
            Run a simulation to plot response times
          </p>
        )}
        <ResponsiveContainer
          width="100%"
          height="100%"
          className={data.length === 0 ? "opacity-30" : undefined}
        >
          <AreaChart
            data={data.length ? data : [{ step: "", latency: 0 }]}
            margin={{ top: 6, right: 4, bottom: 0, left: -18 }}
          >
            <defs>
              <linearGradient id="lat-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="step"
              tick={{ fontSize: 9, fill: "var(--subtle)" }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 9, fill: "var(--subtle)" }}
              tickLine={false}
              axisLine={false}
              width={44}
            />
            <Tooltip
              cursor={{ stroke: "var(--border-strong)" }}
              contentStyle={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border-strong)",
                borderRadius: 8,
                fontSize: 11,
                color: "var(--fg)",
              }}
              labelStyle={{ color: "var(--muted)" }}
              formatter={(v) => [`${v} ms`, "latency"]}
            />
            <Area
              type="monotone"
              dataKey="latency"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#lat-fill)"
              isAnimationActive={data.length > 0}
              animationDuration={400}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
