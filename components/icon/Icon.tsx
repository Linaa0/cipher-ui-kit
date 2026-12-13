import type { LucideIcon } from "lucide-react";

/** One icon set (Lucide), one stroke weight (1.5), three sizes. */
export const ICON_SIZES = { sm: 16, md: 20, lg: 24 } as const;
export const ICON_STROKE = 1.5;

export interface IconProps {
  icon: LucideIcon;
  size?: keyof typeof ICON_SIZES;
  /** Give a label only when the icon stands alone and carries meaning. */
  label?: string;
  className?: string;
}

export function Icon({ icon: Glyph, size = "md", label, className }: IconProps) {
  const px = ICON_SIZES[size];
  return (
    <Glyph
      width={px}
      height={px}
      strokeWidth={ICON_STROKE}
      absoluteStrokeWidth
      className={["flex-none", className].filter(Boolean).join(" ")}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
    />
  );
}
