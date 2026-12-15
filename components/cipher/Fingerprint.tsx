import { cn } from "@/components/ui/cn";

export interface FingerprintProps {
  /** The record hash. Any string works; the same string always draws the same mark. */
  hash: string;
  /** Pixel size of the square mark. */
  size?: number;
  /** Accessible name. Leave undefined when the hash is shown next to it (it is then decorative). */
  label?: string;
  className?: string;
}

/** FNV-1a, then xorshift: small, fast, deterministic. Not for security, only for drawing. */
function seeded(hash: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < hash.length; i++) {
    h ^= hash.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  let x = h || 1;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 0xffffffff;
  };
}

const N = 5; // 5 × 5 diamonds, mirrored left to right like Imigongo panels
const CELL = 10;

/**
 * Imigongo fingerprint: a unique, mirror-symmetric field of diamonds generated from a hash, so two
 * records are easy to tell apart at a glance. Drawn in the product tint (illustration color), never
 * the accent, because it identifies a record and says nothing about whether it is verified.
 */
export function Fingerprint({ hash, size = 32, label, className }: FingerprintProps) {
  const rnd = seeded(hash);
  const cells: { x: number; y: number; kind: number }[] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < Math.ceil(N / 2); x++) {
      const kind = Math.floor(rnd() * 4); // 0 empty, 1 outline, 2 filled, 3 nested
      cells.push({ x, y, kind });
      if (x !== N - 1 - x) cells.push({ x: N - 1 - x, y, kind });
    }
  }
  const box = N * CELL;
  const d = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z`;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`-1 -1 ${box + 2} ${box + 2}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("flex-none rounded-sm bg-inset text-product-tint", className)}
    >
      {cells.map(({ x, y, kind }, i) => {
        if (kind === 0) return null;
        const cx = x * CELL + CELL / 2;
        const cy = y * CELL + CELL / 2;
        if (kind === 1) return <path key={i} d={d(cx, cy, CELL / 2 - 1.2)} fill="none" stroke="currentColor" strokeWidth={1.2} />;
        if (kind === 2) return <path key={i} d={d(cx, cy, CELL / 2 - 0.6)} fill="currentColor" opacity={0.85} />;
        return (
          <g key={i}>
            <path d={d(cx, cy, CELL / 2 - 1.2)} fill="none" stroke="currentColor" strokeWidth={1.2} />
            <path d={d(cx, cy, 1.6)} fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}
