"use client";

import type { InputHTMLAttributes, ReactNode, Ref, TextareaHTMLAttributes } from "react";
import { useField } from "./Field";
import { cn } from "./cn";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Icon or text before the value, e.g. a search icon or "RWF". */
  leading?: ReactNode;
  /** Icon, unit or action after the value. */
  trailing?: ReactNode;
  /** Mono for IDs, hashes and codes. Tabular numbers are always on. */
  mono?: boolean;
  invalid?: boolean;
  ref?: Ref<HTMLInputElement>;
}

/** Text input. Inside a Field it picks up its id, description and invalid state. */
export function Input({ leading, trailing, mono, invalid, className, id, disabled, required, ref, ...rest }: InputProps) {
  const f = useField();
  const isInvalid = invalid ?? f?.invalid ?? false;
  return (
    <div
      className={cn("cx-input flex min-h-control items-center gap-2 px-3", className)}
      data-invalid={isInvalid || undefined}
      data-disabled={(disabled ?? f?.disabled) || undefined}
    >
      {leading && <span className="flex flex-none items-center text-fg-tertiary">{leading}</span>}
      <input
        ref={ref}
        id={id ?? f?.id}
        disabled={disabled ?? f?.disabled}
        required={required ?? f?.required}
        aria-invalid={isInvalid || undefined}
        aria-describedby={f?.describedBy}
        className={cn("tabular min-w-0 flex-1 bg-transparent py-2 text-body-m text-fg outline-none placeholder:text-fg-tertiary disabled:cursor-not-allowed", mono && "font-mono text-mono-m")}
        {...rest}
      />
      {trailing && <span className="flex flex-none items-center text-fg-tertiary">{trailing}</span>}
    </div>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
  ref?: Ref<HTMLTextAreaElement>;
}

/** Multi-line text. Grows with its content up to the max height you set. */
export function Textarea({ invalid, className, id, disabled, required, rows = 3, ref, ...rest }: TextareaProps) {
  const f = useField();
  const isInvalid = invalid ?? f?.invalid ?? false;
  return (
    <textarea
      ref={ref}
      id={id ?? f?.id}
      rows={rows}
      disabled={disabled ?? f?.disabled}
      required={required ?? f?.required}
      aria-invalid={isInvalid || undefined}
      aria-describedby={f?.describedBy}
      className={cn("cx-input field-sizing-content min-h-20 w-full resize-y px-3 py-2 text-body-m", className)}
      {...rest}
    />
  );
}
