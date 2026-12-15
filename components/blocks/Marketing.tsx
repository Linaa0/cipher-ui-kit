import type { ReactNode } from "react";
import { Pattern } from "@/components/brand/Pattern";
import { Wordmark } from "@/components/brand/Wordmark";
import { Seal } from "@/components/seal/Seal";
import { cn } from "@/components/ui/cn";
import { AssemblingSeal } from "./AssemblingSeal";

/* All copy comes in as props, so every block translates and survives longer text. Server-safe. */

const wrap = "mx-auto w-full max-w-7xl px-4 md:px-8 lg:px-12";

/* ---------------------------------------------------------------- Hero */
export interface HeroProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  lede: ReactNode;
  actions?: ReactNode;
  meta?: ReactNode;
  /** Seal size in px; the lattice assembles into it. */
  sealSize?: number;
  className?: string;
}
/** Brand hero: headline, one sentence, at most two actions, and the seal assembling from the lattice. */
export function Hero({ eyebrow, title, lede, actions, meta, sealSize = 260, className }: HeroProps) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line", className)}>
      <Pattern variant="lattice" fade="left" className="hidden md:block [mask-position:right]" />
      <div className={cn(wrap, "relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:py-28")}>
        <div className="min-w-0">
          {eyebrow && <p className="mb-6 text-overline uppercase text-fg-tertiary">{eyebrow}</p>}
          <h1 className="max-w-[18ch] text-h1 text-balance md:text-display-xl">{title}</h1>
          <p className="mt-6 max-w-[56ch] text-body-l text-fg-secondary">{lede}</p>
          {actions && <div className="mt-10 flex flex-wrap gap-3">{actions}</div>}
          {meta && <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-mono text-mono-s text-fg-tertiary">{meta}</div>}
        </div>
        <div className="flex justify-center lg:justify-end">
          <AssemblingSeal size={sealSize} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Section shell */
export function BlockSection({ id, eyebrow, title, lede, children, className }: { id: string; eyebrow?: ReactNode; title: ReactNode; lede?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={cn("border-b border-line", className)}>
      <div className={cn(wrap, "py-16 md:py-24")}>
        <div className="mb-10 max-w-2xl md:mb-14">
          {eyebrow && <p className="mb-3 text-overline uppercase text-fg-tertiary">{eyebrow}</p>}
          <h2 id={`${id}-h`} className="text-h2 text-balance">
            {title}
          </h2>
          {lede && <p className="mt-4 text-body-l text-fg-secondary">{lede}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Bento */
export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={cn("grid auto-rows-[minmax(14rem,auto)] gap-4 md:grid-cols-6", className)}>{children}</ul>;
}
export interface BentoCellProps {
  title: ReactNode;
  body?: ReactNode;
  /** Live component or illustration. */
  visual: ReactNode;
  /** Columns out of 6 from md up. */
  span?: 2 | 3 | 4 | 6;
  rows?: 1 | 2;
  className?: string;
}
const SPAN = { 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4", 6: "md:col-span-6" } as const;
export function BentoCell({ title, body, visual, span = 2, rows = 1, className }: BentoCellProps) {
  return (
    <li className={cn("cx-bento-cell flex flex-col overflow-hidden rounded-xl border border-line bg-raised", SPAN[span], rows === 2 && "md:row-span-2", className)}>
      <div className="cx-gridlines flex min-h-40 flex-1 items-center justify-center overflow-hidden border-b border-line bg-base p-5">{visual}</div>
      <div className="p-5">
        <h3 className="text-h4 text-fg">{title}</h3>
        {body && <p className="mt-1 text-body-s text-fg-secondary">{body}</p>}
      </div>
    </li>
  );
}

/* ---------------------------------------------------------------- Trust strip */
export interface TrustItem {
  value: ReactNode;
  label: ReactNode;
}
/** Facts, not logos: numbers people can check, in tabular mono. */
export function TrustStrip({ label, items, className }: { label: ReactNode; items: TrustItem[]; className?: string }) {
  return (
    <section aria-label={typeof label === "string" ? label : undefined} className={cn("border-b border-line bg-raised", className)}>
      <div className={cn(wrap, "grid gap-6 py-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12")}>
        <p className="flex items-center gap-2 text-overline uppercase text-fg-tertiary">
          <Seal state="verified" size={16} decorative />
          {label}
        </p>
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {items.map((it, i) => (
            <div key={i} className="flex flex-col-reverse gap-1">
              <dt className="text-caption text-fg-secondary">{it.label}</dt>
              <dd className="font-mono text-h3 tabular text-fg">{it.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Testimonial */
export interface TestimonialProps {
  quote: ReactNode;
  name: ReactNode;
  role: ReactNode;
  /** A short verifiable fact next to the quote, e.g. a record count. */
  proof?: ReactNode;
  className?: string;
}
export function Testimonial({ quote, name, role, proof, className }: TestimonialProps) {
  return (
    <figure className={cn("relative grid gap-8 overflow-hidden rounded-xl border border-line bg-raised p-8 md:grid-cols-[auto_1fr] md:p-12", className)}>
      <svg aria-hidden viewBox="0 0 48 48" className="h-10 w-10 text-product-tint">
        <path d="M24 3L45 24L24 45L3 24Z M24 14L34 24L24 34L14 24Z" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div>
        <blockquote className="max-w-[40ch] text-h3 text-balance text-fg">{quote}</blockquote>
        <figcaption className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>
            <span className="block text-label text-fg">{name}</span>
            <span className="block text-caption text-fg-secondary">{role}</span>
          </span>
          {proof && <span className="font-mono text-mono-s text-fg-tertiary">{proof}</span>}
        </figcaption>
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------------- Footer */
export interface FooterColumn {
  title: ReactNode;
  links: { label: ReactNode; href: string }[];
}
export function Footer({ columns, note, legal, className }: { columns: FooterColumn[]; note?: ReactNode; legal: ReactNode; className?: string }) {
  return (
    <footer className={cn("relative overflow-hidden bg-raised", className)}>
      <Pattern variant="steps" fade="bottom" className="opacity-60" />
      <div className={cn(wrap, "relative grid gap-12 py-16 lg:grid-cols-[1fr_2fr]")}>
        <div className="grid content-start gap-4">
          <Wordmark height={22} className="text-fg" />
          {note && <p className="max-w-[36ch] text-body-s text-fg-secondary">{note}</p>}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:grid-cols-3">
          {columns.map((c, i) => (
            <div key={i}>
              <p className="text-overline uppercase text-fg-tertiary">{c.title}</p>
              <ul className="mt-3 grid gap-1">
                {c.links.map((l, j) => (
                  <li key={j}>
                    <a href={l.href} className="inline-flex min-h-8 items-center rounded-sm text-body-s text-fg-secondary hover:text-fg">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="relative border-t border-line">
        <div className={cn(wrap, "flex flex-wrap items-center justify-between gap-4 py-6 text-caption text-fg-tertiary")}>{legal}</div>
      </div>
    </footer>
  );
}
