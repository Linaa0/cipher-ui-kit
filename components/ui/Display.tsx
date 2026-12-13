// Small display primitives: Kbd, Badge, Tag, Divider, Skeleton. Server-safe.
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

/* ------------------------------------------------------------------ Kbd */

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}
/** A key on the keyboard. Use one Kbd per key: <Kbd>Ctrl</Kbd><Kbd>K</Kbd>. */
export function Kbd({ className, ...rest }: KbdProps) {
  return (
    <kbd
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-sm border border-line bg-raised px-1 font-mono text-mono-s text-fg-secondary shadow-[inset_0_-1px_0_0_var(--cx-color-line)]",
        className,
      )}
      {...rest}
    />
  );
}

/* ------------------------------------------------------------------ Badge */

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "info";
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** A leading dot. Color is never the only signal: the text says the state. */
  dot?: boolean;
  /** Pulses the dot. Only for live, which is accent. */
  live?: boolean;
}
const BADGE: Record<BadgeTone, string> = {
  neutral: "border-line bg-inset text-fg-secondary",
  accent: "border-accent-line bg-accent-subtle text-accent-fg",
  success: "border-success-line bg-success-subtle text-success",
  warning: "border-warning-line bg-warning-subtle text-warning",
  danger: "border-danger-line bg-danger-subtle text-danger",
  info: "border-info-line bg-info-subtle text-info",
};
/** Status label. Accent means verified or live, nothing else. */
export function Badge({ tone = "neutral", dot, live, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn("inline-flex min-h-6 items-center gap-1.5 rounded-sm border px-2 text-caption font-medium", BADGE[tone], className)}
      {...rest}
    >
      {(dot || live) && (
        <span aria-hidden className="relative flex h-1.5 w-1.5">
          {live && <span className="cx-live absolute inset-0 rounded-full bg-current" />}
          <span className="relative h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ Tag */

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Renders a remove button. Its name comes from removeLabel ("Remove Kigali"). */
  onRemove?: () => void;
  removeLabel?: string;
  icon?: ReactNode;
}
/** Neutral, user-made label: a filter, a district, a category. Never colored by meaning. */
export function Tag({ onRemove, removeLabel, icon, className, children, ...rest }: TagProps) {
  return (
    <span
      className={cn("inline-flex min-h-7 items-center gap-1.5 rounded-md border border-line bg-raised ps-2.5 text-body-s text-fg", onRemove ? "pe-1" : "pe-2.5", className)}
      {...rest}
    >
      {icon}
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel}
          className="cx-hit inline-flex h-5 w-5 items-center justify-center rounded-sm text-fg-tertiary transition-colors duration-instant ease-standard hover:bg-hover hover:text-fg"
        >
          <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3l6 6M9 3l-6 6" />
          </svg>
        </button>
      )}
    </span>
  );
}

/* ------------------------------------------------------------------ Divider */

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  /** "line" for product, "chevron" for section breaks on brand and docs pages. */
  variant?: "line" | "chevron";
  /** Optional centered label, e.g. "or". */
  label?: ReactNode;
}
export function Divider({ orientation = "horizontal", variant = "line", label, className, ...rest }: DividerProps) {
  if (orientation === "vertical") {
    return <div role="separator" aria-orientation="vertical" className={cn("w-px self-stretch bg-line", className)} {...rest} />;
  }
  if (label) {
    return (
      <div role="separator" className={cn("flex items-center gap-3 text-caption text-fg-tertiary", className)} {...rest}>
        <span className="h-px flex-1 bg-line" />
        {label}
        <span className="h-px flex-1 bg-line" />
      </div>
    );
  }
  return <div role="separator" className={cn(variant === "chevron" ? "cx-divider-chevron" : "h-px bg-line", className)} {...rest} />;
}

/* ------------------------------------------------------------------ Skeleton */

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** "line" for text, "block" for media and cards, "circle" for avatars. */
  shape?: "line" | "block" | "circle";
}
/** Lattice skeleton. Wrap a group of them in an element with role="status" and a label. */
export function Skeleton({ shape = "line", className, ...rest }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn("cx-skeleton", shape === "line" && "h-3", shape === "circle" && "rounded-full", shape === "block" && "rounded-md", className)}
      {...rest}
    />
  );
}
