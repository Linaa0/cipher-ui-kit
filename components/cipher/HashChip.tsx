"use client";

import { useEffect, useRef, useState } from "react";
import { MOTION_TOKENS } from "@/tokens/dist/motion";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";
import { Fingerprint } from "./Fingerprint";

export interface HashChipProps {
  hash: string;
  /** Characters kept at each end. 0x7a3f…e91c is head 6, tail 4. */
  head?: number;
  tail?: number;
  /** Show the Imigongo fingerprint before the hash. */
  fingerprint?: boolean;
  /** Called after a successful copy, e.g. to show a toast. */
  onCopy?: (hash: string) => void;
  className?: string;
}

/** Middle-truncates a hash so the start and end, which people compare, stay visible. */
export function truncateMiddle(s: string, head = 6, tail = 4) {
  return s.length <= head + tail + 1 ? s : `${s.slice(0, head)}…${s.slice(-tail)}`;
}

/**
 * A hash as a button: mono, middle-truncated, copies on click. The copy icon morphs into a check
 * (path draw) and the change is announced. The full hash is in the accessible name and the title.
 */
export function HashChip({ hash, head = 6, tail = 4, fingerprint = false, onCopy, className }: HashChipProps) {
  const s = useStrings();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hash);
    } catch {
      /* blocked clipboard: the person can still select the text from the title */
    }
    setCopied(true);
    onCopy?.(hash);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), MOTION_TOKENS.delayMs.feedback);
  };
  return (
    <button
      type="button"
      onClick={copy}
      title={hash}
      aria-label={`${truncateMiddle(hash, head, tail)}, ${s.copyHash}`}
      aria-description={hash}
      data-copied={copied || undefined}
      className={cn(
        "cx-press cx-hit group inline-flex min-h-7 max-w-full items-center gap-2 rounded-md border border-line bg-inset ps-1 pe-2 font-mono text-mono-s text-fg transition-colors duration-fast ease-standard hover:border-line-strong",
        !fingerprint && "ps-2",
        className,
      )}
    >
      {fingerprint && <Fingerprint hash={hash} size={20} />}
      <span className="truncate">{truncateMiddle(hash, head, tail)}</span>
      <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="flex-none text-fg-tertiary group-hover:text-fg-secondary group-data-[copied]:text-success">
        <g className="cx-morph-out">
          <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" />
          <path d="M2.5 9V3.5a1 1 0 0 1 1-1H9" />
        </g>
        <path className="cx-morph-in" pathLength={1} d="M2.5 7.5l3 3 6-7" />
      </svg>
      <span className="sr-only" aria-live="polite">
        {copied ? s.hashCopied : ""}
      </span>
    </button>
  );
}
