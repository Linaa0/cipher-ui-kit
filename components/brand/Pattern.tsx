import { useId } from "react";

export type PatternVariant = "lattice" | "chevron" | "steps";

export interface PatternProps {
  variant?: PatternVariant;
  /** Tile size in px. Keep to multiples of 8. */
  tile?: number;
  /** Where the pattern fades out. Patterns never sit behind body text at full strength. */
  fade?: "left" | "right" | "bottom" | "radial" | "none";
  className?: string;
}

/**
 * Imigongo pattern texture, built from the seal's own geometry.
 * Rules: one pattern per view, hero and empty states only, 6% strength by default.
 */
export function Pattern({ variant = "lattice", tile = 48, fade = "left", className }: PatternProps) {
  const id = useId().replace(/:/g, "");
  const t = tile;
  const h = t / 2;
  const sw = Math.max(1, t / 32);

  const tileContent = {
    // nested diamonds, the seal unrolled into a field
    lattice: (
      <>
        <path d={`M${h} 2L${t - 2} ${h}L${h} ${t - 2}L2 ${h}Z`} stroke="currentColor" strokeWidth={sw} fill="none" />
        <path d={`M${h} ${t * 0.3}L${t * 0.7} ${h}L${h} ${t * 0.7}L${t * 0.3} ${h}Z`} stroke="currentColor" strokeWidth={sw} fill="none" />
      </>
    ),
    // Imigongo zigzag bands
    chevron: (
      <>
        <path d={`M0 ${t * 0.35}L${h} ${t * 0.1}L${t} ${t * 0.35}`} stroke="currentColor" strokeWidth={sw * 1.5} fill="none" />
        <path d={`M0 ${t * 0.85}L${h} ${t * 0.6}L${t} ${t * 0.85}`} stroke="currentColor" strokeWidth={sw * 1.5} fill="none" />
      </>
    ),
    // stepped diamond, the hand-built version of the seal
    steps: (
      <path
        d={`M${h - 4} 4H${h + 4}V${h * 0.5}H${h + h * 0.5}V${h - 4}H${t - 4}V${h + 4}H${h + h * 0.5}V${h * 1.5}H${h + 4}V${t - 4}H${h - 4}V${h * 1.5}H${h * 0.5}V${h + 4}H4V${h - 4}H${h * 0.5}V${h * 0.5}H${h - 4}Z`}
        stroke="currentColor"
        strokeWidth={sw}
        fill="none"
      />
    ),
  }[variant];

  const masks: Record<NonNullable<PatternProps["fade"]>, string | undefined> = {
    left: "linear-gradient(90deg, transparent 0%, #000 55%)",
    right: "linear-gradient(270deg, transparent 0%, #000 55%)",
    bottom: "linear-gradient(0deg, transparent 0%, #000 70%)",
    radial: "radial-gradient(ellipse at center, #000 0%, transparent 70%)",
    none: undefined,
  };

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={["cx-pattern pointer-events-none absolute inset-0 h-full w-full text-fg-tertiary", className]
        .filter(Boolean)
        .join(" ")}
      style={{ opacity: "var(--cx-pattern-strength, 0.06)", maskImage: masks[fade], WebkitMaskImage: masks[fade] }}
    >
      <defs>
        <pattern id={`p${id}`} width={t} height={t} patternUnits="userSpaceOnUse">
          {tileContent}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#p${id})`} />
    </svg>
  );
}
