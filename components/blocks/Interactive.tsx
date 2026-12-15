"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { NumberRoll } from "@/components/motion/NumberRoll";
import { SegmentedControl } from "@/components/ui/Tabs";
import { Accordion } from "@/components/ui/Navigation";
import { Icon } from "@/components/icon/Icon";
import { cn } from "@/components/ui/cn";

/* ---------------------------------------------------------------- Scroll story */
export interface StoryStep {
  id: string;
  title: ReactNode;
  body: ReactNode;
  visual: ReactNode;
}
/**
 * Steps scroll past on one side; the visual for the step in the middle of the screen stays pinned
 * on the other. On phones each step shows its own visual inline. Reduced motion: no transitions.
 */
export function ScrollStory({ steps, className }: { steps: StoryStep[]; className?: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [steps.length]);
  return (
    <div className={cn("grid gap-10 lg:grid-cols-2 lg:gap-16", className)}>
      <div className="relative hidden lg:block">
        <div className="sticky top-[20vh] grid h-[60vh] place-items-center">
          {steps.map((s, i) => (
            <div key={s.id} className="cx-story-visual col-start-1 row-start-1 grid w-full place-items-center" data-active={i === active || undefined} aria-hidden={i !== active}>
              {s.visual}
            </div>
          ))}
        </div>
      </div>
      <ol className="grid gap-8 lg:gap-0">
        {steps.map((s, i) => (
          <li
            key={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            data-active={i === active || undefined}
            className="cx-story-step grid content-center gap-3 lg:min-h-[70vh]"
          >
            <span className="font-mono text-mono-s text-fg-tertiary">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-h3 text-balance">{s.title}</h3>
            <p className="max-w-[48ch] text-body-m text-fg-secondary">{s.body}</p>
            <div className="mt-4 rounded-xl border border-line bg-base p-5 lg:hidden">{s.visual}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------- Pricing */
export interface Plan {
  id: string;
  name: ReactNode;
  blurb: ReactNode;
  /** Price per period, already formatted for the locale. */
  price: { monthly: string; yearly: string };
  unit: ReactNode;
  features: ReactNode[];
  cta: ReactNode;
  featured?: boolean;
}
export interface PricingProps {
  plans: Plan[];
  periodLabel: string;
  monthlyLabel: string;
  yearlyLabel: string;
  featuredLabel?: ReactNode;
  className?: string;
}
/** Plans side by side. The period toggle rolls the numbers; the featured plan gets a hairline accent, not a fill. */
export function Pricing({ plans, periodLabel, monthlyLabel, yearlyLabel, featuredLabel, className }: PricingProps) {
  const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");
  return (
    <div className={cn("grid gap-8", className)}>
      <SegmentedControl
        label={periodLabel}
        value={period}
        onValueChange={(v) => setPeriod(v as "monthly" | "yearly")}
        options={[
          { value: "monthly", label: monthlyLabel },
          { value: "yearly", label: yearlyLabel },
        ]}
        className="justify-self-start"
      />
      <ul className="grid gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <li key={p.id} className={cn("relative flex flex-col rounded-xl border bg-raised p-6 md:p-8", p.featured ? "border-accent-line" : "border-line")}>
            {p.featured && featuredLabel && <p className="absolute -top-3 start-6 rounded-full border border-accent-line bg-base px-3 py-0.5 text-caption text-accent-fg">{featuredLabel}</p>}
            <h3 className="text-h4">{p.name}</h3>
            <p className="mt-1 text-body-s text-fg-secondary">{p.blurb}</p>
            <p className="mt-8 flex items-baseline gap-2">
              <NumberRoll value={p.price[period]} className="text-h1 text-fg" />
              <span className="text-caption text-fg-tertiary">{p.unit}</span>
            </p>
            <ul className="mt-8 grid gap-3 border-t border-line pt-6">
              {p.features.map((f, i) => (
                <li key={i} className="flex gap-3 text-body-s text-fg-secondary">
                  <Icon icon={Check} size="sm" className="mt-0.5 flex-none text-fg" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">{p.cta}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------- FAQ */
export function Faq({ items, className }: { items: { q: ReactNode; a: ReactNode }[]; className?: string }) {
  return (
    <Accordion type="single" collapsible className={cn("max-w-3xl", className)}>
      {items.map((it, i) => (
        <Accordion.Item key={i} value={`q${i}`}>
          <Accordion.Trigger className="text-body-l">{it.q}</Accordion.Trigger>
          <Accordion.Panel className="text-body-m">{it.a}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
