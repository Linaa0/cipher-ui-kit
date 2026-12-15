"use client";

import { useId, type ReactNode } from "react";
import { NumberRoll } from "@/components/motion/NumberRoll";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";

export interface StatTileProps {
  label: string;
  /** Already formatted for the locale. Digits roll to new values. */
  value: string;
  /** Change versus the previous period, formatted, e.g. "4.2%". */
  delta?: string;
  /** Direction of the change. "up" is not always good: set `positive` to say which is. */
  trend?: "up" | "down" | "flat";
  /** Whether the trend is good news. Colors the delta success or danger; flat stays neutral. */
  positive?: boolean;
  /** Series for the sparkline (Capital). Drawn in the product's first chart color. */
  series?: number[];
  /** Context under the value, e.g. "last 30 days". */
  footnote?: ReactNode;
  className?: string;
}

/** A sparkline as one SVG path. Decorative: the value and delta carry the meaning. */
export function Sparkline({ series, className }: { series: number[]; className?: string }) {
  const id = useId().replace(/:/g, "");
  if (series.length < 2) return null;
  const w = 100;
  const h = 32;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const pts = series.map((v, i) => [(i / (series.length - 1)) * w, h - 2 - ((v - min) / span) * (h - 4)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join("");
  return (
    <svg aria-hidden viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className={cn("h-8 w-full text-chart-1", className)}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.25" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line}L${w} ${h}L0 ${h}Z`} fill={`url(#${id}-g)`} />
      <path d={line} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

/** Stat tile: label, rolling tabular value, delta and an optional sparkline. */
export function StatTile({ label, value, delta, trend = "flat", positive, series, footnote, className }: StatTileProps) {
  const s = useStrings();
  const tone = trend === "flat" || positive === undefined ? "text-fg-secondary" : positive ? "text-success" : "text-danger";
  return (
    <div className={cn("grid gap-2 rounded-lg border border-line bg-raised p-5", className)}>
      <p className="text-caption text-fg-secondary">{label}</p>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <NumberRoll value={value} className="text-h2 text-fg" />
        {delta && (
          <span className={cn("inline-flex items-center gap-1 text-caption tabular", tone)}>
            {trend !== "flat" && (
              <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className={trend === "down" ? "rotate-180" : undefined}>
                <path d="M5 1.5L8.5 6H1.5Z" fill="currentColor" />
              </svg>
            )}
            <span className="sr-only">{trend === "up" ? s.trendUp(delta) : trend === "down" ? s.trendDown(delta) : delta}</span>
            <span aria-hidden>{delta}</span>
          </span>
        )}
      </div>
      {series && <Sparkline series={series} />}
      {footnote && <p className="text-caption text-fg-tertiary">{footnote}</p>}
    </div>
  );
}
