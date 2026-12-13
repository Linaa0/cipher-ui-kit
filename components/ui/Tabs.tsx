"use client";

import * as RT from "@radix-ui/react-tabs";
import * as TG from "@radix-ui/react-toggle-group";
import * as m from "motion/react-m";
import { createContext, useContext, useId, useState, type ReactNode } from "react";
import { spring } from "@/components/motion/presets";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { cn } from "./cn";

/* ------------------------------------------------------------------ Segmented control */

export interface SegmentOption {
  value: string;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}
export interface SegmentedControlProps {
  options: SegmentOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  /** Accessible name for the group. */
  label: string;
  size?: "sm" | "md";
  /** Stretch segments to fill the width (mobile). */
  fill?: boolean;
  className?: string;
}

/** Switches a view or a mode in place. The indicator slides to the chosen segment. */
export function SegmentedControl({ options, value, defaultValue, onValueChange, label, size = "md", fill, className }: SegmentedControlProps) {
  const id = useId();
  const { t } = useCipherMotion();
  const [inner, setInner] = useState(defaultValue ?? options[0]?.value);
  const current = value ?? inner;
  return (
    <TG.Root
      type="single"
      value={current}
      onValueChange={(v) => {
        if (!v) return; // a segmented control always has one value
        if (value === undefined) setInner(v);
        onValueChange?.(v);
      }}
      aria-label={label}
      className={cn("inline-flex rounded-md border border-line bg-inset p-0.5", fill && "flex w-full", className)}
    >
      {options.map((o) => (
        <TG.Item
          key={o.value}
          value={o.value}
          disabled={o.disabled}
          className={cn(
            "cx-hit relative inline-flex items-center justify-center gap-2 rounded-sm px-3 text-fg-secondary transition-colors duration-fast ease-standard hover:text-fg data-[state=on]:text-fg disabled:text-fg-disabled",
            size === "sm" ? "min-h-7 text-caption" : "min-h-9 text-body-s",
            fill && "flex-1",
          )}
        >
          {current === o.value && (
            <m.span
              layoutId={`${id}-seg`}
              transition={t(spring.snappy)}
              aria-hidden
              className="absolute inset-0 rounded-sm bg-raised shadow-[0_0_0_1px_var(--cx-color-line),inset_0_1px_0_0_var(--cx-color-highlight)]"
            />
          )}
          <span className="relative inline-flex items-center gap-2">
            {o.icon}
            {o.label}
          </span>
        </TG.Item>
      ))}
    </TG.Root>
  );
}

/* ------------------------------------------------------------------ Tabs (compound) */

const TabsCtx = createContext<{ value?: string; id: string }>({ id: "" });

export interface TabsProps extends Omit<RT.TabsProps, "orientation"> {
  children: ReactNode;
}
/** Tabs switch between views of the same object. Compound: Tabs, Tabs.List, Tabs.Trigger, Tabs.Panel. */
function TabsRoot({ value, defaultValue, onValueChange, children, className, ...rest }: TabsProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <TabsCtx.Provider value={{ value: current, id }}>
      <RT.Root
        value={current}
        onValueChange={(v) => {
          if (value === undefined) setInner(v);
          onValueChange?.(v);
        }}
        className={className}
        {...rest}
      >
        {children}
      </RT.Root>
    </TabsCtx.Provider>
  );
}

function TabsList({ className, children, ...rest }: RT.TabsListProps) {
  return (
    <RT.List className={cn("relative flex gap-1 overflow-x-auto border-b border-line", className)} {...rest}>
      {children}
    </RT.List>
  );
}

function TabsTrigger({ value, className, children, ...rest }: RT.TabsTriggerProps) {
  const ctx = useContext(TabsCtx);
  const { t } = useCipherMotion();
  return (
    <RT.Trigger
      value={value}
      className={cn(
        "relative inline-flex min-h-control flex-none items-center gap-2 px-3 text-body-s text-fg-secondary transition-colors duration-fast ease-standard hover:text-fg data-[state=active]:text-fg disabled:text-fg-disabled",
        className,
      )}
      {...rest}
    >
      {children}
      {ctx.value === value && (
        <m.span layoutId={`${ctx.id}-ink`} transition={t(spring.snappy)} aria-hidden className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-fg" />
      )}
    </RT.Trigger>
  );
}

function TabsPanel({ className, ...rest }: RT.TabsContentProps) {
  return <RT.Content className={cn("pt-4 outline-none", className)} {...rest} />;
}

export const Tabs = Object.assign(TabsRoot, { List: TabsList, Trigger: TabsTrigger, Panel: TabsPanel });
