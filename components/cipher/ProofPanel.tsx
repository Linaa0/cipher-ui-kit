"use client";

import * as C from "@radix-ui/react-collapsible";
import { useId, type ReactNode } from "react";
import { Seal } from "@/components/seal/Seal";
import type { SealState } from "@/components/seal/geometry";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";
import { HashChip } from "./HashChip";

export interface Attestation {
  id: string;
  /** What happened, e.g. "Title verified", "Transfer registered". */
  action: string;
  /** Who did it: a person, an office or a system. */
  actor: string;
  /** How, e.g. "In-person, national ID", "Registry match", "Notary signature". */
  method: string;
  /** Render a <time dateTime=…> element. */
  when: ReactNode;
  state: SealState;
  hash?: string;
  signature?: string;
}

export interface ProofPanelProps {
  entries: Attestation[];
  /** Heading. Defaults to the translated “Chain of custody”. */
  title?: ReactNode;
  className?: string;
}

/**
 * Chain of custody: a vertical timeline of attestations, newest first. The connecting line draws as
 * the panel scrolls into view (CSS scroll-driven, static where unsupported). Each entry expands to
 * show its hash and signature.
 */
export function ProofPanel({ entries, title, className }: ProofPanelProps) {
  const s = useStrings();
  const id = useId();
  return (
    <section aria-labelledby={`${id}-t`} className={cn("rounded-lg border border-line bg-raised p-5", className)}>
      <h3 id={`${id}-t`} className="text-label text-fg">
        {title ?? s.chainOfCustody}
      </h3>
      <ol className="cx-timeline mt-4">
        <span aria-hidden className="cx-timeline-line" />
        {entries.map((e, i) => (
          <li key={e.id} className="relative grid grid-cols-[var(--cx-space-6)_1fr] gap-x-3 pb-5 last:pb-0">
            <span aria-hidden className="relative z-10 flex h-6 items-center justify-center bg-raised">
              <Seal state={e.state} size={16} decorative className="cx-timeline-marker" />
            </span>
            <C.Root className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <p className="text-body-s font-medium text-fg">{e.action}</p>
                <p className="text-caption tabular text-fg-tertiary">{e.when}</p>
              </div>
              <p className="mt-0.5 text-caption text-fg-secondary">
                {e.actor} · {e.method}
              </p>
              {(e.hash || e.signature) && (
                <>
                  <C.Trigger className="group mt-2 inline-flex min-h-7 items-center gap-1 rounded-sm text-caption text-fg-secondary hover:text-fg">
                    {s.showDetails}
                    <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.25" className="transition-transform duration-base ease-standard group-data-[state=open]:rotate-180">
                      <path d="M3 4.5l3 3 3-3" />
                    </svg>
                  </C.Trigger>
                  <C.Content className="cx-collapse">
                    <dl className="mt-2 grid gap-2 rounded-md bg-inset p-3">
                      {e.hash && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <dt className="w-20 text-caption text-fg-tertiary">{s.hash}</dt>
                          <dd>
                            <HashChip hash={e.hash} fingerprint />
                          </dd>
                        </div>
                      )}
                      {e.signature && (
                        <div className="flex flex-wrap items-start gap-x-3 gap-y-1">
                          <dt className="w-20 text-caption text-fg-tertiary">{s.signature}</dt>
                          <dd className="min-w-0 flex-1 break-all font-mono text-mono-s text-fg-secondary">{e.signature}</dd>
                        </div>
                      )}
                    </dl>
                  </C.Content>
                </>
              )}
            </C.Root>
            {i === 0 && <span className="sr-only">({s.current})</span>}
          </li>
        ))}
      </ol>
    </section>
  );
}
