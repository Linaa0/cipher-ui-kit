import type { ReactNode } from "react";

/** Documentation page scaffolding. Data-first structure with visible grid lines. */

export function PageHeader({ eyebrow, title, lede, aside }: { eyebrow: string; title: string; lede: ReactNode; aside?: ReactNode }) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto grid max-w-[1200px] grid-cols-12 gap-x-6 px-4 pb-10 pt-12 md:px-8 lg:px-12 lg:pb-14 lg:pt-16">
        <p className="eyebrow col-span-12 mb-4 text-overline text-accent-fg">{eyebrow}</p>
        <h1 className="col-span-12 text-h1 md:text-display lg:col-span-8">{title}</h1>
        <div className="col-span-12 mt-5 max-w-[62ch] text-body-l text-fg-secondary lg:col-span-7">{lede}</div>
        {aside && <div className="col-span-12 mt-8 lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:row-span-2 lg:mt-0">{aside}</div>}
      </div>
    </header>
  );
}

export function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-b border-line">
      <div className="mx-auto grid max-w-[1200px] grid-cols-12 gap-x-6 gap-y-6 px-4 py-10 md:px-8 lg:px-12 lg:py-14">
        <div className="col-span-12 lg:col-span-3">
          <h2 id={`${id}-title`} className="text-h4">
            {title}
          </h2>
          {intro && <div className="mt-2 text-body-s text-fg-secondary">{intro}</div>}
        </div>
        <div className="col-span-12 min-w-0 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

/** A framed specimen area on the grid. Optionally forces a theme so dark and light can sit side by side. */
export function Specimen({
  label,
  theme,
  grid = true,
  className,
  children,
}: {
  label?: string;
  theme?: "dark" | "light";
  grid?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure data-theme={theme} className="overflow-hidden rounded-lg border border-line bg-base">
      {label && (
        <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="eyebrow text-overline text-fg-tertiary">{label}</span>
        </figcaption>
      )}
      <div className={["relative p-6", grid ? "cx-gridlines" : "", className].filter(Boolean).join(" ")}>{children}</div>
    </figure>
  );
}

export function ThemePair({ label, children, className }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Specimen theme="dark" label={`${label ? label + " · " : ""}Dark`} className={className}>
        {children}
      </Specimen>
      <Specimen theme="light" label={`${label ? label + " · " : ""}Light`} className={className}>
        {children}
      </Specimen>
    </div>
  );
}

export function Rule({ kind, children }: { kind: "do" | "dont"; children: ReactNode }) {
  return (
    <li className="flex gap-3 border-t border-line py-3 text-body-s">
      <span
        className={[
          "eyebrow w-14 flex-none pt-0.5 text-overline",
          kind === "do" ? "text-success" : "text-danger",
        ].join(" ")}
      >
        {kind === "do" ? "Do" : "Don't"}
      </span>
      <span className="text-fg-secondary">{children}</span>
    </li>
  );
}

export function Rules({ children }: { children: ReactNode }) {
  return <ul className="border-b border-line">{children}</ul>;
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="rounded-sm bg-inset px-1.5 py-0.5 font-mono text-mono-s text-fg">{children}</code>;
}

/** Horizontally scrollable region. Focusable so keyboard users can scroll it. */
export function ScrollX({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className={["overflow-x-auto rounded-sm", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
