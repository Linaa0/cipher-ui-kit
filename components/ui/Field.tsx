"use client";

import { createContext, useContext, useId, type ReactNode } from "react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { enter, exit } from "@/components/motion/presets";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { useStrings } from "./strings";
import { cn } from "./cn";

interface FieldCtx {
  id: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
}
const Ctx = createContext<FieldCtx | null>(null);

/** Controls read their id, aria-describedby and invalid state from the nearest Field. */
export function useField() {
  return useContext(Ctx);
}

export interface FieldProps {
  label: ReactNode;
  /** Help text under the control. Stays visible while an error shows. */
  hint?: ReactNode;
  /** Error text. When present the control is marked invalid and the message grows in. */
  error?: ReactNode;
  required?: boolean;
  /** Shows "optional" after the label. Use when most fields in the form are required. */
  optional?: boolean;
  disabled?: boolean;
  /** Visually hide the label (it stays for screen readers). Only when the purpose is obvious. */
  hideLabel?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Label, control, hint and error, wired together. The error message animates its height so the
 * form below slides instead of jumping, and it is announced politely.
 */
export function Field({ label, hint, error, required = false, optional = false, disabled = false, hideLabel, id, className, children }: FieldProps) {
  const auto = useId();
  const cid = id ?? `f${auto.replace(/:/g, "")}`;
  const s = useStrings();
  const { t } = useCipherMotion();
  const hintId = hint ? `${cid}-hint` : undefined;
  const errId = error ? `${cid}-err` : undefined;
  const describedBy = [errId, hintId].filter(Boolean).join(" ") || undefined;
  return (
    <Ctx.Provider value={{ id: cid, describedBy, invalid: Boolean(error), required, disabled }}>
      <div className={cn("grid gap-1.5", className)} data-disabled={disabled || undefined}>
        <label htmlFor={cid} className={cn("text-label text-fg", hideLabel && "sr-only", disabled && "text-fg-disabled")}>
          {label}
          {required && <span className="sr-only"> ({s.required})</span>}
          {optional && <span className="ms-1 font-normal text-fg-tertiary">({s.optional})</span>}
        </label>
        {children}
        {hint && (
          <p id={hintId} className="text-caption text-fg-secondary">
            {hint}
          </p>
        )}
        <div aria-live="polite">
          <AnimatePresence initial={false}>
            {error && (
              <m.p
                key="err"
                id={errId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1, transition: t(enter("fast")) }}
                exit={{ height: 0, opacity: 0, transition: t(exit("fast")) }}
                className="overflow-hidden text-caption text-danger"
              >
                <span className="flex items-start gap-1.5 pt-0.5">
                  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="mt-px flex-none" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 1.5L12.5 7L7 12.5L1.5 7Z" />
                    <path d="M7 4.5v3M7 9.5v.01" strokeLinecap="round" />
                  </svg>
                  {error}
                </span>
              </m.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Ctx.Provider>
  );
}
