"use client";

import type { ReactNode } from "react";
import { Seal } from "@/components/seal/Seal";
import type { SealState } from "@/components/seal/geometry";
import { useSpotlight } from "@/components/motion/Spotlight";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";
import { HashChip } from "./HashChip";

export type Product = "land" | "capital" | "permit";

export interface RecordField {
  label: string;
  value: ReactNode;
  /** Mono for IDs, UPIs and account numbers. Numbers are always tabular. */
  mono?: boolean;
}

export interface RecordCardProps {
  product: Product;
  state: SealState;
  /** Overline, e.g. "Cipher Land record". */
  kind: string;
  /** The sentence that answers the question, e.g. "Verified. Owned by Jean Mukamana since March 2019." */
  title: ReactNode;
  /** The record's main ID (UPI, account, permit number). Shown in mono under the title. */
  recordId?: string;
  fields?: RecordField[];
  /** Who issued or holds the record, e.g. "Rwanda Land Management and Use Authority". */
  issuer?: string;
  /** When it was last checked. Pass a <time> element so the absolute date is machine readable. */
  checked?: ReactNode;
  hash?: string;
  /** The footer action. Usually a link or button labelled “View proof”. */
  action?: ReactNode;
  /** Lift and spotlight on hover. Turn off when the card is not clickable as a whole. */
  interactive?: boolean;
  /** Heading level for the title, so the card fits the page outline. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/**
 * The flagship. One sentence that answers “is this real and whose is it?”, the evidence under it,
 * and a way to the proof. The seal carries the state; the product stripe says which registry.
 */
export function RecordCard({
  product,
  state,
  kind,
  title,
  recordId,
  fields = [],
  issuer,
  checked,
  hash,
  action,
  interactive = true,
  headingLevel = 3,
  className,
}: RecordCardProps) {
  const spot = useSpotlight<HTMLElement>();
  const s = useStrings();
  const H = `h${headingLevel}` as const;
  return (
    <article
      ref={spot}
      data-product={product}
      data-state={state}
      data-interactive={interactive || undefined}
      data-spotlight={state === "verified" ? "verified" : ""}
      className={cn(
        "cx-record cx-spotlight relative flex flex-col overflow-hidden",
        className,
      )}
    >
      <div className="flex items-start gap-4 p-5 pb-4">
        <Seal state={state} size={40} className="mt-0.5 flex-none" />
        <div className="grid min-w-0 flex-1 gap-1">
          <p className="eyebrow text-overline text-fg-tertiary">{kind}</p>
          <H className="text-h4 text-fg">{title}</H>
          {recordId && (
            <p className="font-mono text-mono-m text-fg-secondary">
              {recordId}
            </p>
          )}
        </div>
      </div>

      {fields.length > 0 && (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line px-5 py-4 md:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
          {fields.map((f) => (
            <div key={f.label} className="grid min-w-0 gap-0.5">
              <dt className="text-caption text-fg-tertiary">{f.label}</dt>
              <dd
                className={cn(
                  "tabular truncate text-body-s text-fg",
                  f.mono && "font-mono text-mono-s",
                )}
              >
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {(issuer || hash) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
          {issuer && (
            <p className="min-w-0 text-caption text-fg-secondary">{issuer}</p>
          )}
          {hash && <HashChip hash={hash} fingerprint />}
        </div>
      )}

      {(checked || action) && (
        <footer className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line bg-inset/50 px-5 py-3">
          <p className="text-caption tabular text-fg-tertiary">
            {checked ? (
              <>
                {s.lastChecked("")}
                {checked}
              </>
            ) : null}
          </p>
          {action}
        </footer>
      )}
    </article>
  );
}
