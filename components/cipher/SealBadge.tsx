import { Seal } from "@/components/seal/Seal";
import { SEAL_LABELS, type SealState } from "@/components/seal/geometry";
import { cn } from "@/components/ui/cn";

export interface SealBadgeProps {
  state: SealState;
  /** Visible label. Defaults to the state name (Verified, Pending …). Pass translated text. */
  label?: string;
  /** Who verified it, e.g. "Rwanda Land Authority". Shown after the label. */
  verifier?: string;
  /** "micro" (16px seal) for tables and running text, "small" (20px) for cards and headers. */
  size?: "micro" | "small";
  className?: string;
}

const TEXT: Record<SealState, string> = {
  verified: "text-accent-fg",
  pending: "text-info",
  unverified: "text-fg-secondary",
  revoked: "text-danger",
  expired: "text-fg-secondary",
  disputed: "text-warning",
};

/**
 * Inline seal and label for tables and text. The label always states the state in words, so color
 * is never the only signal. Only Verified is accent.
 */
export function SealBadge({ state, label, verifier, size = "micro", className }: SealBadgeProps) {
  return (
    <span className={cn("inline-flex max-w-full items-center gap-1.5 align-middle", size === "micro" ? "text-caption" : "text-body-s", className)} data-state={state}>
      <Seal state={state} size={size === "micro" ? 16 : 20} decorative className="flex-none" />
      <span className={cn("font-medium", TEXT[state])}>{label ?? SEAL_LABELS[state]}</span>
      {verifier && <span className="truncate text-fg-secondary">· {verifier}</span>}
    </span>
  );
}
