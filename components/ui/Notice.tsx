"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, OctagonAlert, X } from "lucide-react";
import { Icon } from "@/components/icon/Icon";
import { useStrings } from "./strings";
import { cn } from "./cn";

export type NoticeTone = "info" | "success" | "warning" | "danger";

export interface NoticeProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  tone?: NoticeTone;
  title: ReactNode;
  children?: ReactNode;
  /** One action, e.g. a Retry button. */
  action?: ReactNode;
  onDismiss?: () => void;
  /** Replace the tone icon, e.g. with a Seal for verification notices. */
  icon?: ReactNode;
}

const TONE: Record<NoticeTone, { box: string; fg: string; icon: typeof Info }> = {
  info: { box: "border-info-line bg-info-subtle", fg: "text-info", icon: Info },
  success: { box: "border-success-line bg-success-subtle", fg: "text-success", icon: CheckCircle2 },
  warning: { box: "border-warning-line bg-warning-subtle", fg: "text-warning", icon: AlertTriangle },
  danger: { box: "border-danger-line bg-danger-subtle", fg: "text-danger", icon: OctagonAlert },
};

/**
 * Inline notice for a page or section: what happened, what to do, one action.
 * Danger and warning are announced (role="alert"); info and success are polite (role="status").
 */
export function Notice({ tone = "info", title, children, action, onDismiss, icon, className, ...rest }: NoticeProps) {
  const s = useStrings();
  const t = TONE[tone];
  return (
    <div
      role={tone === "danger" || tone === "warning" ? "alert" : "status"}
      className={cn("flex items-start gap-3 rounded-lg border px-4 py-3", t.box, className)}
      {...rest}
    >
      <span className={cn("mt-0.5 flex-none", t.fg)}>{icon ?? <Icon icon={t.icon} size="sm" />}</span>
      <div className="min-w-0 flex-1">
        <p className="text-label text-fg">{title}</p>
        {children && <div className="mt-0.5 text-body-s text-fg-secondary">{children}</div>}
        {action && <div className="mt-3 flex flex-wrap gap-2">{action}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="cx-hit -me-1 -mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-md text-fg-tertiary hover:bg-hover hover:text-fg"
        >
          <Icon icon={X} size="sm" />
          <span className="sr-only">{s.dismiss}</span>
        </button>
      )}
    </div>
  );
}
