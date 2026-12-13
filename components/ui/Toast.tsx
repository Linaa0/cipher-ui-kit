"use client";

import { Toaster as Sonner, toast as sonner, type ExternalToast } from "sonner";
import type { ReactNode } from "react";
import { Seal } from "@/components/seal/Seal";
import type { SealState } from "@/components/seal/geometry";
import { COMPONENT_NUMBERS, MOTION_TOKENS } from "@/tokens/dist/motion";
import { useStrings } from "./strings";

/** Put once at the root. Toasts stack at the bottom, expand on hover, swipe away on touch. */
export function Toaster() {
  const s = useStrings();
  return (
    <Sonner
      position="bottom-right"
      duration={MOTION_TOKENS.delayMs.toast}
      gap={COMPONENT_NUMBERS.stackGap}
      visibleToasts={3}
      containerAriaLabel={s.notifications}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "cx-surface-overlay group flex w-[min(var(--width),calc(100vw-var(--cx-space-8)))] items-start gap-3 rounded-lg px-4 py-3 text-body-s text-fg",
          title: "text-label text-fg",
          description: "mt-0.5 text-caption text-fg-secondary",
          actionButton:
            "ms-auto inline-flex min-h-8 items-center rounded-md border border-line bg-raised px-3 text-caption font-medium text-fg hover:bg-hover",
          cancelButton: "inline-flex min-h-8 items-center rounded-md px-3 text-caption text-fg-secondary hover:bg-hover",
          closeButton: "border-line bg-overlay text-fg-tertiary hover:text-fg",
          icon: "mt-0.5 flex-none",
        },
      }}
    />
  );
}

type Opts = Omit<ExternalToast, "icon">;
const glyph = (state: SealState) => <Seal state={state} size={20} decorative />;

/**
 * Cipher toasts. `toast.seal` is for verification events and carries the seal for that state.
 * Everything else uses the plain variants. Color is never the only signal: the title says it.
 */
export const toast = Object.assign((title: ReactNode, o?: Opts) => sonner(title, o), {
  success: (title: ReactNode, o?: Opts) => sonner.success(title, o),
  error: (title: ReactNode, o?: Opts) => sonner.error(title, o),
  warning: (title: ReactNode, o?: Opts) => sonner.warning(title, o),
  info: (title: ReactNode, o?: Opts) => sonner.info(title, o),
  seal: (state: SealState, title: ReactNode, o?: Opts) => sonner(title, { ...o, icon: glyph(state) }),
  dismiss: sonner.dismiss,
  promise: sonner.promise,
});
