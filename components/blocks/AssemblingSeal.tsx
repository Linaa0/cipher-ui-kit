import type { CSSProperties } from "react";
import { Seal } from "@/components/seal/Seal";
import { SEAL_MASTERS } from "@/components/seal/geometry";
import { cn } from "@/components/ui/cn";

export interface AssemblingSealProps {
  size?: number;
  /** Accessible name of the finished seal. */
  label?: string;
  className?: string;
}

const M = SEAL_MASTERS.full;
const C = M.box / 2;
const STEP = 4; // lattice step in seal units (box 48)

/** Points along a diamond ring, one every STEP units, starting at the top corner. */
function ring(r: number) {
  const side = r * Math.SQRT2;
  const n = Math.max(4, Math.round((side / STEP) * 1)) * 4;
  const corners = [
    [C, C - r],
    [C + r, C],
    [C, C + r],
    [C - r, C],
  ];
  const out: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * 4;
    const k = Math.floor(t);
    const f = t - k;
    const [x0, y0] = corners[k];
    const [x1, y1] = corners[(k + 1) % 4];
    out.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f]);
  }
  return out;
}

// Deterministic scatter: each ring point starts on a nearby lattice node, so the field "gives up" the seal.
const hash = (i: number) => {
  let x = (i + 1) * 2654435761;
  x ^= x >>> 13;
  x = Math.imul(x, 1274126177);
  return ((x ^ (x >>> 16)) >>> 0) / 0xffffffff;
};

const PARTS = [...ring(M.rings[0]), ...ring(M.rings[1]), ...ring(M.core * 0.6)].map(([x, y], i) => {
  const a = hash(i) * Math.PI * 2;
  const d = 8 + hash(i + 99) * 14;
  const sx = Math.round((x + Math.cos(a) * d) / STEP) * STEP;
  const sy = Math.round((y + Math.sin(a) * d) / STEP) * STEP;
  return { x, y, dx: sx - x, dy: sy - y, delay: hash(i + 7) };
});

const FIELD: [number, number][] = [];
for (let y = -STEP * 2; y <= M.box + STEP * 2; y += STEP) for (let x = -STEP * 2; x <= M.box + STEP * 2; x += STEP) if ((x + y) % (STEP * 2) === 0) FIELD.push([x, y]);

/**
 * Brand hero: a field of Imigongo lattice points gives up the diamonds of the seal, they travel
 * into the rings, and the seal locks in. Transform and opacity only. Reduced motion shows the seal.
 * Server-safe: the whole sequence is CSS, timed from motion tokens.
 */
export function AssemblingSeal({ size = 240, label = "Cipher Seal, verified", className }: AssemblingSealProps) {
  return (
    <div className={cn("cx-assemble relative", className)} style={{ width: size, height: size } as CSSProperties}>
      <svg aria-hidden viewBox={`${-STEP * 2} ${-STEP * 2} ${M.box + STEP * 4} ${M.box + STEP * 4}`} className="absolute inset-[-16.6%] h-[133.3%] w-[133.3%] overflow-visible">
        <g className="cx-assemble-field text-line-strong">
          {FIELD.map(([x, y]) => (
            <path key={`${x}.${y}`} d={`M${x} ${y - 0.6}L${x + 0.6} ${y}L${x} ${y + 0.6}L${x - 0.6} ${y}Z`} fill="currentColor" />
          ))}
        </g>
        <g className="cx-assemble-parts text-accent-fg">
          {PARTS.map((p, i) => (
            <path
              key={i}
              d={`M${p.x} ${p.y - 0.9}L${p.x + 0.9} ${p.y}L${p.x} ${p.y + 0.9}L${p.x - 0.9} ${p.y}Z`}
              fill="currentColor"
              className="cx-assemble-part"
              style={{ "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--d": p.delay } as CSSProperties}
            />
          ))}
        </g>
      </svg>
      <div className="cx-assemble-seal absolute inset-0">
        <Seal state="verified" size={size} label={label} />
      </div>
    </div>
  );
}
