import type { Metadata } from "next";
import { PageHeader, Section, Specimen, Rules, Rule, Code, ScrollX } from "@/components/docs/Doc";
import { DurationDemo, LockInDemo } from "@/components/docs/MotionDemos";
import {
  ReducedPreview,
  SharedLayoutDemo,
  OriginDemo,
  ChoreographyDemo,
  HeightDemo,
  NumberDemo,
  PathDemo,
  SpotlightDemo,
  ScrollDemo,
  PageTransitionDemo,
  GestureDemo,
  MicroDemo,
  NarrativeDemo,
} from "@/components/docs/MotionLab";
import { tokensUnder, TOKENS } from "@/lib/tokens";

export const metadata: Metadata = { title: "Motion" };

function Curve({ points, name, note }: { points: number[]; name: string; note: string }) {
  const [x1, y1, x2, y2] = points;
  const S = 120;
  const P = (x: number, y: number) => `${8 + x * S} ${8 + (1 - y) * S}`;
  return (
    <figure className="rounded-lg border border-line bg-raised p-4">
      <svg viewBox={`-8 -16 ${S + 32} ${S + 48}`} className="w-full max-w-[220px] text-fg" aria-hidden="true">
        <rect x="8" y="8" width={S} height={S} fill="none" stroke="var(--cx-color-line)" />
        <path d={`M${P(0, 0)} L${P(x1, y1)}`} stroke="var(--cx-color-fg-tertiary)" strokeDasharray="2 3" />
        <path d={`M${P(1, 1)} L${P(x2, y2)}`} stroke="var(--cx-color-fg-tertiary)" strokeDasharray="2 3" />
        <path d={`M${P(0, 0)} C${P(x1, y1)} ${P(x2, y2)} ${P(1, 1)}`} fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <figcaption className="mt-3">
        <span className="block font-mono text-mono-s">{name}</span>
        <span className="block font-mono text-mono-s text-fg-tertiary">cubic-bezier({points.join(", ")})</span>
        <span className="mt-1 block text-caption text-fg-secondary">{note}</span>
      </figcaption>
    </figure>
  );
}

/** Plots a spring's displacement over time, integrated numerically from its token values. */
function SpringCurve({ name, k, c, mass, note }: { name: string; k: number; c: number; mass: number; note: string }) {
  const W = 200;
  const H = 100;
  const pts: string[] = [];
  let x = 0;
  let v = 0;
  const dt = 1 / 600;
  let settle = 0;
  for (let i = 0; i <= 600; i++) {
    const a = (-k * (x - 1) - c * v) / mass;
    v += a * dt;
    x += v * dt;
    if (i % 6 === 0) pts.push(`${(i / 600) * W},${H - x * (H - 12)}`);
    if (!settle && Math.abs(1 - x) < 0.005 && Math.abs(v) < 0.05) settle = i * dt;
  }
  const zeta = c / (2 * Math.sqrt(k * mass));
  return (
    <figure className="rounded-lg border border-line bg-raised p-4">
      <svg viewBox={`0 0 ${W} ${H + 4}`} className="w-full text-fg" aria-hidden="true">
        <path d={`M0 12 H${W}`} stroke="var(--cx-color-line)" strokeDasharray="2 3" />
        <polyline points={pts.join(" ")} fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <figcaption className="mt-3">
        <span className="block font-mono text-mono-s">spring.{name}</span>
        <span className="block font-mono text-mono-s text-fg-tertiary">
          stiffness {k} · damping {c} · mass {mass}
        </span>
        <span className="block font-mono text-mono-s text-fg-tertiary">
          damping ratio {zeta.toFixed(2)} · settles ≈{Math.round(settle * 1000)}ms
        </span>
        <span className="mt-1 block text-caption text-fg-secondary">{note}</span>
      </figcaption>
    </figure>
  );
}

const TECHNIQUES: { id: string; n: string; title: string; spec: string; intro: string; Demo: () => React.ReactNode }[] = [
  { id: "shared-layout", n: "01", title: "Shared layout", spec: "spring.snappy (tabs), spring.smooth (cards)", intro: "One object, two places. Tab indicators, a card growing into its detail, a record moving into a list.", Demo: SharedLayoutDemo },
  { id: "origin", n: "02", title: "Origin-aware popovers", spec: "fast in, 70% out · scale 0.96 → 1 · 8px offset", intro: "Popovers, menus and tooltips grow out of the edge that faces their trigger.", Demo: OriginDemo },
  { id: "choreography", n: "03", title: "Enter and exit", spec: "container fast, children base · stagger 30ms, max 6 · exit 70%", intro: "Containers arrive first, children follow. Exits are faster than entries.", Demo: ChoreographyDemo },
  { id: "height", n: "04", title: "Height auto", spec: "base enter / exit · opacity with height", intro: "Accordions, validation messages and table rows grow and shrink instead of jumping.", Demo: HeightDemo },
  { id: "numbers", n: "05", title: "Number rolling", spec: "slow · standard · transform only", intro: "Tickers roll digit by digit on tabular figures, so nothing shifts.", Demo: NumberDemo },
  { id: "paths", n: "06", title: "Path drawing", spec: "slow × 2 · standard · stroke-dashoffset", intro: "Timelines, parcel outlines and the seal rings draw themselves to show sequence.", Demo: PathDemo },
  { id: "spotlight", n: "07", title: "Pointer spotlight", spec: "base fade · rAF-driven CSS variables", intro: "Border light that follows the mouse on interactive cards. Malachite only on verified content.", Demo: SpotlightDemo },
  { id: "scroll", n: "08", title: "Scroll-linked reveals", spec: "scroll-driven · brand register only", intro: "Content arrives as it scrolls into view, tied to scroll position so it reverses.", Demo: ScrollDemo },
  { id: "pages", n: "09", title: "Page transitions", spec: "base cross-fade, old page at 70% · View Transitions API", intro: "A quiet cross-fade between pages, where the browser supports it.", Demo: PageTransitionDemo },
  { id: "gestures", n: "10", title: "Gesture physics", spec: "spring.smooth · release on 80px or 500px/s", intro: "Sheets and toasts follow the finger and release with its velocity.", Demo: GestureDemo },
  { id: "micro", n: "11", title: "Micro-feedback", spec: "fast · press 0.98 · spring.snappy", intro: "Copy to check, press scale, switch thumb, focus ring drawing in.", Demo: MicroDemo },
];

export default function MotionPage() {
  const easings = tokensUnder("motion.easing");
  const springs = tokensUnder("motion.spring");
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Motion"
        lede="Fast and purposeful. Every animation answers one question: what changed? Two registers keep the product calm and leave room for one signature moment, the seal locking into Verified."
      />
      <ReducedPreview>
        <Section id="registers" title="Two registers" intro="Pick the register before picking a duration.">
          <ScrollX label="Motion registers">
            <table className="w-full min-w-[560px] border-t border-line text-left text-body-s">
              <thead>
                <tr className="border-b border-line text-caption text-fg-tertiary">
                  <th scope="col" className="py-2 pr-4 font-normal">Register</th>
                  <th scope="col" className="py-2 pr-4 font-normal">Where</th>
                  <th scope="col" className="py-2 pr-4 font-normal">Durations</th>
                  <th scope="col" className="py-2 font-normal">Properties</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line-subtle align-top">
                  <th scope="row" className="py-3 pr-4 text-label">Product</th>
                  <td className="py-3 pr-4 text-fg-secondary">All app UI: Land, Capital, Permit, admin, docs</td>
                  <td className="py-3 pr-4 font-mono text-mono-s">80 · 140 · 220 · 360ms</td>
                  <td className="py-3 text-fg-secondary">Opacity and transform. Springs for drag, layout and sheets.</td>
                </tr>
                <tr className="border-b border-line-subtle align-top">
                  <th scope="row" className="py-3 pr-4 text-label">Brand</th>
                  <td className="py-3 pr-4 text-fg-secondary">Marketing pages, onboarding, the moment a record becomes Verified</td>
                  <td className="py-3 pr-4 font-mono text-mono-s">up to 700ms (narrative)</td>
                  <td className="py-3 text-fg-secondary">Orchestrated sequences, scroll-linked reveals. Still opacity and transform.</td>
                </tr>
              </tbody>
            </table>
          </ScrollX>
          <div className="mt-6">
            <Specimen label="Brand register · the moment of verification">
              <NarrativeDemo />
            </Specimen>
          </div>
        </Section>

        <Section id="signature" title="Seal lock-in" intro="Rings settle from the outside in, then the core turns a quarter and locks. 580ms in total. It plays once, only when a record becomes Verified.">
          <Specimen label="Signature animation">
            <LockInDemo />
          </Specimen>
        </Section>

        <Section id="durations" title="Durations" intro={<>Four product tokens, nothing over 360ms. <Code>narrative</Code> (700ms) exists for the brand register only.</>}>
          <DurationDemo />
        </Section>

        <Section id="easing" title="Easing" intro="Four curves. Standard for things that change in place. Enter decelerates into view, exit accelerates out. Lock is the seal's, and nowhere else.">
          <div className="grid gap-4 md:grid-cols-2">
            {easings.map(([k, t]) => (
              <Curve key={k} name={k.split(".").pop()!} points={t.value as number[]} note={t.description ?? ""} />
            ))}
          </div>
        </Section>

        <Section id="springs" title="Springs" intro="For things a finger or a layout change moves. All at or near critical damping, so they settle without a bounce. Plotted from the token values.">
          <div className="grid gap-4 md:grid-cols-3">
            {springs.map(([k, t]) => {
              const v = t.value as { stiffness: number; damping: number; mass: number };
              return <SpringCurve key={k} name={k.split(".").pop()!} k={v.stiffness} c={v.damping} mass={v.mass} note={t.description ?? ""} />;
            })}
          </div>
        </Section>

        <Section id="choreo-tokens" title="Stagger and distance" intro="How far things travel and how lists unfold.">
          <ul className="grid border-t border-line md:grid-cols-2">
            {[
              ["motion.stagger.list", "30ms", TOKENS["motion.stagger.list"].description],
              ["motion.stagger.max", "6", TOKENS["motion.stagger.max"].description],
              ["motion.distance.sm", "4px", TOKENS["motion.distance.sm"].description],
              ["motion.distance.md", "8px", TOKENS["motion.distance.md"].description],
              ["motion.exit-ratio", "0.7", TOKENS["motion.exit-ratio"].description],
            ].map(([name, v, d]) => (
              <li key={name} className="border-b border-line-subtle py-3 md:pr-6">
                <span className="font-mono text-mono-s">
                  {name} <span className="text-fg-tertiary">{v}</span>
                </span>
                <span className="mt-1 block text-caption text-fg-secondary">{d}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-body-s text-fg-secondary">
            In code: <Code>{`import { enter, exit, spring, fadeRise } from "@/components/motion/presets"`}</Code>. In CSS:{" "}
            <Code>var(--cx-ease-enter)</Code>, <Code>var(--cx-distance-sm)</Code>.
          </p>
        </Section>

        {TECHNIQUES.map(({ id, n, title, spec, intro, Demo }) => (
          <Section key={id} id={id} title={`${n} ${title}`} intro={<>{intro}<span className="mt-2 block font-mono text-mono-s text-fg-tertiary">{spec}</span></>}>
            <Specimen label={title}>
              <Demo />
            </Specimen>
          </Section>
        ))}

        <Section id="reduced" title="Reduced motion" intro="Respected everywhere, with no opt-out. Use the Preview switch at the top of this page to see every demo the reduced way.">
          <Rules>
            <Rule kind="do">With prefers-reduced-motion, swap movement for a short fade or show the end state. The Verified seal appears already locked.</Rule>
            <Rule kind="do">Animate through <Code>m.*</Code> elements inside <Code>MotionProvider</Code>, or read <Code>useCipherMotion()</Code>. Both apply reduced motion for you.</Rule>
            <Rule kind="do">Respect prefers-reduced-transparency too: glass turns solid.</Rule>
          </Rules>
        </Section>

        <Section id="rules" title="Rules">
          <Rules>
            <Rule kind="do">Ask what changed. If an animation does not show a change, a source or a proof, remove it.</Rule>
            <Rule kind="do">Animate opacity and transform only. Set will-change only while an animation runs.</Rule>
            <Rule kind="do">Let a user action retarget a running animation. Springs and Motion do this; never queue.</Rule>
            <Rule kind="do">Keep exits faster than entries: 70% of the entry duration, on the exit curve.</Rule>
            <Rule kind="dont">Animate anything on first paint of an app page, or loop anything except loaders and the live indicator.</Rule>
            <Rule kind="dont">Use the brand register (over 360ms, scroll stories) inside product screens.</Rule>
            <Rule kind="dont">Bounce. The only overshoot in the system is the seal&apos;s lock curve.</Rule>
          </Rules>
        </Section>
      </ReducedPreview>
    </>
  );
}
