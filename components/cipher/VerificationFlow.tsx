"use client";

import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useId, type CSSProperties, type ReactNode } from "react";
import { Seal } from "@/components/seal/Seal";
import type { SealState } from "@/components/seal/geometry";
import { enter, exit, spring } from "@/components/motion/presets";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";

export interface FlowStep {
  id: string;
  label: string;
  /** One line under the label while the step is current. */
  hint?: string;
}

export interface VerificationFlowProps {
  /** Usually submit, review, attest, sealed. The last step is the sealed moment. */
  steps: FlowStep[];
  /** Index of the current step. Reaching the last index plays the seal lock-in once. */
  current: number;
  /** Body for the current step (forms, review lists). Not shown on the final step. */
  children?: ReactNode;
  /** What appears on the final step: a short confirmation and the record card. */
  sealed?: ReactNode;
  /** The seal shown on the final step. Only "verified" plays the lock-in; an application that is submitted ends "pending". */
  outcome?: SealState;
  className?: string;
}

/**
 * Multi-step verification. The bar fills with transform, step markers are Imigongo diamonds, and the
 * last step is the one signature moment: the seal locks in, then the record card slides into place.
 */
export function VerificationFlow({ steps, current, children, sealed, outcome = "verified", className }: VerificationFlowProps) {
  const s = useStrings();
  const id = useId();
  const { t, offset } = useCipherMotion();
  const last = steps.length - 1;
  const done = current >= last;
  const pct = steps.length > 1 ? Math.min(current, last) / last : 0;

  return (
    <div className={cn("grid gap-6", className)}>
      <nav aria-label={s.step(Math.min(current, last) + 1, steps.length)}>
        <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` } as CSSProperties}>
          <span aria-hidden className="absolute inset-x-[calc(50%/var(--n))] top-3 h-px bg-line" style={{ "--n": steps.length } as CSSProperties} />
          <span
            aria-hidden
            className="cx-step-bar absolute inset-x-[calc(50%/var(--n))] top-3 h-px bg-fg"
            style={{ "--n": steps.length, transform: `scaleX(${pct})` } as CSSProperties}
          />
          {steps.map((st, i) => {
            const state = i < current || done ? "done" : i === current ? "current" : "todo";
            return (
              <li key={st.id} className="relative flex flex-col items-center gap-2 text-center" aria-current={state === "current" ? "step" : undefined}>
                <span className="relative z-10 flex h-6 w-6 items-center justify-center bg-base">
                  {i === last && done ? (
                    <Seal state={outcome} size={20} decorative />
                  ) : (
                    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16">
                      <path
                        d="M8 1.5L14.5 8L8 14.5L1.5 8Z"
                        className={cn(
                          "transition-colors duration-base ease-standard",
                          state === "done" && "fill-fg stroke-fg",
                          state === "current" && "fill-base stroke-fg",
                          state === "todo" && "fill-base stroke-line-strong",
                        )}
                        strokeWidth="1.5"
                      />
                      {state === "current" && <path d="M8 5.5L10.5 8L8 10.5L5.5 8Z" className="fill-fg" />}
                    </svg>
                  )}
                </span>
                <span className={cn("text-caption", state === "todo" ? "text-fg-tertiary" : "text-fg", state === "current" && "font-medium")}>
                  {st.label}
                  {state === "done" && <span className="sr-only"> ({s.completed})</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      <div aria-live="polite" id={`${id}-body`}>
        <AnimatePresence mode="wait" initial={false}>
          {!done ? (
            <m.div
              key={steps[current]?.id}
              initial={{ opacity: 0, y: offset(8) }}
              animate={{ opacity: 1, y: 0, transition: t(enter("base")) }}
              exit={{ opacity: 0, y: offset(-4), transition: t(exit("fast")) }}
            >
              {steps[current]?.hint && <p className="mb-4 text-body-s text-fg-secondary">{steps[current].hint}</p>}
              {children}
            </m.div>
          ) : (
            <m.div key="sealed" className="grid justify-items-center gap-5 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: t(enter("fast")) }}>
              <Seal state={outcome} size={96} animate={outcome === "verified"} />
              <m.div
                className="w-full"
                initial={{ opacity: 0, y: offset(24) }}
                animate={{ opacity: 1, y: 0, transition: t({ ...spring.smooth, delay: 0.5 }) }}
              >
                {sealed}
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
