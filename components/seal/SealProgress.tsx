import type { CSSProperties } from "react";
import { SEAL_MASTERS, diamond, opticalFor } from "./geometry";

export interface SealProgressProps {
  /** 0 to 1. */
  value: number;
  size?: number;
  /** Accessible name, e.g. "Upload progress". */
  label: string;
  /** Text for screen readers, e.g. "3 of 4 attestations". Defaults to a percentage. */
  valueText?: string;
  className?: string;
}

/**
 * The seal's rings as a progress indicator. The outer ring draws itself clockwise from the top
 * corner; the inner ring and core fill in at 50% and 100%. Neutral until complete: progress is
 * not proof, so it never uses the accent.
 */
export function SealProgress({ value, size = 48, label, valueText, className }: SealProgressProps) {
  const v = Math.min(1, Math.max(0, value));
  const mst = SEAL_MASTERS[opticalFor(size)];
  const c = mst.box / 2;
  const inner = mst.rings[1];
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v * 100)}
      aria-valuetext={valueText}
      className={["cx-seal-progress inline-flex text-fg-secondary", className].filter(Boolean).join(" ")}
      style={{ "--cx-progress": v } as CSSProperties}
    >
      <svg width={size} height={size} viewBox={`0 0 ${mst.box} ${mst.box}`} fill="none" aria-hidden="true" focusable="false">
        <path d={diamond(c, mst.rings[0])} stroke="var(--cx-color-line)" strokeWidth={mst.stroke} />
        <path
          className="cx-seal-progress-ring"
          d={diamond(c, mst.rings[0])}
          pathLength={1}
          stroke="currentColor"
          strokeWidth={mst.stroke}
          strokeLinejoin="miter"
        />
        {inner !== undefined && (
          <path
            d={diamond(c, inner)}
            stroke="currentColor"
            strokeWidth={mst.stroke}
            className="cx-seal-progress-step"
            data-on={v >= 0.5 ? "" : undefined}
          />
        )}
        <path d={diamond(c, mst.core)} fill="currentColor" className="cx-seal-progress-step" data-on={v >= 1 ? "" : undefined} />
      </svg>
    </span>
  );
}
