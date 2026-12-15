"use client";

import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Seal } from "@/components/seal/Seal";
import type { SealState } from "@/components/seal/geometry";
import { enter, exit } from "@/components/motion/presets";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { Tooltip } from "@/components/ui/Tooltip";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";

export interface ActivityEntry {
  id: string;
  /** ISO time. */
  at: string;
  /** Sentence of what happened. Bold the subject with <strong>. */
  text: ReactNode;
  actor?: string;
  state?: SealState;
}

export interface ActivityFeedProps {
  entries: ActivityEntry[];
  /** BCP 47 locale for dates and relative times. */
  locale?: string;
  /**
   * IANA zone for days and clock times. Fixed rather than the visitor's own, so the server and the
   * browser print the same text and everyone reading a record sees the same time.
   */
  timeZone?: string;
  /** "feed" is conversational; "audit" adds the actor and full timestamp in mono on every row. */
  variant?: "feed" | "audit";
  /** Accessible name. */
  label: string;
  className?: string;
}

const DAY = 86_400_000;
/** The calendar day in a zone, as UTC midnight, so days compare and subtract cleanly. */
const dayKey = (d: Date, timeZone: string) => {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(d);
  const n = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  return Date.UTC(n("year"), n("month") - 1, n("day"));
};

/**
 * Activity feed and audit log. Grouped by day, relative times with the absolute time on hover and
 * focus, new entries slide in at the top. Times refresh every minute without re-rendering the list.
 */
export function ActivityFeed({ entries, locale = "en", timeZone = "Africa/Kigali", variant = "feed", label, className }: ActivityFeedProps) {
  const s = useStrings();
  const { t, offset } = useCipherMotion();
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const i = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(i);
  }, []);

  const rtf = useMemo(() => new Intl.RelativeTimeFormat(locale, { numeric: "auto" }), [locale]);
  const abs = useMemo(() => new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short", timeZone }), [locale, timeZone]);
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }), [locale]);
  const timeFmt = useMemo(() => new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", timeZone }), [locale, timeZone]);

  const groups = useMemo(() => {
    const sorted = [...entries].sort((a, b) => +new Date(b.at) - +new Date(a.at));
    const out: { key: number; items: ActivityEntry[] }[] = [];
    for (const e of sorted) {
      const k = dayKey(new Date(e.at), timeZone);
      const g = out.at(-1);
      if (g && g.key === k) g.items.push(e);
      else out.push({ key: k, items: [e] });
    }
    return out;
  }, [entries, timeZone]);

  const dayLabel = (k: number) => {
    if (now === null) return dayFmt.format(k);
    const today = dayKey(new Date(now), timeZone);
    if (k === today) return s.today;
    if (k === today - DAY) return s.yesterday;
    return dayFmt.format(k);
  };
  const rel = (iso: string) => {
    const d = new Date(iso);
    if (now === null) return timeFmt.format(d);
    const diff = (+d - now) / 1000;
    const a = Math.abs(diff);
    if (a < 60) return rtf.format(Math.round(diff), "second");
    if (a < 3600) return rtf.format(Math.round(diff / 60), "minute");
    if (a < 86400) return rtf.format(Math.round(diff / 3600), "hour");
    return timeFmt.format(d);
  };

  return (
    <section aria-label={label} className={cn("grid gap-6", className)}>
      {groups.map((g) => (
        <div key={g.key}>
          <h3 className="eyebrow sticky top-0 z-10 bg-base/90 py-1 text-overline text-fg-tertiary">{dayLabel(g.key)}</h3>
          <ol className="mt-2 grid" aria-live="polite" aria-relevant="additions">
            <AnimatePresence initial={false}>
              {g.items.map((e) => (
                <m.li
                  key={e.id}
                  layout="position"
                  initial={{ opacity: 0, y: offset(-8) }}
                  animate={{ opacity: 1, y: 0, transition: t(enter("base")) }}
                  exit={{ opacity: 0, transition: t(exit("fast")) }}
                  className="flex items-start gap-3 border-b border-line py-3 last:border-b-0"
                >
                  <span className="mt-0.5 flex-none">{e.state ? <Seal state={e.state} size={16} /> : <span aria-hidden className="mt-1.5 block h-1.5 w-1.5 rotate-45 bg-fg-tertiary" />}</span>
                  <div className="grid min-w-0 flex-1 gap-0.5">
                    <p className="text-body-s text-fg-secondary [&_strong]:font-medium [&_strong]:text-fg">{e.text}</p>
                    {variant === "audit" && (
                      <p className="font-mono text-mono-s text-fg-tertiary">
                        {e.actor} · {new Date(e.at).toISOString().replace("T", " ").slice(0, 19)}Z
                      </p>
                    )}
                  </div>
                  <Tooltip content={abs.format(new Date(e.at))} side="left">
                    <time dateTime={e.at} tabIndex={0} className="flex-none rounded-sm text-caption tabular text-fg-tertiary">
                      {rel(e.at)}
                    </time>
                  </Tooltip>
                </m.li>
              ))}
            </AnimatePresence>
          </ol>
        </div>
      ))}
    </section>
  );
}
