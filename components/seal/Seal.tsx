import { useId } from "react";
import {
  SEAL_COLORS,
  SEAL_LABELS,
  SEAL_MASTERS,
  SEAL_SIZES,
  diamond,
  leftHalf,
  opticalFor,
  type SealSize,
  type SealState,
} from "./geometry";

export interface SealProps {
  state?: SealState;
  /** Named size (sm 16, md 24, lg 48, xl 96) or any pixel size for heroes. */
  size?: SealSize | number;
  /** "state" colors by meaning. "mono" draws in currentColor for one-color stamps and print. */
  tone?: "state" | "mono";
  /** Plays the lock-in animation once on mount. Ignored with prefers-reduced-motion. */
  animate?: boolean;
  /** Hide from assistive tech when a visible text label sits next to the seal. */
  decorative?: boolean;
  /** Override the accessible name, e.g. "Verified record". */
  label?: string;
  /** Explicit color, used by the SVG exporter. Prefer tone. */
  color?: string;
  className?: string;
}

export function Seal({
  state = "verified",
  size = "lg",
  tone = "state",
  animate = false,
  decorative = false,
  label,
  color,
  className,
}: SealProps) {
  const px = typeof size === "number" ? size : SEAL_SIZES[size];
  const m = SEAL_MASTERS[opticalFor(px)];
  const c = m.box / 2;
  const id = useId().replace(/:/g, "");
  const ink = color ?? (tone === "mono" ? "currentColor" : SEAL_COLORS[state]);
  const name = label ?? SEAL_LABELS[state];

  // Pending dashes are fitted to the ring so a dash always sits centred on each corner.
  const side = m.rings[0] * Math.SQRT2;
  const perSide = m.box >= 48 ? 4 : m.box >= 24 ? 3 : 2;
  const period = side / perSide;
  const dashLen = period * 0.58;
  const pendingDash = `${dashLen.toFixed(3)} ${(period - dashLen).toFixed(3)}`;
  const ringDash = (i: number) =>
    i === 0 && state === "pending" ? pendingDash : i === 0 && state === "expired" ? m.dot : undefined;

  const coreFilled = state === "verified" || state === "pending";
  const coreOutlined = state === "expired" || state === "disputed";
  const coreR = m.core - (coreOutlined ? m.coreStroke / 2 : 0);

  // Revoked: struck off the register. A horizontal bar through the seal, cut out of the rings by a
  // mask so it reads on any background.
  const bar = state === "revoked";
  const barGap = m.stroke * 0.6;
  const b0 = 0;
  const b1 = m.box;

  return (
    <svg
      className={["cx-seal", className].filter(Boolean).join(" ")}
      data-state={state}
      data-animate={animate ? "lock" : undefined}
      width={px}
      height={px}
      viewBox={`0 0 ${m.box} ${m.box}`}
      fill="none"
      style={{ color: ink }}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : name}
      focusable="false"
    >
      {bar && (
        <defs>
          <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={m.box} height={m.box}>
            <rect width={m.box} height={m.box} fill="#fff" />
            <line x1={b0} y1={c} x2={b1} y2={c} stroke="#000" strokeWidth={m.stroke + barGap * 2} />
          </mask>
        </defs>
      )}
      <g mask={bar ? `url(#m${id})` : undefined}>
        {m.rings.map((r, i) => (
          <path
            key={r}
            className={`cx-seal-ring cx-seal-ring-${i}`}
            d={diamond(c, r)}
            stroke="currentColor"
            strokeWidth={m.stroke}
            strokeLinejoin="miter"
            strokeLinecap={ringDash(i) === m.dot ? "round" : "butt"}
            strokeDasharray={ringDash(i)}
            strokeDashoffset={i === 0 && state === "pending" ? (dashLen / 2).toFixed(3) : undefined}
          />
        ))}
        {coreFilled && (
          <path
            className="cx-seal-core"
            d={diamond(c, m.core)}
            fill="currentColor"
            opacity={state === "pending" ? 0.4 : undefined}
          />
        )}
        {coreOutlined && (
          <path d={diamond(c, coreR)} stroke="currentColor" strokeWidth={m.coreStroke} />
        )}
        {state === "disputed" && <path d={leftHalf(c, m.core)} fill="currentColor" />}
      </g>
      {bar && <line x1={b0} y1={c} x2={b1} y2={c} stroke="currentColor" strokeWidth={m.stroke} />}
    </svg>
  );
}
