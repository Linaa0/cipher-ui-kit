"use client";

// Breadcrumbs, Pagination and Accordion.
import * as A from "@radix-ui/react-accordion";
import type { ReactNode } from "react";
import { useStrings } from "./strings";
import { cn } from "./cn";

/* ------------------------------------------------------------------ Breadcrumbs */

export interface Crumb {
  label: ReactNode;
  href?: string;
}
export interface BreadcrumbsProps {
  items: Crumb[];
  /** Render links with your router: (href, children) => <Link href={href}>{children}</Link>. */
  renderLink?: (href: string, children: ReactNode, className: string) => ReactNode;
  className?: string;
}
/** Where you are. The last item is the current page and is not a link. Middle items collapse on phones. */
export function Breadcrumbs({ items, renderLink, className }: BreadcrumbsProps) {
  const s = useStrings();
  const link = "inline-flex min-h-6 items-center rounded-sm text-fg-secondary transition-colors duration-instant ease-standard hover:text-fg";
  return (
    <nav aria-label={s.breadcrumb} className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-body-s">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          const middle = i > 0 && i < items.length - 2;
          return (
            <li key={i} className={cn("flex items-center gap-1.5", middle && "hidden md:flex")}>
              {last || !c.href ? (
                <span aria-current={last ? "page" : undefined} className={last ? "text-fg" : "text-fg-secondary"}>
                  {c.label}
                </span>
              ) : renderLink ? (
                renderLink(c.href, c.label, link)
              ) : (
                <a href={c.href} className={link}>
                  {c.label}
                </a>
              )}
              {!last && (
                <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className="text-fg-tertiary rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.25">
                  <path d="M4.5 2.5L8 6l-3.5 3.5" />
                </svg>
              )}
              {i === 0 && items.length > 3 && (
                <span aria-hidden className="flex items-center gap-1.5 text-fg-tertiary md:hidden">
                  …
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.25" className="rtl:-scale-x-100">
                    <path d="M4.5 2.5L8 6l-3.5 3.5" />
                  </svg>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------------ Pagination */

export interface PaginationProps {
  page: number;
  total: number;
  onPageChange: (p: number) => void;
  /** Pages shown either side of the current one. */
  siblings?: number;
  className?: string;
}
const range = (page: number, total: number, sib: number): (number | "gap")[] => {
  const out: (number | "gap")[] = [];
  const lo = Math.max(2, page - sib);
  const hi = Math.min(total - 1, page + sib);
  out.push(1);
  if (lo > 2) out.push("gap");
  for (let i = lo; i <= hi; i++) out.push(i);
  if (hi < total - 1) out.push("gap");
  if (total > 1) out.push(total);
  return out;
};
/** Page through long lists. Tabular numbers, so the row never jumps. Phones show "Page 3 of 12". */
export function Pagination({ page, total, onPageChange, siblings = 1, className }: PaginationProps) {
  const s = useStrings();
  const btn =
    "cx-hit inline-flex min-h-9 min-w-9 items-center justify-center gap-1 rounded-md px-2 text-body-s tabular text-fg-secondary transition-colors duration-instant ease-standard hover:bg-hover hover:text-fg disabled:pointer-events-none disabled:text-fg-disabled";
  return (
    <nav aria-label={s.pagination} className={cn("flex items-center justify-between gap-2 md:justify-start", className)}>
      <button type="button" className={btn} disabled={page <= 1} onClick={() => onPageChange(page - 1)} aria-label={s.previousPage}>
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="rtl:-scale-x-100">
          <path d="M10 3.5L5.5 8l4.5 4.5" />
        </svg>
        <span className="hidden md:inline">{s.previous}</span>
      </button>
      <span className="text-body-s tabular text-fg-secondary md:hidden" aria-live="polite">
        {s.pageOf(page, total)}
      </span>
      <ul className="hidden items-center gap-1 md:flex">
        {range(page, total, siblings).map((p, i) =>
          p === "gap" ? (
            <li key={`g${i}`} aria-hidden className="px-1 text-fg-tertiary">
              …
            </li>
          ) : (
            <li key={p}>
              <button
                type="button"
                className={cn(btn, p === page && "bg-active text-fg")}
                aria-current={p === page ? "page" : undefined}
                aria-label={s.page(p)}
                onClick={() => onPageChange(p)}
              >
                {p}
              </button>
            </li>
          ),
        )}
      </ul>
      <button type="button" className={btn} disabled={page >= total} onClick={() => onPageChange(page + 1)} aria-label={s.nextPage}>
        <span className="hidden md:inline">{s.next}</span>
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="rtl:-scale-x-100">
          <path d="M6 3.5L10.5 8 6 12.5" />
        </svg>
      </button>
    </nav>
  );
}

/* ------------------------------------------------------------------ Accordion (compound) */

type AccordionRootProps = (A.AccordionSingleProps | A.AccordionMultipleProps) & { className?: string };
function AccordionRoot({ className, ...rest }: AccordionRootProps) {
  return <A.Root className={cn("border-t border-line", className)} {...(rest as A.AccordionSingleProps)} />;
}
function AccordionItem({ className, ...rest }: A.AccordionItemProps) {
  return <A.Item className={cn("border-b border-line", className)} {...rest} />;
}
function AccordionTrigger({ className, children, ...rest }: A.AccordionTriggerProps) {
  return (
    <A.Header asChild>
      <h3>
        <A.Trigger
          className={cn("group flex min-h-tap w-full items-center justify-between gap-4 py-3 text-start text-label text-fg", className)}
          {...rest}
        >
          {children}
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="flex-none text-fg-tertiary transition-transform duration-base ease-standard group-data-[state=open]:rotate-180">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </A.Trigger>
      </h3>
    </A.Header>
  );
}
function AccordionPanel({ className, children, ...rest }: A.AccordionContentProps) {
  return (
    <A.Content className="cx-collapse" {...rest}>
      <div className={cn("pb-4 text-body-s text-fg-secondary", className)}>{children}</div>
    </A.Content>
  );
}
/** Compound: Accordion, Accordion.Item, Accordion.Trigger, Accordion.Panel. Height animates, content never jumps. */
export const Accordion = Object.assign(AccordionRoot, { Item: AccordionItem, Trigger: AccordionTrigger, Panel: AccordionPanel });
