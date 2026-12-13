import { SEAL_MASTERS, diamond, opticalFor } from "./geometry";

export interface SealLoaderProps {
  size?: number;
  /** Visible or screen-reader text announced while loading. */
  label?: string;
  /** "muted" for loaders on a surface, "current" to inherit the text color (inside buttons). */
  tone?: "muted" | "current";
  className?: string;
}

/** The seal as a loading indicator: rings light up from the outside in, then reset. */
export function SealLoader({ size = 24, label = "Checking the record", tone = "muted", className }: SealLoaderProps) {
  const m = SEAL_MASTERS[opticalFor(size)];
  const c = m.box / 2;
  return (
    <span role="status" className={["inline-flex items-center", className].filter(Boolean).join(" ")}>
      <svg
        className={tone === "muted" ? "cx-seal-loader text-fg-tertiary" : "cx-seal-loader"}
        width={size}
        height={size}
        viewBox={`0 0 ${m.box} ${m.box}`}
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        {m.rings.map((r, i) => (
          <path key={r} className={`cx-loader-step cx-loader-step-${i}`} d={diamond(c, r)} stroke="currentColor" strokeWidth={m.stroke} />
        ))}
        <path className={`cx-loader-step cx-loader-step-${m.rings.length}`} d={diamond(c, m.core)} fill="currentColor" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
