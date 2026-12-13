import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { SealLoader } from "@/components/seal/SealLoader";
import { Seal } from "@/components/seal/Seal";
import { cn } from "./cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "verify";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Swaps the label for the seal loader. The button keeps its width and stays announced. */
  loading?: boolean;
  /** Text announced while loading, e.g. "Checking the record". Required with `loading`. */
  loadingLabel?: string;
  /** Leading icon (an <Icon />). The verify variant brings its own seal. */
  icon?: ReactNode;
  /** Render the child element (a link, for example) with button styling. */
  asChild?: boolean;
  /** Adds the diamond focus ticks. For the one key action on a screen. */
  keyAction?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

export const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-(--cx-button-primary-bg) text-(--cx-button-primary-fg) hover:bg-(--cx-button-primary-bg-hover) active:bg-(--cx-button-primary-bg-active)",
  secondary:
    "border border-(--cx-button-secondary-border) bg-(--cx-button-secondary-bg) text-(--cx-button-secondary-fg) shadow-[inset_0_1px_0_0_var(--cx-color-highlight)] hover:bg-(--cx-button-secondary-bg-hover) active:bg-(--cx-button-secondary-bg-active)",
  ghost:
    "bg-(--cx-button-ghost-bg) text-(--cx-button-ghost-fg) hover:bg-(--cx-button-ghost-bg-hover) active:bg-(--cx-button-ghost-bg-active)",
  danger: "bg-(--cx-button-danger-bg) text-(--cx-button-danger-fg) hover:bg-danger-fill/90 active:bg-danger-fill/80",
  verify:
    "border border-(--cx-button-verify-border) bg-(--cx-button-verify-bg) text-(--cx-button-verify-fg) hover:bg-accent-subtle/70",
};

export const buttonSizes: Record<ButtonSize, string> = {
  sm: "min-h-8 gap-1.5 px-3 text-body-s font-medium",
  md: "min-h-control gap-2 px-4 text-label",
  lg: "min-h-12 gap-2 px-5 text-body-m font-medium",
};

export const buttonBase =
  "cx-press cx-hit relative inline-flex select-none items-center justify-center rounded-(--cx-button-radius) py-1.5 text-center " +
  "disabled:pointer-events-none disabled:border-line disabled:bg-inset disabled:text-fg-disabled disabled:shadow-none " +
  "aria-disabled:pointer-events-none aria-disabled:bg-inset aria-disabled:text-fg-disabled";

/**
 * Buttons: primary (one per screen), secondary, ghost, danger and verify.
 * Labels wrap before they truncate, so French and Kinyarwanda fit.
 */
export function Button({
  variant = "secondary",
  size = "md",
  loading = false,
  loadingLabel,
  icon,
  asChild = false,
  keyAction = false,
  className,
  children,
  disabled,
  type,
  ref,
  ...rest
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const lead =
    variant === "verify" && !icon ? <Seal state="verified" size={size === "lg" ? 20 : 16} tone="mono" decorative /> : icon;
  const content = (
    <>
      <span className={cn("inline-flex items-center gap-[inherit]", loading && "opacity-0")}>
        {lead}
        {children}
      </span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <SealLoader size={size === "lg" ? 24 : 20} tone="current" label={loadingLabel ?? ""} />
        </span>
      )}
    </>
  );
  return (
    <Comp
      ref={ref}
      type={asChild ? undefined : (type ?? "button")}
      disabled={asChild ? undefined : disabled || loading}
      aria-busy={loading || undefined}
      data-variant={variant}
      className={cn(buttonBase, buttonVariants[variant], buttonSizes[size], keyAction && "cx-focus-diamond", className)}
      {...rest}
    >
      {asChild ? children : content}
    </Comp>
  );
}
