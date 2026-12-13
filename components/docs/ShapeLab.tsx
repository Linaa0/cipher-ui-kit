"use client";

// Live demos for the Radius, elevation and materials page. Docs-only.

import { useState } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { Search, Home, FileText, ScanLine, User } from "lucide-react";
import { Icon } from "@/components/icon/Icon";
import { Seal } from "@/components/seal/Seal";

const seg =
  "inline-flex min-h-9 items-center justify-center rounded-sm px-3 text-caption text-fg-secondary transition-colors duration-fast ease-standard hover:text-fg data-[state=on]:bg-active data-[state=on]:text-fg";

const LEVELS = [
  ["raised", "Raised", "Cards, panels, sidebar", "cx-surface-raised", "bg-raised border border-line"],
  ["overlay", "Overlay", "Menus, popovers, sticky bars", "cx-surface-overlay", "bg-overlay border border-line shadow-overlay"],
  ["modal", "Modal", "Dialogs and sheets", "cx-surface-modal", "bg-modal border border-line shadow-modal"],
] as const;

/** v0.2 against v0.3, one click apart, so a reviewer can tell what the refresh changed. */
export function SurfaceCompare() {
  const [v, setV] = useState("0.3");
  return (
    <div>
      <ToggleGroup.Root
        type="single"
        value={v}
        onValueChange={(x) => x && setV(x)}
        aria-label="Surface model version"
        className="inline-flex rounded-md border border-line bg-inset p-0.5"
      >
        <ToggleGroup.Item value="0.2" className={seg}>v0.2 flat</ToggleGroup.Item>
        <ToggleGroup.Item value="0.3" className={seg}>v0.3 surface model</ToggleGroup.Item>
      </ToggleGroup.Root>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {(["dark", "light"] as const).map((theme) => (
          <div key={theme} data-theme={theme} className="rounded-lg border border-line p-6">
            <p className="eyebrow mb-6 text-overline text-fg-tertiary">{theme}</p>
            <div className="grid gap-4">
              {LEVELS.map(([token, name, use, now, before]) => (
                <div key={token} className={`flex min-h-20 flex-col justify-between rounded-lg p-4 ${v === "0.3" ? now : before}`}>
                  <span className="text-label">{name}</span>
                  <span className="text-caption text-fg-secondary">{use}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Glass over a busy background, with the reduced-transparency fallback one switch away. */
export function GlassDemo() {
  const [solid, setSolid] = useState(false);
  return (
    <div>
      <ToggleGroup.Root
        type="single"
        value={solid ? "solid" : "glass"}
        onValueChange={(x) => x && setSolid(x === "solid")}
        aria-label="Material"
        className="inline-flex rounded-md border border-line bg-inset p-0.5"
      >
        <ToggleGroup.Item value="glass" className={seg}>Glass</ToggleGroup.Item>
        <ToggleGroup.Item value="solid" className={seg}>Reduced transparency</ToggleGroup.Item>
      </ToggleGroup.Root>
      <div className="relative mt-6 h-96 overflow-hidden rounded-lg border border-line bg-base" data-transparency={solid ? "reduce" : undefined}>
        <div className="absolute inset-0 overflow-hidden px-6 pt-20" aria-hidden="true">
          <div className="grid gap-3">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="cx-surface-raised flex items-center gap-3 rounded-lg p-3">
                <Seal state={i % 3 === 0 ? "verified" : i % 3 === 1 ? "pending" : "unverified"} size="md" decorative />
                <span className="text-body-s">Plot 1/02/05/03/{3400 + i * 7}</span>
                <span className="ml-auto font-mono text-mono-s text-fg-tertiary">0x7a3f…{(4000 + i * 311).toString(16)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cx-glass absolute inset-x-4 top-4 flex h-12 items-center gap-3 rounded-lg px-4">
          <Icon icon={Search} size="sm" className="text-fg-tertiary" />
          <span className="text-body-s text-fg-secondary">Search records, IDs and actions</span>
          <kbd className="ml-auto rounded-sm border border-line px-1.5 font-mono text-mono-s text-fg-tertiary">Ctrl K</kbd>
        </div>
        <nav aria-label="Demo tab bar" className="cx-glass absolute inset-x-4 bottom-4 grid h-16 grid-cols-4 rounded-xl">
          {[
            [Home, "Home"],
            [ScanLine, "Verify"],
            [FileText, "Records"],
            [User, "Account"],
          ].map(([I, label], i) => (
            <span key={label as string} className={`flex flex-col items-center justify-center gap-1 text-caption ${i === 1 ? "text-fg" : "text-fg-secondary"}`}>
              <Icon icon={I as typeof Home} size="md" />
              {label as string}
            </span>
          ))}
        </nav>
      </div>
    </div>
  );
}

/** The lattice skeleton as a record card would show it while loading. */
export function SkeletonDemo() {
  return (
    <div className="cx-surface-raised grid gap-4 rounded-lg p-5" role="status" aria-label="Loading record">
      <div className="flex items-center gap-4">
        <div className="cx-skeleton h-12 w-12 rounded-md" />
        <div className="grid flex-1 gap-2">
          <div className="cx-skeleton h-3 w-28" />
          <div className="cx-skeleton h-5 w-4/5" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="cx-skeleton h-10" />
        <div className="cx-skeleton h-10" />
      </div>
    </div>
  );
}
