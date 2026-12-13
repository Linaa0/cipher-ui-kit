import type { Metadata } from "next";
import { PageHeader, Section, Specimen, Rules, Rule } from "@/components/docs/Doc";
import { DurationDemo, LockInDemo } from "@/components/docs/MotionDemos";
import { tokensUnder } from "@/lib/tokens";

export const metadata: Metadata = { title: "Motion" };

function Curve({ points, name, note }: { points: number[]; name: string; note: string }) {
  const [x1, y1, x2, y2] = points;
  const S = 120;
  const P = (x: number, y: number) => `${8 + x * S} ${8 + (1 - y) * S}`;
  return (
    <figure className="rounded-lg border border-line bg-raised p-4">
      <svg viewBox={`0 0 ${S + 16} ${S + 40}`} className="w-full max-w-[220px] text-fg" aria-hidden="true">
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

export default function MotionPage() {
  const easings = tokensUnder("motion.easing");
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Motion"
        lede="Fast and purposeful. Motion explains a change of state and then gets out of the way. One signature moment: the seal locking into Verified."
      />
      <Section id="signature" title="Seal lock-in" intro="Rings settle from the outside in, then the core turns a quarter and locks. 580ms in total. It plays once, only when a record becomes Verified.">
        <Specimen label="Signature animation">
          <LockInDemo />
        </Specimen>
      </Section>
      <Section id="durations" title="Durations" intro="Four tokens. Nothing in the interface takes longer than 360ms.">
        <DurationDemo />
      </Section>
      <Section id="easing" title="Easing" intro="Two curves. Standard for everything. Lock only for the seal.">
        <div className="grid gap-4 md:grid-cols-2">
          {easings.map(([k, t]) => (
            <Curve key={k} name={k.split(".").pop()!} points={t.value as number[]} note={t.description ?? ""} />
          ))}
        </div>
      </Section>
      <Section id="reduced" title="Reduced motion" intro="Respected everywhere, with no opt-out.">
        <Rules>
          <Rule kind="do">With prefers-reduced-motion, show the end state immediately. The Verified seal appears already locked.</Rule>
          <Rule kind="do">Animate opacity and transform only, so low-end Android phones stay smooth.</Rule>
          <Rule kind="dont">Loop animations except loaders, bounce anything, or animate layout on page load.</Rule>
        </Rules>
      </Section>
    </>
  );
}
