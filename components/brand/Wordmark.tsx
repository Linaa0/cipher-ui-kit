import { WORDMARK } from "./wordmark-data";
import { Seal } from "../seal/Seal";

export interface WordmarkProps {
  /** Rendered cap height in px. Minimum 10 on screen. */
  height?: number;
  /** "brand": letters in the text color, diamond in the accent. "mono": everything in currentColor. */
  tone?: "brand" | "mono";
  /** Explicit colors, used by the SVG exporter. */
  ink?: string;
  accent?: string;
  className?: string;
  title?: string;
}

export function Wordmark({ height = 24, tone = "brand", ink, accent, className, title = "Cipher" }: WordmarkProps) {
  const width = (WORDMARK.width / WORDMARK.capHeight) * height;
  const dot = accent ?? (tone === "mono" ? "currentColor" : "var(--cx-color-accent-fg)");
  return (
    <svg
      className={className}
      width={Math.round(width * 10) / 10}
      height={height}
      viewBox={WORDMARK.viewBox}
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      style={ink ? { color: ink } : undefined}
    >
      <path d={WORDMARK.letters} fill="currentColor" />
      <path d={WORDMARK.diamond} fill={dot} />
    </svg>
  );
}

export interface LockupProps {
  height?: number;
  tone?: "brand" | "mono";
  className?: string;
}

/** Monogram plus wordmark. The seal sits at 1.6x the cap height, gap is one cap height x 0.6. */
export function Lockup({ height = 16, tone = "brand", className }: LockupProps) {
  const seal = Math.round(height * 1.6);
  return (
    <span
      className={["inline-flex items-center text-fg", className].filter(Boolean).join(" ")}
      style={{ gap: Math.round(height * 0.6) }}
      role="img"
      aria-label="Cipher"
    >
      <Seal size={seal} tone={tone === "mono" ? "mono" : "state"} decorative />
      <Wordmark height={height} tone={tone} title="" className="block" />
    </span>
  );
}
