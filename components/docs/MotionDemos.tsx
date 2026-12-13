"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Seal } from "@/components/seal/Seal";
import { Icon } from "@/components/icon/Icon";

const btn =
  "inline-flex min-h-10 items-center gap-2 rounded-md border border-line bg-raised px-3 text-label transition-colors duration-fast ease-standard hover:bg-hover active:bg-pressed";

export function LockInDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
      <div className="flex gap-6">
        <Seal key={`a${run}`} state="verified" size={96} animate label="Verified" />
        <Seal key={`b${run}`} state="verified" size={48} animate decorative />
        <Seal key={`c${run}`} state="verified" size={24} animate decorative />
      </div>
      <button type="button" className={btn} onClick={() => setRun((n) => n + 1)}>
        <Icon icon={RotateCcw} size="sm" /> Replay lock-in
      </button>
    </div>
  );
}

const DURATIONS = [
  ["instant", 80, "Hover color, press feedback"],
  ["fast", 140, "Toggles, tabs, small fades"],
  ["base", 220, "Menus, popovers, toasts"],
  ["slow", 360, "Dialogs, sheets, the seal rings"],
] as const;

export function DurationDemo() {
  const [on, setOn] = useState(false);
  return (
    <div>
      <ul className="border-t border-line">
        {DURATIONS.map(([name, ms, use]) => (
          <li key={name} className="grid grid-cols-[88px_1fr] items-center gap-4 border-b border-line-subtle py-3 md:grid-cols-[88px_200px_1fr]">
            <span className="font-mono text-mono-s">
              {name} <span className="text-fg-tertiary">{ms}</span>
            </span>
            <span className="hidden text-caption text-fg-secondary md:block">{use}</span>
            <span className="relative h-6 rounded-sm bg-inset">
              <span
                className="absolute top-1 h-4 w-4 rounded-sm bg-fg-secondary ease-standard"
                style={{
                  left: on ? "calc(100% - 20px)" : "4px",
                  transitionProperty: "left",
                  transitionDuration: `var(--cx-duration-${name})`,
                }}
              />
            </span>
          </li>
        ))}
      </ul>
      <button type="button" className={`${btn} mt-4`} onClick={() => setOn((v) => !v)} aria-pressed={on}>
        Run durations
      </button>
    </div>
  );
}
