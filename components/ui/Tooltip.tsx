"use client";

import * as T from "@radix-ui/react-tooltip";
import type { ReactNode } from "react";
import { COMPONENT_NUMBERS, MOTION_TOKENS } from "@/tokens/dist/motion";
import { cn } from "./cn";

export interface TooltipProps {
  /** The tooltip text. Keep it to a few words; never put the only copy of important text here. */
  content: ReactNode;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  /** Keyboard shortcut shown after the text, e.g. ["Ctrl", "K"]. */
  shortcut?: string[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * Optional. Wrap a toolbar or a dense area so that, once one tooltip has shown, its neighbours open
 * at once. Each Tooltip also carries its own provider, so the app root does not pay for tooltips
 * until a page uses one.
 */
export function TooltipProvider({ children }: { children: ReactNode }) {
  return (
    <T.Provider delayDuration={MOTION_TOKENS.delayMs.tooltip} skipDelayDuration={MOTION_TOKENS.delayMs["tooltip-skip"]}>
      {children}
    </T.Provider>
  );
}

/** Short label on hover and focus. Grows from its trigger, 8px away. */
export function Tooltip({ content, children, side = "top", align = "center", shortcut, open, defaultOpen, onOpenChange, className }: TooltipProps) {
  return (
    <TooltipProvider>
      <T.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <T.Trigger asChild>{children}</T.Trigger>
        <T.Portal>
          <T.Content
            side={side}
            align={align}
            sideOffset={COMPONENT_NUMBERS.popoverOffset}
            collisionPadding={COMPONENT_NUMBERS.popoverOffset}
            className={cn(
              "cx-pop cx-tooltip z-50 flex max-w-64 items-center gap-2 rounded-md bg-fg px-2.5 py-1.5 text-caption text-fg-inverse shadow-overlay",
              className,
            )}
          >
            {content}
            {shortcut && (
              <span className="flex gap-0.5">
                {shortcut.map((k) => (
                  <kbd key={k} className="rounded-sm border border-fg-inverse/25 px-1 font-mono text-mono-s">
                    {k}
                  </kbd>
                ))}
              </span>
            )}
          </T.Content>
        </T.Portal>
      </T.Root>
    </TooltipProvider>
  );
}
