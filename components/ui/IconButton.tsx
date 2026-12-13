"use client";

import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { Tooltip } from "./Tooltip";
import { buttonBase, buttonVariants, type ButtonVariant } from "./Button";
import { cn } from "./cn";

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Accessible name, also shown as the tooltip. Required: an icon alone is not a label. */
  label: string;
  icon: ReactNode;
  variant?: Exclude<ButtonVariant, "verify">;
  size?: "sm" | "md" | "lg";
  shortcut?: string[];
  tooltipSide?: "top" | "right" | "bottom" | "left";
  /** Hide the tooltip when a visible label sits right next to the button. */
  noTooltip?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

const SIZES = { sm: "h-8 w-8", md: "h-control w-(--cx-density-control)", lg: "h-12 w-12" } as const;

/** Icon-only button. Always has a name, always has a tooltip, and a 44px touch target. */
export function IconButton({ label, icon, variant = "ghost", size = "md", shortcut, tooltipSide, noTooltip, className, ref, type, ...rest }: IconButtonProps) {
  const btn = (
    <button
      ref={ref}
      type={type ?? "button"}
      aria-label={label}
      className={cn(buttonBase, buttonVariants[variant], SIZES[size], "p-0", className)}
      {...rest}
    >
      {icon}
    </button>
  );
  if (noTooltip) return btn;
  return (
    <Tooltip content={label} shortcut={shortcut} side={tooltipSide}>
      {btn}
    </Tooltip>
  );
}
