import type { ReactNode } from "react";
import { cn } from "@/components/ui/cn";

export type EmptyMotif = "search" | "records" | "documents" | "activity";

export interface EmptyStateProps {
  motif?: EmptyMotif;
  title: ReactNode;
  /** One sentence on why it is empty or what to do. */
  description?: ReactNode;
  /** The one clear action. A Button, usually. */
  action?: ReactNode;
  /** Heading level, to fit the page outline. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/**
 * Imigongo illustrations built from the same diamond geometry as the seal and pattern. Each motif
 * is a small composition in the product tint: no stock art, no people.
 */
function Motif({ motif }: { motif: EmptyMotif }) {
  const D = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z`;
  const steps = (cx: number, cy: number) => [24, 16, 8].map((r) => <path key={r} d={D(cx, cy, r)} />);
  return (
    <svg aria-hidden viewBox="0 0 160 96" className="h-24 w-40 text-product-tint" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      {/* chevron band */}
      <path d="M0 88 L16 76 L32 88 L48 76 L64 88 L80 76 L96 88 L112 76 L128 88 L144 76 L160 88" opacity="0.35" />
      {motif === "search" && (
        <>
          <g opacity="0.45">{steps(56, 40)}</g>
          <path d={D(104, 40, 24)} strokeDasharray="4 4" />
          <path d="M120 56 L136 72" strokeLinecap="round" />
        </>
      )}
      {motif === "records" && (
        <>
          <g opacity="0.35">{steps(48, 40)}</g>
          <g>{steps(80, 40)}</g>
          <g opacity="0.35">{steps(112, 40)}</g>
        </>
      )}
      {motif === "documents" && (
        <>
          <rect x="52" y="12" width="44" height="56" rx="3" opacity="0.4" />
          <rect x="64" y="20" width="44" height="56" rx="3" />
          <path d={D(86, 48, 10)} />
          <path d={D(86, 48, 4)} fill="currentColor" />
        </>
      )}
      {motif === "activity" && (
        <>
          <path d="M80 8 V72" opacity="0.35" />
          {[20, 40, 60].map((y, i) => (
            <path key={y} d={D(80, y, 6)} fill={i === 0 ? "currentColor" : "none"} />
          ))}
          <path d="M92 20 H124 M92 40 H116 M92 60 H120" opacity="0.5" />
        </>
      )}
    </svg>
  );
}

/** Empty state: an Imigongo motif, a title, one sentence, and one clear action. */
export function EmptyState({ motif = "records", title, description, action, headingLevel = 3, className }: EmptyStateProps) {
  const H = `h${headingLevel}` as const;
  return (
    <div className={cn("mx-auto grid max-w-sm justify-items-center gap-3 px-6 py-10 text-center", className)}>
      <Motif motif={motif} />
      <H className="mt-2 text-h4 text-fg">{title}</H>
      {description && <p className="text-body-s text-fg-secondary">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
