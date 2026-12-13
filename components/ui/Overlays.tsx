"use client";

// Popover, Dropdown menu, Context menu, Dialog and Sheet. All grow from their trigger or edge,
// use the overlay elevation, and close faster than they open.
import * as P from "@radix-ui/react-popover";
import * as DM from "@radix-ui/react-dropdown-menu";
import * as CM from "@radix-ui/react-context-menu";
import * as D from "@radix-ui/react-dialog";
import type { CSSProperties, ReactNode } from "react";
import { COMPONENT_NUMBERS } from "@/tokens/dist/motion";
import { useStrings } from "./strings";
import { cn } from "./cn";

const OFFSET = COMPONENT_NUMBERS.popoverOffset;
const CloseGlyph = () => (
  <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 4l8 8M12 4l-8 8" />
  </svg>
);
const closeBtn =
  "cx-hit inline-flex h-8 w-8 items-center justify-center rounded-md text-fg-tertiary transition-colors duration-instant ease-standard hover:bg-hover hover:text-fg";

/* ------------------------------------------------------------------ Popover */

function PopoverContent({ className, children, side = "bottom", align = "center", ...rest }: P.PopoverContentProps) {
  return (
    <P.Portal>
      <P.Content
        side={side}
        align={align}
        sideOffset={OFFSET}
        collisionPadding={OFFSET}
        className={cn("cx-pop cx-popover cx-surface-overlay z-50 max-w-[calc(100vw-var(--cx-space-8))] rounded-(--cx-popover-radius) p-4 text-body-s outline-none", className)}
        {...rest}
      >
        {children}
      </P.Content>
    </P.Portal>
  );
}
/** Compound: Popover, Popover.Trigger, Popover.Content, Popover.Close. For rich content anchored to a control. */
export const Popover = Object.assign((p: P.PopoverProps) => <P.Root {...p} />, {
  Trigger: P.Trigger,
  Content: PopoverContent,
  Close: P.Close,
  Anchor: P.Anchor,
});

/* ------------------------------------------------------------------ Menus (shared item styles) */

const itemCls =
  "relative flex min-h-control cursor-default select-none items-center gap-2 rounded-md px-3 text-body-s text-fg outline-none data-[disabled]:text-fg-disabled data-[highlighted]:bg-active data-[variant=danger]:text-danger";
const menuSurface = "cx-pop cx-surface-overlay z-50 min-w-48 overflow-hidden rounded-lg p-1";

interface MenuItemExtras {
  icon?: ReactNode;
  /** Shortcut hint, e.g. "Ctrl C". Display only: wire the shortcut yourself. */
  shortcut?: string;
  variant?: "default" | "danger";
}
const ItemInner = ({ icon, shortcut, children }: MenuItemExtras & { children: ReactNode }) => (
  <>
    {icon && <span className="flex flex-none text-fg-tertiary">{icon}</span>}
    <span className="flex-1">{children}</span>
    {shortcut && <span className="ms-6 font-mono text-mono-s text-fg-tertiary">{shortcut}</span>}
  </>
);

function DMContent({ className, ...rest }: DM.DropdownMenuContentProps) {
  return (
    <DM.Portal>
      <DM.Content sideOffset={OFFSET} collisionPadding={OFFSET} className={cn(menuSurface, "cx-menu", className)} {...rest} />
    </DM.Portal>
  );
}
function DMItem({ icon, shortcut, variant = "default", children, className, ...rest }: DM.DropdownMenuItemProps & MenuItemExtras) {
  return (
    <DM.Item data-variant={variant} className={cn(itemCls, className)} {...rest}>
      <ItemInner icon={icon} shortcut={shortcut}>
        {children}
      </ItemInner>
    </DM.Item>
  );
}
function DMLabel({ className, ...rest }: DM.DropdownMenuLabelProps) {
  return <DM.Label className={cn("eyebrow px-3 pb-1 pt-2 text-overline text-fg-tertiary", className)} {...rest} />;
}
function DMSeparator({ className, ...rest }: DM.DropdownMenuSeparatorProps) {
  return <DM.Separator className={cn("my-1 h-px bg-line", className)} {...rest} />;
}
function DMCheckbox({ children, className, ...rest }: DM.DropdownMenuCheckboxItemProps) {
  return (
    <DM.CheckboxItem className={cn(itemCls, "ps-8", className)} {...rest}>
      <DM.ItemIndicator className="absolute start-2.5 inline-flex">
        <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M3 7.5l2.5 2.5L11 4.5" />
        </svg>
      </DM.ItemIndicator>
      {children}
    </DM.CheckboxItem>
  );
}
/** Compound: Menu, Menu.Trigger, Menu.Content, Menu.Item, Menu.CheckboxItem, Menu.Label, Menu.Separator. Typeahead and arrow keys built in. */
// Non-modal by default: focus still moves into the menu and Escape returns it, but the page behind
// is not hidden from assistive tech while focusable, which axe (correctly) flags.
export const Menu = Object.assign(({ modal = false, ...p }: DM.DropdownMenuProps) => <DM.Root modal={modal} {...p} />, {
  Trigger: DM.Trigger,
  Content: DMContent,
  Item: DMItem,
  CheckboxItem: DMCheckbox,
  Label: DMLabel,
  Separator: DMSeparator,
  Group: DM.Group,
});

function CMContent({ className, ...rest }: CM.ContextMenuContentProps) {
  return (
    <CM.Portal>
      <CM.Content collisionPadding={OFFSET} className={cn(menuSurface, "cx-context-menu", className)} {...rest} />
    </CM.Portal>
  );
}
function CMItem({ icon, shortcut, variant = "default", children, className, ...rest }: CM.ContextMenuItemProps & MenuItemExtras) {
  return (
    <CM.Item data-variant={variant} className={cn(itemCls, className)} {...rest}>
      <ItemInner icon={icon} shortcut={shortcut}>
        {children}
      </ItemInner>
    </CM.Item>
  );
}
/** Right-click (or long-press) menu. Always duplicate its actions somewhere visible: it is never the only way. */
export const ContextMenu = Object.assign((p: CM.ContextMenuProps) => <CM.Root {...p} />, {
  Trigger: CM.Trigger,
  Content: CMContent,
  Item: CMItem,
  Separator: ({ className, ...rest }: CM.ContextMenuSeparatorProps) => <CM.Separator className={cn("my-1 h-px bg-line", className)} {...rest} />,
  Label: ({ className, ...rest }: CM.ContextMenuLabelProps) => <CM.Label className={cn("eyebrow px-3 pb-1 pt-2 text-overline text-fg-tertiary", className)} {...rest} />,
});

/* ------------------------------------------------------------------ Dialog */

export interface DialogContentProps extends Omit<D.DialogContentProps, "title"> {
  title: ReactNode;
  description?: ReactNode;
  /** Footer actions, end-aligned. Primary last. */
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
  /** Hide the close button for dialogs that need an explicit choice. Escape still closes. */
  hideClose?: boolean;
}
const DIALOG_W = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" } as const;
function DialogContent({ title, description, footer, size = "md", hideClose, className, children, ...rest }: DialogContentProps) {
  const s = useStrings();
  return (
    <D.Portal>
      <D.Overlay className="cx-scrim fixed inset-0 z-50 bg-scrim" />
      <D.Content
        className={cn(
          "cx-dialog cx-surface-modal fixed start-1/2 top-1/2 z-50 grid max-h-[calc(100dvh-var(--cx-space-8))] w-[calc(100vw-var(--cx-space-8))] -translate-x-1/2 -translate-y-1/2 grid-rows-[auto_1fr_auto] overflow-hidden rounded-(--cx-dialog-radius) outline-none rtl:translate-x-1/2",
          DIALOG_W[size],
          className,
        )}
        {...(description ? {} : { "aria-describedby": undefined })}
        {...rest}
      >
        <header className="flex items-start gap-4 px-6 pb-2 pt-5">
          <div className="grid flex-1 gap-1">
            <D.Title className="text-h4">{title}</D.Title>
            {description && <D.Description className="text-body-s text-fg-secondary">{description}</D.Description>}
          </div>
          {!hideClose && (
            <D.Close className={cn(closeBtn, "-me-2 -mt-1")} aria-label={s.close}>
              <CloseGlyph />
            </D.Close>
          )}
        </header>
        <div className="min-h-0 overflow-y-auto px-6 py-3 text-body-s">{children}</div>
        {footer && <footer className="flex flex-wrap justify-end gap-2 border-t border-line px-6 py-4">{footer}</footer>}
      </D.Content>
    </D.Portal>
  );
}
/** Compound: Dialog, Dialog.Trigger, Dialog.Content, Dialog.Close. Focus is trapped and returns to the trigger. */
export const Dialog = Object.assign((p: D.DialogProps) => <D.Root {...p} />, { Trigger: D.Trigger, Content: DialogContent, Close: D.Close });

/* ------------------------------------------------------------------ Sheet */

export interface SheetContentProps extends Omit<DialogContentProps, "size"> {
  side?: "end" | "start";
}
function SheetContent({ title, description, footer, side = "end", hideClose, className, children, style, ...rest }: SheetContentProps) {
  const s = useStrings();
  return (
    <D.Portal>
      <D.Overlay className="cx-scrim fixed inset-0 z-50 bg-scrim" />
      <D.Content
        className={cn(
          "cx-sheet cx-surface-modal fixed inset-y-0 z-50 grid w-[min(100vw,var(--cx-sheet-width))] grid-rows-[auto_1fr_auto] outline-none",
          side === "end" ? "end-0 rounded-s-xl" : "start-0 rounded-e-xl",
          className,
        )}
        {...(description ? {} : { "aria-describedby": undefined })}
        style={{ "--cx-sheet-width": "calc(var(--cx-space-32) * 3.5)", "--cx-sheet-from": side === "end" ? "100%" : "-100%", ...style } as CSSProperties}
        {...rest}
      >
        <header className="flex items-start gap-4 border-b border-line px-6 py-4">
          <div className="grid flex-1 gap-1">
            <D.Title className="text-h4">{title}</D.Title>
            {description && <D.Description className="text-body-s text-fg-secondary">{description}</D.Description>}
          </div>
          {!hideClose && (
            <D.Close className={cn(closeBtn, "-me-2")} aria-label={s.close}>
              <CloseGlyph />
            </D.Close>
          )}
        </header>
        <div className="min-h-0 overflow-y-auto px-6 py-4 text-body-s">{children}</div>
        {footer && <footer className="flex flex-wrap justify-end gap-2 border-t border-line px-6 py-4">{footer}</footer>}
      </D.Content>
    </D.Portal>
  );
}
/** Side panel for detail and edit flows on desktop. On phones use Drawer, which drags to dismiss. */
export const Sheet = Object.assign((p: D.DialogProps) => <D.Root {...p} />, { Trigger: D.Trigger, Content: SheetContent, Close: D.Close });
