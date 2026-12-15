"use client";

import * as D from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import type { ReactNode } from "react";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";

export interface CommandItem {
  id: string;
  label: string;
  /** Secondary text, matched by search: an ID, a district, a shortcut description. */
  meta?: string;
  /** Extra words that should match, e.g. owner names for a record. */
  keywords?: string[];
  icon?: ReactNode;
  /** Shown at the end, e.g. "Ctrl D". Display only. */
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandGroup {
  heading: string;
  items: CommandItem[];
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: CommandGroup[];
  /** Shown first when the search is empty. */
  recent?: CommandItem[];
  placeholder?: string;
  /** Called as the person types, for server search. Filtering of the given items is built in. */
  onSearch?: (q: string) => void;
  footer?: ReactNode;
}

/** Opens the palette on Ctrl+K and ⌘K. Call once in the app shell. */
export { useCommandShortcut } from "./useCommandShortcut";

const fold = (x: string) => x.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const filter = (_v: string, search: string, keywords?: string[]) => {
  const q = fold(search.trim());
  if (!q) return 1;
  const hay = (keywords ?? []).map(fold);
  if (hay.some((k) => k.startsWith(q))) return 1;
  if (hay.some((k) => k.split(/[\s/._-]+/).some((w) => w.startsWith(q)))) return 0.8;
  return hay.some((k) => k.includes(q)) ? 0.4 : 0;
};

/**
 * Search records, IDs and actions from anywhere. Keyboard-first, grouped results, recent items,
 * glass surface, opens with a quick scale and fade from the centre.
 */
export function CommandPalette({ open, onOpenChange, groups, recent, placeholder, onSearch, footer }: CommandPaletteProps) {
  const s = useStrings();
  const run = (item: CommandItem) => {
    onOpenChange(false);
    item.onSelect();
  };
  const row = (item: CommandItem, group: string) => (
    <Command.Item
      key={`${group}-${item.id}`}
      value={`${group}-${item.id}`}
      keywords={[item.label, item.meta ?? "", ...(item.keywords ?? [])]}
      onSelect={() => run(item)}
      className="flex min-h-control cursor-default select-none items-center gap-3 rounded-md px-3 text-body-s text-fg data-[selected=true]:bg-active"
    >
      {item.icon && <span className="flex flex-none text-fg-tertiary">{item.icon}</span>}
      <span className="min-w-0 flex-1 truncate">{item.label}</span>
      {item.meta && <span className="truncate font-mono text-mono-s text-fg-tertiary">{item.meta}</span>}
      {item.shortcut && <kbd className="rounded-sm border border-line px-1 font-mono text-mono-s text-fg-tertiary">{item.shortcut}</kbd>}
    </Command.Item>
  );
  const groupCls = "[&_[cmdk-group-heading]]:eyebrow [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-overline [&_[cmdk-group-heading]]:text-fg-tertiary";
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="cx-scrim fixed inset-0 z-50 bg-scrim" />
        <D.Content
          aria-describedby={undefined}
          className="cx-command cx-glass fixed start-1/2 top-[12vh] z-50 w-[min(40rem,calc(100vw-var(--cx-space-8)))] -translate-x-1/2 overflow-hidden rounded-xl border border-line shadow-modal outline-none rtl:translate-x-1/2"
        >
          <D.Title className="sr-only">{s.commandPalette}</D.Title>
          <Command loop filter={filter} label={s.commandPalette}>
            <div className="flex items-center gap-3 border-b border-line px-4">
              <svg aria-hidden width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-none text-fg-tertiary">
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.5 10.5L14 14" />
              </svg>
              <Command.Input
                placeholder={placeholder ?? s.commandPlaceholder}
                onValueChange={onSearch}
                className="h-14 flex-1 bg-transparent text-body-m text-fg outline-none placeholder:text-fg-tertiary"
              />
              <kbd className="rounded-sm border border-line px-1.5 font-mono text-mono-s text-fg-tertiary">Esc</kbd>
            </div>
            <Command.List className={cn("max-h-[min(60vh,26rem)] overflow-y-auto p-2", groupCls)}>
              <Command.Empty className="px-3 py-10 text-center text-body-s text-fg-secondary">{s.noResults}</Command.Empty>
              {recent && recent.length > 0 && <Command.Group heading={s.recent}>{recent.map((i) => row(i, "recent"))}</Command.Group>}
              {groups.map((g) => (
                <Command.Group key={g.heading} heading={g.heading}>
                  {g.items.map((i) => row(i, g.heading))}
                </Command.Group>
              ))}
            </Command.List>
            {footer && <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-caption text-fg-tertiary">{footer}</div>}
          </Command>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
