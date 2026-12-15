"use client";

import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Seal } from "@/components/seal/Seal";
import type { SealState } from "@/components/seal/geometry";
import { spring } from "@/components/motion/presets";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";

export interface QrResult {
  state: SealState;
  title: ReactNode;
  detail?: ReactNode;
  action?: ReactNode;
}

export interface VerifyByQrProps {
  /** The camera feed: a <video> you control, so the kit never asks for camera access itself. */
  feed?: ReactNode;
  /** Set when a code has been read and checked. The result sheet rises with the seal state. */
  result?: QrResult | null;
  /** Instruction under the viewfinder. Defaults to the translated text. */
  instruction?: ReactNode;
  className?: string;
}

/** One corner of the seal ring: an L drawn at 45° so the frame reads as the seal's outer ring. */
const Corner = ({ className }: { className: string }) => (
  <svg aria-hidden viewBox="0 0 40 40" className={cn("absolute h-10 w-10 text-fg", className)} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M4 22 L4 8 Q4 4 8 4 L22 4" />
  </svg>
);

/**
 * Verify a certificate with the phone camera. The viewfinder is framed by seal-ring corners with a
 * scanning line; the result rises from the bottom as a sheet carrying the seal for the state found.
 */
export function VerifyByQr({ feed, result, instruction, className }: VerifyByQrProps) {
  const s = useStrings();
  const { t, offset, reduced } = useCipherMotion();
  const box = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setTravel(el.clientHeight * 0.78));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={cn("relative flex h-full min-h-[34rem] flex-col overflow-hidden rounded-xl bg-base text-fg", className)} data-theme="dark">
      <div className="relative flex flex-1 items-center justify-center p-8">
        <div className="absolute inset-0 overflow-hidden opacity-70">{feed}</div>
        <div ref={box} className="relative aspect-square w-full max-w-64" style={{ "--cx-scan-travel": `${travel}px` } as CSSProperties}>
          <Corner className="start-0 top-0" />
          <Corner className="end-0 top-0 -scale-x-100" />
          <Corner className="bottom-0 start-0 -scale-y-100" />
          <Corner className="bottom-0 end-0 -scale-100" />
          {!result && <span aria-hidden className="cx-scanline" />}
        </div>
      </div>
      <p className="px-8 pb-10 text-center text-body-s text-fg-secondary" aria-live="polite">
        {result ? "" : (instruction ?? s.scanQr)}
      </p>
      <AnimatePresence>
        {result && (
          <m.div
            key="sheet"
            role="status"
            initial={{ y: offset(320), opacity: reduced ? 0 : 1 }}
            animate={{ y: 0, opacity: 1, transition: t(spring.smooth) }}
            exit={{ y: offset(320), opacity: 0 }}
            className="cx-surface-modal absolute inset-x-0 bottom-0 grid gap-4 rounded-t-xl p-6 pb-8"
          >
            <span aria-hidden className="mx-auto h-1 w-10 rounded-full bg-line-strong" />
            <div className="flex items-start gap-4">
              <Seal state={result.state} size={48} animate={result.state === "verified"} className="flex-none" />
              <div className="grid gap-1">
                <p className="text-h4">{result.title}</p>
                {result.detail && <div className="text-body-s text-fg-secondary">{result.detail}</div>}
              </div>
            </div>
            {result.action}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
