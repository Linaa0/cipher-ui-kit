"use client";

import * as AV from "@radix-ui/react-avatar";
import * as PG from "@radix-ui/react-progress";
import { useStrings } from "./strings";
import { cn } from "./cn";

/* ------------------------------------------------------------------ Avatar */

export type AvatarSize = "sm" | "md" | "lg";
const AV_SIZE: Record<AvatarSize, string> = {
  sm: "h-6 w-6 text-overline",
  md: "h-8 w-8 text-caption",
  lg: "h-12 w-12 text-body-m",
};
export interface AvatarProps {
  /** Full name. Used for the initials and the accessible name. */
  name: string;
  src?: string;
  size?: AvatarSize;
  /** "person" is round; "org" (a bank, a ministry) is square so the two never get confused. */
  kind?: "person" | "org";
  className?: string;
}
const initials = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/** Person or organisation. Falls back to initials while the image loads or if it fails. */
export function Avatar({ name, src, size = "md", kind = "person", className }: AvatarProps) {
  return (
    <AV.Root
      className={cn(
        "inline-flex flex-none select-none items-center justify-center overflow-hidden border border-line bg-inset font-medium text-fg-secondary",
        kind === "person" ? "rounded-full" : "rounded-md",
        AV_SIZE[size],
        className,
      )}
    >
      {src && <AV.Image src={src} alt={name} className="h-full w-full object-cover" />}
      <AV.Fallback delayMs={src ? 300 : 0} aria-label={name} role="img">
        {initials(name)}
      </AV.Fallback>
    </AV.Root>
  );
}

export interface AvatarStackProps {
  people: { name: string; src?: string }[];
  /** How many to show before "+N". */
  max?: number;
  size?: AvatarSize;
  className?: string;
}
/** Overlapping avatars for the signers or reviewers of a record. The overflow count is announced. */
export function AvatarStack({ people, max = 4, size = "md", className }: AvatarStackProps) {
  const s = useStrings();
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div className={cn("flex items-center", className)}>
      {shown.map((p, i) => (
        <Avatar key={`${p.name}-${i}`} name={p.name} src={p.src} size={size} className={cn("ring-2 ring-(--cx-color-bg)", i > 0 && "-ms-2")} />
      ))}
      {rest > 0 && (
        <span
          role="img"
          aria-label={s.moreAvatars(rest)}
          className={cn("-ms-2 inline-flex items-center justify-center rounded-full border border-line bg-raised font-medium tabular text-fg-secondary ring-2 ring-(--cx-color-bg)", AV_SIZE[size])}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ Progress */

export interface ProgressProps {
  /** 0–100. Leave undefined for indeterminate (unknown length). */
  value?: number;
  /** Accessible name, e.g. "Uploading deed". */
  label: string;
  /** Show the percentage after the bar. */
  showValue?: boolean;
  tone?: "neutral" | "accent";
  size?: "sm" | "md";
  className?: string;
}
/** Linear progress. Neutral by default; accent only for a verification that is running. */
export function Progress({ value, label, showValue, tone = "neutral", size = "md", className }: ProgressProps) {
  const s = useStrings();
  const indeterminate = value === undefined;
  const pct = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <PG.Root
        value={indeterminate ? null : pct}
        aria-label={label}
        getValueLabel={(v, max) => s.progress(Math.round((v / max) * 100))}
        className={cn("relative flex-1 overflow-hidden rounded-full bg-inset", size === "sm" ? "h-1" : "h-1.5")}
      >
        <PG.Indicator
          className={cn(
            "h-full w-full rounded-full",
            tone === "accent" ? "bg-accent" : "bg-fg-secondary",
            indeterminate ? "cx-progress-indeterminate" : "cx-progress-fill",
          )}
          style={indeterminate ? undefined : { transform: `scaleX(${pct / 100})` }}
        />
      </PG.Root>
      {showValue && !indeterminate && <span className="w-10 text-end text-caption tabular text-fg-secondary">{s.progress(pct)}</span>}
    </div>
  );
}
