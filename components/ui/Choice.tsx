"use client";

// Checkbox, Radio group and Switch. Radix handles behaviour; Cipher handles the look and motion.
import * as CB from "@radix-ui/react-checkbox";
import * as RG from "@radix-ui/react-radio-group";
import * as SW from "@radix-ui/react-switch";
import * as m from "motion/react-m";
import { useId, type ReactNode } from "react";
import { spring } from "@/components/motion/presets";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { cn } from "./cn";

const row = "flex items-start gap-3 py-1.5";
const labelCls = "text-body-s text-fg select-none";
const off = (d?: boolean) => (d ? "text-fg-disabled" : undefined);
const hintCls = "text-caption text-fg-secondary";

/* ------------------------------------------------------------------ Checkbox */

export interface CheckboxProps extends Omit<CB.CheckboxProps, "children"> {
  label: ReactNode;
  hint?: ReactNode;
}
export function Checkbox({ label, hint, className, id, disabled, ...rest }: CheckboxProps) {
  const auto = useId();
  const cid = id ?? auto;
  return (
    <div className={cn(row, className)}>
      <CB.Root
        id={cid}
        disabled={disabled}
        aria-describedby={hint ? `${cid}-h` : undefined}
        className="cx-hit peer mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-sm border border-line-strong bg-inset text-fg-inverse transition-colors duration-fast ease-standard hover:border-fg-secondary data-[state=checked]:border-fg data-[state=checked]:bg-fg data-[state=indeterminate]:border-fg data-[state=indeterminate]:bg-fg disabled:border-line disabled:bg-inset"
        {...rest}
      >
        <CB.Indicator forceMount className="group">
          <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path
              className="group-data-[state=unchecked]:[stroke-dashoffset:1] group-data-[state=indeterminate]:hidden transition-[stroke-dashoffset] duration-fast ease-enter [stroke-dasharray:1] [stroke-dashoffset:0]"
              pathLength={1}
              d="M3 7.5l2.5 2.5L11 4.5"
            />
            <path className="hidden group-data-[state=indeterminate]:block" d="M3.5 7h7" />
          </svg>
        </CB.Indicator>
      </CB.Root>
      <span className="grid gap-0.5">
        <label htmlFor={cid} className={cn(labelCls, off(disabled))}>
          {label}
        </label>
        {hint && (
          <span id={`${cid}-h`} className={hintCls}>
            {hint}
          </span>
        )}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ Radio */

export interface RadioOption {
  value: string;
  label: ReactNode;
  hint?: ReactNode;
  disabled?: boolean;
}
export interface RadioGroupProps extends Omit<RG.RadioGroupProps, "children"> {
  options: RadioOption[];
  /** Group name read by screen readers. Usually the Field label or a legend. */
  label: string;
}
export function RadioGroup({ options, label, className, ...rest }: RadioGroupProps) {
  const auto = useId();
  return (
    <RG.Root aria-label={label} className={cn("grid gap-1", className)} {...rest}>
      {options.map((o) => {
        const id = `${auto}-${o.value}`;
        return (
          <div key={o.value} className={row}>
            <RG.Item
              id={id}
              value={o.value}
              disabled={o.disabled}
              aria-describedby={o.hint ? `${id}-h` : undefined}
              className="cx-hit peer mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full border border-line-strong bg-inset transition-colors duration-fast ease-standard hover:border-fg-secondary data-[state=checked]:border-fg disabled:border-line"
            >
              <RG.Indicator forceMount className="h-2.5 w-2.5 scale-0 rounded-full bg-fg transition-transform duration-fast ease-enter data-[state=checked]:scale-100" />
            </RG.Item>
            <span className="grid gap-0.5">
              <label htmlFor={id} className={cn(labelCls, off(o.disabled || rest.disabled))}>
                {o.label}
              </label>
              {o.hint && (
                <span id={`${id}-h`} className={hintCls}>
                  {o.hint}
                </span>
              )}
            </span>
          </div>
        );
      })}
    </RG.Root>
  );
}

/* ------------------------------------------------------------------ Switch */

export interface SwitchProps extends Omit<SW.SwitchProps, "children"> {
  label: ReactNode;
  hint?: ReactNode;
  /** Put the label before the switch (settings lists). */
  labelFirst?: boolean;
}
/** Takes effect immediately. For choices that need a Save button, use a Checkbox. */
export function Switch({ label, hint, labelFirst, className, id, checked, defaultChecked, onCheckedChange, disabled, ...rest }: SwitchProps) {
  const auto = useId();
  const cid = id ?? auto;
  const { t } = useCipherMotion();
  const text = (
    <span className="grid flex-1 gap-0.5">
      <label htmlFor={cid} className={cn(labelCls, off(disabled))}>
        {label}
      </label>
      {hint && (
        <span id={`${cid}-h`} className={hintCls}>
          {hint}
        </span>
      )}
    </span>
  );
  return (
    <div className={cn(row, "items-center", className)}>
      {labelFirst && text}
      <SW.Root
        id={cid}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        aria-describedby={hint ? `${cid}-h` : undefined}
        className="cx-hit group peer flex h-6 w-10 flex-none items-center rounded-full border border-line-strong bg-inset p-0.5 transition-colors duration-fast ease-standard data-[state=checked]:justify-end data-[state=checked]:border-fg data-[state=checked]:bg-fg disabled:opacity-50"
        {...rest}
      >
        <SW.Thumb asChild>
          <m.span layout transition={t(spring.snappy)} className="block h-4.5 w-4.5 rounded-full bg-fg-secondary group-data-[state=checked]:bg-base" />
        </SW.Thumb>
      </SW.Root>
      {!labelFirst && text}
    </div>
  );
}
