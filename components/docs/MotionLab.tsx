"use client";

// Live demos for the Motion page. Each one answers "what changed?" and uses only the presets in
// components/motion/presets.ts. Docs-only: nothing in components/ui or components/cipher imports this.

import Link from "next/link";
import { createContext, useContext, useId, useState, type ReactNode } from "react";
import * as m from "motion/react-m";
import { AnimatePresence, LayoutGroup, MotionConfig } from "motion/react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Popover from "@radix-ui/react-popover";
import { Check, ChevronDown, Copy, RotateCcw, X } from "lucide-react";
import { Icon } from "@/components/icon/Icon";
import { Seal } from "@/components/seal/Seal";
import { SealProgress } from "@/components/seal/SealProgress";
import { NumberRoll } from "@/components/motion/NumberRoll";
import { Reveal } from "@/components/motion/Reveal";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { container, distance, duration, ease, enter, exit, fadeRise, spring, standard, staggerDelay } from "@/components/motion/presets";
import { COMPONENT_NUMBERS, MOTION_TOKENS } from "@/tokens/dist/motion";

export const btn =
  "inline-flex min-h-10 items-center gap-2 rounded-md border border-line bg-raised px-3 text-label transition-colors duration-instant ease-standard hover:bg-hover active:bg-pressed";

/* ------------------------------------------------------------------ reduced-motion preview */

const PreviewCtx = createContext(false);

/** Wraps a page so readers can see every demo the way reduced-motion users do. */
export function ReducedPreview({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  return (
    <PreviewCtx.Provider value={on}>
      <div data-motion={on ? "reduce" : undefined}>
        <div className="sticky top-14 z-20 border-b border-line bg-base lg:top-0">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4 py-3 md:px-8 lg:px-12">
            <span className="eyebrow text-overline text-fg-tertiary">Preview</span>
            <button type="button" role="switch" aria-checked={on} onClick={() => setOn((v) => !v)} className={btn}>
              <MiniSwitch on={on} />
              Reduced motion
            </button>
            <span className="text-caption text-fg-secondary">
              {on ? "Every demo below now uses its reduced version: fades or the end state." : "Shows each demo as people with prefers-reduced-motion see it."}
            </span>
          </div>
        </div>
        <MotionConfig reducedMotion={on ? "always" : "user"}>{children}</MotionConfig>
      </div>
    </PreviewCtx.Provider>
  );
}

function Replay({ onClick, label = "Replay" }: { onClick: () => void; label?: string }) {
  return (
    <button type="button" className={btn} onClick={onClick}>
      <Icon icon={RotateCcw} size="sm" /> {label}
    </button>
  );
}

function Explains({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-caption text-fg-secondary">{children}</p>;
}

/* ------------------------------------------------------------------ 1. shared layout */

const PRODUCTS = ["Land", "Capital", "Permit"] as const;

export function SharedLayoutDemo() {
  const { t } = useCipherMotion();
  const id = useId();
  const [tab, setTab] = useState<string>("Land");
  const [inbox, setInbox] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const records = [
    ...(inbox ? [] : [{ id: "3417", title: "Kimironko plot 3417", owner: "Jean Mukamana" }]),
    { id: "2981", title: "Remera plot 2981", owner: "Aline Uwase" },
    { id: "1104", title: "Nyamata plot 1104", owner: "Eric Habimana" },
  ];
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <Tabs.Root value={tab} onValueChange={setTab}>
          <Tabs.List aria-label="Product" className="relative inline-flex rounded-md border border-line bg-inset p-0.5">
            {PRODUCTS.map((p) => (
              <Tabs.Trigger
                key={p}
                value={p}
                className="relative min-h-9 rounded-sm px-4 text-label text-fg-secondary transition-colors duration-fast ease-standard data-[state=active]:text-fg"
              >
                {tab === p && (
                  <m.span
                    layoutId={`${id}-tab`}
                    transition={t(spring.snappy)}
                    className="absolute inset-0 rounded-sm bg-active"
                    aria-hidden
                  />
                )}
                <span className="relative">{p}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {PRODUCTS.map((p) => (
            <Tabs.Content key={p} value={p} className="mt-3 text-body-s text-fg-secondary">
              Showing Cipher {p} records.
            </Tabs.Content>
          ))}
        </Tabs.Root>
        <Explains>The indicator travels to the new tab with the snappy spring, so you see which tab you left and which you chose.</Explains>
      </div>

      <LayoutGroup id={id}>
        <div>
          <AnimatePresence initial={false}>
            {inbox && (
              <m.div
                layoutId={`${id}-3417`}
                transition={t(spring.smooth)}
                className="mb-4 flex items-center gap-3 rounded-lg border border-dashed border-line-strong bg-raised p-3"
              >
                <Seal state="pending" size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-label">Kimironko plot 3417</p>
                  <p className="text-caption text-fg-secondary">Waiting for the last attestation</p>
                </div>
                <button type="button" className={btn} onClick={() => setInbox(false)}>
                  Seal it
                </button>
              </m.div>
            )}
          </AnimatePresence>
          <ul className="grid gap-2">
            {records.map((r) => (
              <m.li
                key={r.id}
                layoutId={`${id}-${r.id}`}
                layout
                transition={t(spring.smooth)}
                className="overflow-hidden rounded-lg border border-line bg-raised"
              >
                <button
                  type="button"
                  aria-expanded={open === r.id}
                  onClick={() => setOpen(open === r.id ? null : r.id)}
                  className="flex w-full items-center gap-3 p-3 text-left"
                >
                  <Seal state="verified" size="md" animate={r.id === "3417"} decorative />
                  <m.span layout="position" className="min-w-0 flex-1">
                    <span className="block truncate text-label">{r.title}</span>
                    <span className="block text-caption text-fg-secondary">Owned by {r.owner}</span>
                  </m.span>
                  <Icon icon={ChevronDown} size="sm" className={`text-fg-tertiary transition-transform duration-fast ease-standard ${open === r.id ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open === r.id && (
                    <m.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: t(enter("base", duration.instant)) }}
                      exit={{ opacity: 0, transition: t(exit("fast")) }}
                      className="border-t border-line px-3 py-3 font-mono text-mono-s text-fg-secondary"
                    >
                      UPI 1/02/05/03/{r.id} · hash 0x7a3f…e91c
                    </m.div>
                  )}
                </AnimatePresence>
              </m.li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2">
            <Replay onClick={() => { setInbox(true); setOpen(null); }} label="Reset" />
          </div>
          <Explains>The pending card moves into the verified list as the same object, and a row grows into its detail in place. Nothing teleports.</Explains>
        </div>
      </LayoutGroup>
    </div>
  );
}

/* ------------------------------------------------------------------ 2. origin-aware popovers */

export function OriginDemo() {
  const sides = ["top", "right", "bottom", "left"] as const;
  return (
    <div>
      <div className="grid grid-cols-2 place-items-center gap-6 py-6 md:grid-cols-4">
        {sides.map((side) => (
          <Popover.Root key={side}>
            <Popover.Trigger className={btn}>Opens {side}</Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                side={side}
                sideOffset={COMPONENT_NUMBERS.popoverOffset}
                collisionPadding={COMPONENT_NUMBERS.popoverOffset}
                className="cx-pop cx-surface-overlay z-50 w-56 rounded-lg p-4 text-body-s"
                style={{ ["--cx-origin" as string]: "var(--radix-popover-content-transform-origin)" }}
              >
                <p className="text-label">Grows from its trigger</p>
                <p className="mt-1 text-caption text-fg-secondary">Scale 0.96 to 1 from the {side === "top" ? "bottom" : side === "bottom" ? "top" : side === "left" ? "right" : "left"} edge, 8px away.</p>
                <Popover.Close aria-label="Close" className="absolute right-2 top-2 inline-flex min-h-8 min-w-8 items-center justify-center rounded-sm text-fg-tertiary hover:bg-hover">
                  <Icon icon={X} size="sm" />
                </Popover.Close>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        ))}
      </div>
      <Explains>Transform origin sits on the edge facing the trigger, so the popover visibly comes out of the button you pressed. When it flips to avoid the viewport edge, the origin flips with it.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ 3. choreography */

const ATTESTERS = ["Land registry, Gasabo", "Notary J. Uwimana", "Surveyor K. Nshuti", "Sector office, Kimironko", "Bank of Kigali", "RRA tax clearance", "District land bureau", "Cipher audit"];

export function ChoreographyDemo() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <div className="flex gap-2">
        <button type="button" className={btn} onClick={() => setShow((v) => !v)} aria-expanded={show}>
          {show ? "Hide attestations" : "Show attestations"}
        </button>
      </div>
      <div className="mt-4 min-h-88">
        <AnimatePresence>
          {show && (
            <m.ul variants={container} initial="hidden" animate="shown" exit="gone" className="cx-surface-raised rounded-lg p-2">
              {ATTESTERS.map((a, i) => (
                <m.li key={a} variants={fadeRise("sm")} custom={i} className="flex items-center gap-3 rounded-md px-3 py-2">
                  <Seal state="verified" size="sm" decorative />
                  <span className="text-body-s">{a}</span>
                  <span className="ml-auto font-mono text-mono-s text-fg-tertiary">+{Math.round(staggerDelay(i) * 1000)}ms</span>
                </m.li>
              ))}
            </m.ul>
          )}
        </AnimatePresence>
      </div>
      <Explains>The panel arrives first, then rows follow 30ms apart, capped at six so a long list never makes you wait. Leaving is faster than arriving: 70% of the entry time with an accelerating curve.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ 4. height auto */

export function HeightDemo() {
  const { t } = useCipherMotion();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("1/02/05/03/341");
  const valid = /^\d\/\d{2}\/\d{2}\/\d{2}\/\d{4}$/.test(value);
  const errId = useId();
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="cx-surface-raised rounded-lg">
        <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex min-h-tap w-full items-center justify-between px-4 text-label">
          Technical proof
          <Icon icon={ChevronDown} size="sm" className={`transition-transform duration-base ease-standard ${open ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <m.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1, transition: t(enter("base")) }}
              exit={{ height: 0, opacity: 0, transition: t(exit("base")) }}
              className="overflow-hidden"
            >
              <dl className="grid gap-2 border-t border-line px-4 py-3 font-mono text-mono-s">
                <div className="flex justify-between gap-4"><dt className="text-fg-secondary">Record hash</dt><dd>0x7a3f…e91c</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-fg-secondary">Block</dt><dd>4,812,077</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-fg-secondary">Signed</dt><dd>11 Dec 2026 21:04 CAT</dd></div>
              </dl>
            </m.div>
          )}
        </AnimatePresence>
      </div>
      <div>
        <label htmlFor={`${errId}-in`} className="text-label">Plot number (UPI)</label>
        <input
          id={`${errId}-in`}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-invalid={!valid}
          aria-describedby={!valid ? errId : undefined}
          className="mt-2 h-control w-full rounded-md border border-line bg-inset px-3 font-mono text-mono-m outline-none aria-[invalid=true]:border-danger-line"
        />
        <AnimatePresence initial={false}>
          {!valid && (
            <m.p
              id={errId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1, transition: t(enter("fast")) }}
              exit={{ height: 0, opacity: 0, transition: t(exit("fast")) }}
              className="overflow-hidden text-caption text-danger"
            >
              <span className="block pt-2">Use the format 1/02/05/03/3417. One digit is missing at the end.</span>
            </m.p>
          )}
        </AnimatePresence>
        <p className="mt-2 text-caption text-fg-tertiary">Type a fourth digit at the end to clear the message.</p>
      </div>
      <Explains>Content below slides to make room instead of jumping, so the eye keeps its place. Used by accordions, validation messages and table rows.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ 5. number rolling */

const fmt = new Intl.NumberFormat("en-US");

export function NumberDemo() {
  const [n, setN] = useState(48213);
  const [rwf, setRwf] = useState(18500000);
  return (
    <div>
      <dl className="grid gap-4 md:grid-cols-2">
        <div className="cx-surface-raised rounded-lg p-4">
          <dt className="text-caption text-fg-secondary">Records verified</dt>
          <dd className="mt-2 text-h2" aria-live="polite">
            <NumberRoll value={fmt.format(n)} />
          </dd>
        </div>
        <div className="cx-surface-raised rounded-lg p-4">
          <dt className="text-caption text-fg-secondary">Portfolio value</dt>
          <dd className="mt-2 text-h2" aria-live="polite">
            <NumberRoll value={`RWF ${fmt.format(rwf)}`} />
          </dd>
        </div>
      </dl>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => setN((v) => v + 1 + Math.floor(Math.random() * 40))}>Add verifications</button>
        <button type="button" className={btn} onClick={() => setRwf((v) => Math.max(0, v + Math.round((Math.random() - 0.4) * 4000000)))}>Revalue</button>
      </div>
      <Explains>Each digit rolls to its new value in 360ms. Tabular digits mean the number never changes width, so nothing around it shifts.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ 6. SVG path drawing */

const PARCEL = "M20 70 L64 18 L150 26 L176 92 L118 132 L36 120 Z";

export function PathDemo() {
  const { t } = useCipherMotion();
  const [run, setRun] = useState(0);
  const [progress, setProgress] = useState(0.5);
  const steps = ["Submitted", "Surveyed", "Attested", "Sealed"];
  return (
    <div>
      <div className="grid gap-8 md:grid-cols-3">
        <figure>
          <svg key={`t${run}`} viewBox="0 0 160 168" className="w-full max-w-[200px]" aria-hidden="true">
            <m.path
              d="M16 12 V156"
              stroke="var(--cx-color-line-strong)"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={t({ duration: duration.slow * 2, ease: ease.standard })}
            />
            {steps.map((s, i) => (
              <m.g key={s} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={t(enter("fast", (duration.slow * 2 * i) / 3))}>
                <path d={`M16 ${6 + i * 48} L22 ${12 + i * 48} L16 ${18 + i * 48} L10 ${12 + i * 48} Z`} fill={i === 3 ? "var(--cx-color-accent-fg)" : "var(--cx-color-fg-secondary)"} />
                <text x="32" y={16 + i * 48} fill="var(--cx-color-fg)" style={{ font: "var(--cx-type-caption-size) var(--cx-font-sans)" }}>{s}</text>
              </m.g>
            ))}
          </svg>
          <figcaption className="mt-2 text-caption text-fg-secondary">Timeline: the line draws from the first step to the seal.</figcaption>
        </figure>
        <figure>
          <svg key={`p${run}`} viewBox="0 0 200 150" className="w-full max-w-[240px]" aria-hidden="true">
            <path d="M0 40 L64 18 M150 26 L200 10 M176 92 L200 120 M36 120 L0 150 M118 132 L140 150" stroke="var(--cx-color-line)" strokeWidth="1" fill="none" />
            <m.path
              d={PARCEL}
              fill="var(--cx-color-accent-subtle)"
              stroke="var(--cx-color-accent-fg)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 1 }}
              transition={t({ pathLength: { duration: duration.slow * 2, ease: ease.standard }, fillOpacity: enter("base", duration.slow * 2) })}
            />
          </svg>
          <figcaption className="mt-2 text-caption text-fg-secondary">Parcel: the boundary is traced, then the verified plot fills.</figcaption>
        </figure>
        <figure>
          <SealProgress value={progress} size={96} label="Attestations collected" valueText={`${Math.round(progress * 4)} of 4 attestations`} />
          <input
            type="range"
            min={0}
            max={4}
            step={1}
            value={Math.round(progress * 4)}
            onChange={(e) => setProgress(Number(e.target.value) / 4)}
            aria-label="Attestations collected"
            className="mt-4 w-full max-w-[200px] accent-[var(--cx-color-fg)]"
          />
          <figcaption className="mt-2 text-caption text-fg-secondary">Seal rings as progress: neutral until complete, because progress is not proof.</figcaption>
        </figure>
      </div>
      <div className="mt-4">
        <Replay onClick={() => setRun((n) => n + 1)} />
      </div>
    </div>
  );
}

export { SpotlightDemo } from "./SpotlightDemo";

/* ------------------------------------------------------------------ 8. scroll reveal */

export function ScrollDemo() {
  const items = ["Proof, not promises.", "Every record has an issuer.", "Every issuer signs.", "Every signature can be checked.", "By anyone, on any phone."];
  return (
    <div>
      <div role="region" aria-label="Scroll reveal demo" tabIndex={0} className="h-80 overflow-y-auto rounded-lg border border-line bg-base px-6">
        <p className="py-24 text-center text-caption text-fg-tertiary">Scroll inside this frame</p>
        {items.map((s) => (
          <Reveal key={s} className="py-12">
            <p className="text-h3">{s}</p>
          </Reveal>
        ))}
        <div className="h-24" />
      </div>
      <Explains>Brand register only. Lines arrive as they enter view, driven by the scroll position itself (CSS scroll-driven animations), so scrolling back reverses them. Browsers without them fall back to Motion&apos;s useScroll.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ 9. page transitions */

export function PageTransitionDemo() {
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <Link href="/foundations/shape" className={btn}>Go to Radius and elevation</Link>
        <Link href="/foundations/seal" className={btn}>Go to Cipher Seal</Link>
      </div>
      <Explains>Navigating between docs pages cross-fades the content in 220ms (out at 70%) with the View Transitions API. Browser Back and Forward, browsers without the API, and reduced motion all swap instantly.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ 10. gesture physics */

export function GestureDemo() {
  const { t } = useCipherMotion();
  const [sheet, setSheet] = useState(false);
  const [toasts, setToasts] = useState([1]);
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="relative h-80 overflow-hidden rounded-lg border border-line bg-base">
        <div className="p-4">
          <button type="button" className={btn} onClick={() => setSheet(true)} aria-expanded={sheet}>Open result sheet</button>
          <p className="mt-3 text-caption text-fg-secondary">Drag the sheet down. A quick flick closes it even if it only moved a little.</p>
        </div>
        <AnimatePresence>
          {sheet && (
            <m.div
              role="dialog"
              aria-label="Scan result"
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.9 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 80 || info.velocity.y > 500) setSheet(false);
              }}
              initial={{ y: "100%" }}
              animate={{ y: 0, transition: t(spring.smooth) }}
              exit={{ y: "100%", transition: t(exit("slow")) }}
              className="cx-surface-modal absolute inset-x-0 bottom-0 cursor-grab touch-none rounded-t-xl p-4 active:cursor-grabbing"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line-strong" aria-hidden />
              <div className="flex items-center gap-3">
                <Seal state="verified" size="lg" />
                <div>
                  <p className="text-label">Verified</p>
                  <p className="text-caption text-fg-secondary">Owned by Jean Mukamana since March 2019.</p>
                </div>
              </div>
              <button type="button" className={`${btn} mt-4`} onClick={() => setSheet(false)}>Close</button>
            </m.div>
          )}
        </AnimatePresence>
      </div>
      <div className="relative h-80 overflow-hidden rounded-lg border border-line bg-base p-4">
        <button type="button" className={btn} onClick={() => setToasts((l) => [...l, (l.at(-1) ?? 0) + 1])}>Show a toast</button>
        <p className="mt-3 text-caption text-fg-secondary">Swipe a toast sideways to dismiss it.</p>
        <ul className="absolute inset-x-4 bottom-4 grid gap-2">
          <AnimatePresence initial={false}>
            {toasts.slice(-3).map((n) => (
              <m.li
                key={n}
                layout
                drag="x"
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 100 || Math.abs(info.velocity.x) > 500) setToasts((l) => l.filter((x) => x !== n));
                }}
                initial={{ opacity: 0, y: distance.md }}
                animate={{ opacity: 1, y: 0, transition: t(enter("base")) }}
                exit={{ opacity: 0, transition: t(exit("fast")) }}
                transition={t(spring.smooth)}
                className="cx-surface-overlay flex cursor-grab touch-pan-y items-center gap-3 rounded-lg px-3 py-3 active:cursor-grabbing"
              >
                <Seal state="verified" size="sm" decorative />
                <span className="text-body-s">Record {3410 + n} verified</span>
                <button type="button" aria-label="Dismiss" onClick={() => setToasts((l) => l.filter((x) => x !== n))} className="ml-auto inline-flex min-h-8 min-w-8 items-center justify-center rounded-sm text-fg-tertiary hover:bg-hover">
                  <Icon icon={X} size="sm" />
                </button>
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
      <Explains>Release uses the drag velocity: a fast flick dismisses, a slow nudge springs back. Grabbing mid-animation retargets the spring instead of queueing another animation.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ 11. micro-feedback */

function MiniSwitch({ on }: { on: boolean }) {
  const { t } = useCipherMotion();
  return (
    <span aria-hidden className={`flex h-5 w-8 items-center rounded-full border p-0.5 transition-colors duration-fast ease-standard ${on ? "justify-end border-fg bg-fg" : "justify-start border-line-strong bg-inset"}`}>
      <m.span layout transition={t(spring.snappy)} className={`h-3.5 w-3.5 rounded-full ${on ? "bg-base" : "bg-fg-secondary"}`} />
    </span>
  );
}

export function MicroDemo() {
  const { t } = useCipherMotion();
  const [copied, setCopied] = useState(false);
  const [on, setOn] = useState(true);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText("0x7a3f9c2e41d8b05f6a17e91c");
    } catch {
      /* clipboard can be blocked; the feedback still explains what would have happened */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), MOTION_TOKENS.delayMs.feedback);
  };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={copy} className={`${btn} font-mono`} aria-label={copied ? "Hash copied" : "Copy hash 0x7a3f…e91c"}>
          0x7a3f…e91c
          <span className="relative inline-flex h-4 w-4">
            <AnimatePresence initial={false} mode="popLayout">
              <m.span
                key={copied ? "check" : "copy"}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1, transition: t(enter("fast")) }}
                exit={{ opacity: 0, scale: 0.6, transition: t(exit("fast")) }}
                className={`absolute inset-0 ${copied ? "text-success" : "text-fg-tertiary"}`}
              >
                <Icon icon={copied ? Check : Copy} size="sm" />
              </m.span>
            </AnimatePresence>
          </span>
        </button>
        <span role="status" className="sr-only">{copied ? "Copied" : ""}</span>

        <m.button
          type="button"
          whileTap={{ scale: COMPONENT_NUMBERS.pressScale }}
          transition={t(standard("fast"))}
          className="cx-focus-diamond inline-flex min-h-10 items-center rounded-md bg-accent px-4 text-label text-on-accent hover:bg-accent-hover"
        >
          Verify record
        </m.button>

        <button type="button" role="switch" aria-checked={on} onClick={() => setOn((v) => !v)} className={btn}>
          <MiniSwitch on={on} /> Share with bank
        </button>
      </div>
      <Explains>Copy morphs into a check, so you know the copy worked without a toast. The primary button presses to 98%. The switch thumb follows the snappy spring. Tab to the green button to see the focus ring draw in with diamond corner ticks.</Explains>
    </div>
  );
}

/* ------------------------------------------------------------------ registers and lock-in */

export function NarrativeDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
      <div className="flex items-center gap-6">
        <Seal key={run} state="verified" size={96} animate label="Verified" />
        <m.p
          key={`t${run}`}
          initial={{ opacity: 0, y: distance.md }}
          animate={{ opacity: 1, y: 0 }}
          transition={enter("narrative", duration.slow + duration.base)}
          className="max-w-[28ch] text-h4"
        >
          Verified. Owned by Jean Mukamana since March 2019.
        </m.p>
      </div>
      <Replay onClick={() => setRun((n) => n + 1)} label="Replay the moment of verification" />
    </div>
  );
}

export function usePreviewReduced() {
  return useContext(PreviewCtx);
}
