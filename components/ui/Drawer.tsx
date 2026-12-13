"use client";

import { Drawer as V } from "vaul";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

export interface DrawerContentProps extends Omit<ComponentProps<typeof V.Content>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
}

function DrawerContent({ title, description, footer, className, children, ...rest }: DrawerContentProps) {
  return (
    <V.Portal>
      <V.Overlay className="cx-drawer-scrim fixed inset-0 z-50 bg-scrim" />
      <V.Content
        {...(description ? {} : { "aria-describedby": undefined })}
        className={cn("cx-drawer cx-surface-modal fixed inset-x-0 bottom-0 z-50 flex max-h-[92dvh] flex-col rounded-t-xl outline-none", className)}
        {...rest}
      >
        <V.Handle aria-hidden className="mx-auto mt-3 h-1 w-10 flex-none rounded-full bg-line-strong" />
        <header className="grid gap-1 px-5 pb-2 pt-4">
          <V.Title className="text-h4">{title}</V.Title>
          {description && <V.Description className="text-body-s text-fg-secondary">{description}</V.Description>}
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3 text-body-s">{children}</div>
        {footer && <footer className="grid gap-2 border-t border-line px-5 pb-[max(var(--cx-space-4),env(safe-area-inset-bottom))] pt-4">{footer}</footer>}
      </V.Content>
    </V.Portal>
  );
}

/**
 * Mobile bottom sheet. Drag down to dismiss: a quick flick closes it even after a short drag,
 * a slow drag that stops short springs back. Compound: Drawer, Drawer.Trigger, Drawer.Content, Drawer.Close.
 */
export const Drawer = Object.assign((p: ComponentProps<typeof V.Root>) => <V.Root {...p} />, {
  Trigger: V.Trigger,
  Content: DrawerContent,
  Close: V.Close,
});
