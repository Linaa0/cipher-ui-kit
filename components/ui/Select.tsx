"use client";

import * as S from "@radix-ui/react-select";
import * as Popover from "@radix-ui/react-popover";
import { Command } from "cmdk";
import { useState, type ReactNode, type Ref } from "react";
import { COMPONENT_NUMBERS } from "@/tokens/dist/motion";
import { useField } from "./Field";
import { useStrings } from "./strings";
import { cn } from "./cn";

const Chevron = () => (
  <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-none text-fg-tertiary">
    <path d="M4 6l4 4 4-4" />
  </svg>
);
const Tick = () => (
  <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

export interface SelectOption {
  value: string;
  label: ReactNode;
  /** Plain text used for typeahead when the label is not a string. */
  textValue?: string;
  disabled?: boolean;
}

/* ------------------------------------------------------------------ Select */

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

/** Pick one from a short list (up to about 12). Typeahead and arrow keys work. Longer lists: Combobox. */
export function Select({ options, value, defaultValue, onValueChange, placeholder, disabled, invalid, name, className, ref }: SelectProps) {
  const f = useField();
  const s = useStrings();
  return (
    <S.Root value={value} defaultValue={defaultValue} onValueChange={onValueChange} disabled={disabled ?? f?.disabled} name={name} required={f?.required}>
      <S.Trigger
        ref={ref}
        id={f?.id}
        aria-invalid={(invalid ?? f?.invalid) || undefined}
        aria-describedby={f?.describedBy}
        className={cn("cx-input flex min-h-control w-full items-center justify-between gap-2 px-3 text-start text-body-m data-[placeholder]:text-fg-tertiary", className)}
      >
        <S.Value placeholder={placeholder ?? s.select} />
        <S.Icon asChild>
          <Chevron />
        </S.Icon>
      </S.Trigger>
      <S.Portal>
        <S.Content
          position="popper"
          sideOffset={COMPONENT_NUMBERS.popoverOffset}
          collisionPadding={COMPONENT_NUMBERS.popoverOffset}
          className="cx-pop cx-select cx-surface-overlay z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-lg"
        >
          <S.Viewport className="p-1">
            {options.map((o) => (
              <S.Item
                key={o.value}
                value={o.value}
                textValue={o.textValue}
                disabled={o.disabled}
                className="relative flex min-h-control cursor-default select-none items-center gap-2 rounded-md ps-3 pe-8 text-body-s text-fg outline-none data-[disabled]:text-fg-disabled data-[highlighted]:bg-active"
              >
                <S.ItemText>{o.label}</S.ItemText>
                <S.ItemIndicator className="absolute end-2 inline-flex">
                  <Tick />
                </S.ItemIndicator>
              </S.Item>
            ))}
          </S.Viewport>
        </S.Content>
      </S.Portal>
    </S.Root>
  );
}

/* ------------------------------------------------------------------ Combobox */

/** Substring match on the name and meta, so "muh" finds Muhanga and nothing else. Accents are ignored. */
const fold = (x: string) => x.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const containsFilter = (_value: string, search: string, keywords?: string[]) => {
  const q = fold(search.trim());
  if (!q) return 1;
  const hay = (keywords ?? []).map(fold);
  if (hay.some((k) => k.startsWith(q))) return 1;
  return hay.some((k) => k.includes(q)) ? 0.5 : 0;
};

export interface ComboboxOption extends SelectOption {
  textValue: string;
  /** Secondary text matched by search too, e.g. a district or an ID. */
  meta?: string;
}
export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (v: string | null) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: ReactNode;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
}

/** Searchable single choice for long lists: districts, issuers, record IDs. */
export function Combobox({ options, value, defaultValue = null, onValueChange, placeholder, searchPlaceholder, emptyText, disabled, invalid, className }: ComboboxProps) {
  const f = useField();
  const s = useStrings();
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState<string | null>(defaultValue);
  const current = value !== undefined ? value : inner;
  const selected = options.find((o) => o.value === current);
  const choose = (v: string | null) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
    setOpen(false);
  };
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        id={f?.id}
        disabled={disabled ?? f?.disabled}
        role="combobox"
        aria-expanded={open}
        aria-invalid={(invalid ?? f?.invalid) || undefined}
        aria-describedby={f?.describedBy}
        className={cn("cx-input flex min-h-control w-full items-center justify-between gap-2 px-3 text-start text-body-m", !selected && "text-fg-tertiary", className)}
      >
        <span className="truncate">{selected ? selected.label : (placeholder ?? s.select)}</span>
        <Chevron />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          sideOffset={COMPONENT_NUMBERS.popoverOffset}
          collisionPadding={COMPONENT_NUMBERS.popoverOffset}
          align="start"
          className="cx-pop cx-popover cx-surface-overlay z-50 w-(--radix-popover-trigger-width) min-w-64 overflow-hidden rounded-lg"
        >
          <Command loop label={placeholder ?? s.search} filter={containsFilter}>
            <div className="flex items-center gap-2 border-b border-line px-3">
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-none text-fg-tertiary">
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.5 10.5L14 14" />
              </svg>
              <Command.Input placeholder={searchPlaceholder ?? s.search} className="min-h-control flex-1 bg-transparent text-body-s text-fg outline-none placeholder:text-fg-tertiary" />
            </div>
            <Command.List className="max-h-72 overflow-y-auto p-1">
              <Command.Empty className="px-3 py-6 text-center text-body-s text-fg-secondary">{emptyText ?? s.noResults}</Command.Empty>
              {options.map((o) => (
                <Command.Item
                  key={o.value}
                  value={o.value}
                  keywords={[o.textValue, o.meta ?? ""]}
                  disabled={o.disabled}
                  onSelect={() => choose(o.value === current ? null : o.value)}
                  className="flex min-h-control cursor-default select-none items-center gap-2 rounded-md px-3 text-body-s text-fg data-[disabled=true]:text-fg-disabled data-[selected=true]:bg-active"
                >
                  <span className="flex-1 truncate">{o.label}</span>
                  {o.meta && <span className="font-mono text-mono-s text-fg-tertiary">{o.meta}</span>}
                  <span className={cn("inline-flex", o.value === current ? "visible" : "invisible")}>
                    <Tick />
                  </span>
                </Command.Item>
              ))}
            </Command.List>
          </Command>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
