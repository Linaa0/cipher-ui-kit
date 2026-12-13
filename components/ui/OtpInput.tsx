"use client";

import { useEffect, useRef, useState, type ClipboardEvent } from "react";
import { useField } from "./Field";
import { useStrings } from "./strings";
import { cn } from "./cn";

export interface OtpInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  /** Called once all cells are filled. Return or set `state` to show success or error. */
  onComplete?: (v: string) => void;
  /** "success" flashes the accent ring once. "error" marks every cell invalid. */
  state?: "idle" | "success" | "error";
  /** Digits only by default. "alphanumeric" for permit codes. */
  mode?: "numeric" | "alphanumeric";
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
}

/**
 * One-time code or PIN. One real input carries the value (so SMS autofill, paste and password
 * managers work); the cells are drawn over it. Paste a whole code anywhere and it fills.
 */
export function OtpInput({ length = 6, value, defaultValue = "", onChange, onComplete, state = "idle", mode = "numeric", disabled, autoFocus, className }: OtpInputProps) {
  const f = useField();
  const s = useStrings();
  const ref = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const v = value ?? inner;
  const pattern = mode === "numeric" ? /[^0-9]/g : /[^0-9a-zA-Z]/g;

  const set = (next: string) => {
    const clean = next.replace(pattern, "").slice(0, length).toUpperCase();
    if (value === undefined) setInner(clean);
    onChange?.(clean);
    if (clean.length === length && clean !== v) onComplete?.(clean);
  };

  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);

  const onPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    set(e.clipboardData.getData("text"));
  };

  const active = Math.min(v.length, length - 1);
  return (
    <div className={cn("cx-otp relative inline-flex gap-2", className)} data-state={state}>
      <input
        ref={ref}
        id={f?.id}
        value={v}
        onChange={(e) => set(e.target.value)}
        onPaste={onPaste}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={disabled ?? f?.disabled}
        inputMode={mode === "numeric" ? "numeric" : "text"}
        autoComplete="one-time-code"
        maxLength={length}
        aria-invalid={state === "error" || f?.invalid || undefined}
        aria-describedby={f?.describedBy}
        className="absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
      />
      {Array.from({ length }, (_, i) => {
        const ch = v[i];
        const isActive = focused && i === active && v.length < length;
        return (
          <span
            key={i}
            aria-hidden
            className={cn(
              "cx-otp-cell cx-input relative flex h-12 w-10 items-center justify-center font-mono text-h4",
              isActive && "border-fg-secondary shadow-[0_0_0_var(--cx-focus-width)_var(--cx-focus-ring)]",
              state === "error" && "border-danger-line",
              state === "success" && "border-accent-line",
            )}
          >
            {ch ?? (isActive ? <span className="cx-otp-caret h-5 w-px bg-fg" /> : null)}
          </span>
        );
      })}
      <span className="sr-only" aria-live="polite">
        {v.length === length ? s.otpComplete : ""}
      </span>
    </div>
  );
}
