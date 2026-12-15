import { useId, type ReactNode } from "react";
import { cn } from "@/components/ui/cn";

export type Point = [x: number, y: number];

export interface ParcelMapProps {
  /** The parcel boundary, in any planar units (metres in a local grid works well). */
  parcel: Point[];
  /** Neighbouring parcels, drawn as hairlines. */
  neighbours?: Point[][];
  /** Coordinate labels for the parcel corners, e.g. ["30.1132° E, 1.9441° S", …]. Same order as parcel. */
  corners?: string[];
  /** Whether the parcel is verified. Verified fills with a low-alpha accent; anything else stays neutral. */
  verified?: boolean;
  /** Accessible description, e.g. "Parcel 1/02/05/03/3417, 612 m², four corners". */
  label: string;
  /** Text in the bottom-left, e.g. a scale or the UPI. */
  caption?: ReactNode;
  className?: string;
}

/**
 * Parcel map preview for Cipher Land. An SVG plot, not a map tile: the parcel outline draws itself,
 * neighbours sit in hairlines, corners carry their coordinates in mono. Accent fill only if verified.
 */
export function ParcelMap({ parcel, neighbours = [], corners, verified = false, label, caption, className }: ParcelMapProps) {
  const id = useId().replace(/:/g, "");
  const all = [parcel, ...neighbours].flat();
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  const w = Math.max(...xs) - minX || 1;
  const h = Math.max(...ys) - minY || 1;
  const pad = Math.max(w, h) * 0.18;
  const vb = `${minX - pad} ${minY - pad} ${w + pad * 2} ${h + pad * 2}`;
  const d = (pts: Point[]) => `M${pts.map((p) => p.join(" ")).join("L")}Z`;
  const unit = Math.max(w, h) / 100; // stroke and type scale with the drawing
  const centre: Point = [parcel.reduce((a, p) => a + p[0], 0) / parcel.length, parcel.reduce((a, p) => a + p[1], 0) / parcel.length];

  return (
    <figure className={cn("relative overflow-hidden rounded-lg border border-line bg-inset", className)}>
      <svg viewBox={vb} role="img" aria-labelledby={`${id}-l`} className="block h-auto w-full" preserveAspectRatio="xMidYMid meet">
        <title id={`${id}-l`}>{label}</title>
        <defs>
          <pattern id={`${id}-grid`} width={unit * 10} height={unit * 10} patternUnits="userSpaceOnUse">
            <path d={`M${unit * 10} 0H0V${unit * 10}`} fill="none" className="stroke-line" strokeWidth={unit * 0.15} />
          </pattern>
        </defs>
        <rect x={minX - pad} y={minY - pad} width={w + pad * 2} height={h + pad * 2} fill={`url(#${id}-grid)`} />
        {neighbours.map((n, i) => (
          <path key={i} d={d(n)} fill="none" className="stroke-line-strong" strokeWidth={unit * 0.35} />
        ))}
        <path d={d(parcel)} className={cn("cx-parcel-fill", verified ? "fill-accent-subtle" : "fill-hover")} />
        <path d={d(parcel)} pathLength={1} fill="none" className={cn("cx-parcel-outline", verified ? "stroke-accent-line" : "stroke-fg-secondary")} strokeWidth={unit * 0.8} strokeLinejoin="round" />
        {parcel.map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y - unit * 1.4}L${x + unit * 1.4} ${y}L${x} ${y + unit * 1.4}L${x - unit * 1.4} ${y}Z`} className={verified ? "fill-accent-fg" : "fill-fg-secondary"} />
            {corners?.[i] && (
              <text
                x={x + (x < centre[0] ? -unit * 2.4 : unit * 2.4)}
                y={y + (y < centre[1] ? -unit * 2.4 : unit * 4.2)}
                textAnchor={x < centre[0] ? "end" : "start"}
                className="fill-fg-secondary font-mono"
                style={{ fontSize: unit * 3.2 }}
              >
                {corners[i]}
              </text>
            )}
          </g>
        ))}
      </svg>
      {caption && <figcaption className="absolute bottom-2 start-3 font-mono text-mono-s text-fg-tertiary">{caption}</figcaption>}
    </figure>
  );
}
