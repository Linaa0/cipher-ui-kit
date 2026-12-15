import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/docs/Doc";
import { PatternView } from "@/components/patterns/PatternView";

export const metadata: Metadata = { title: "Patterns" };

type Rule = [title: string, body: string];
const PATTERNS: { id: string; title: string; intro: string; rules: Rule[] }[] = [
  {
    id: "forms",
    title: "Forms",
    intro: "Ask for the least, say why, and check at the moment it helps.",
    rules: [
      ["Check on submit, then as they fix", "Don't flag a field while someone is still typing it. After a failed submit, clear each error the moment it is fixed."],
      ["Summarise, then point", "Several errors get a summary at the top that takes focus and links to each field. One error needs only the field."],
      ["Errors say how to fix it", "“A national ID has 16 digits” beats “Invalid ID”. Keep the hint visible under the error."],
      ["Keep what they typed", "Never clear a form after an error. Keep the button's width while it loads."],
    ],
  },
  {
    id: "empty",
    title: "Empty states",
    intro: "Empty is a starting point. Say why it's empty and offer one way forward.",
    rules: [
      ["Name the reason", "First use, no results, nothing new and no access are different states with different words."],
      ["One action", "The most likely next step. No action when there's nothing to do."],
      ["Imigongo, not stock art", "Motifs come from the pattern library, drawn in the product tint, never the accent."],
    ],
  },
  {
    id: "loading",
    title: "Loading",
    intro: "Show the shape of what's coming, and say what Cipher is checking.",
    rules: [
      ["Nothing for the first 300ms", "Most answers arrive before a loader would be read. Show a skeleton after that."],
      ["Skeletons match the layout", "Same sizes as the content they stand in for, so nothing jumps when it arrives. The lattice shimmer stops under reduced motion."],
      ["The seal loader means checking", "Use it only while a record is being verified, with words that say so."],
    ],
  },
  {
    id: "errors",
    title: "Errors",
    intro: "Say what happened, what is safe, and what to do next.",
    rules: [
      ["Closest place to the problem", "Field errors on the field, section errors on the section, page errors only when nothing works."],
      ["Say what's kept", "“Your filters are kept” turns a failure into a pause."],
      ["Disputed is not an error", "A disputed record is a true answer. Show it with its seal and the next step, not a red banner."],
    ],
  },
  {
    id: "notifications",
    title: "Notifications",
    intro: "Toasts for what just happened, notices for what stays true, the feed for history.",
    rules: [
      ["Toast: confirm an action", "Short, after something the person did. Verification events carry the seal. Offer undo where it exists."],
      ["Notice: a lasting condition", "Offline, missing documents, a new feature. Dismissable unless it blocks the task."],
      ["Live means live", "The pulsing accent dot is for data updating right now, nothing else."],
    ],
  },
];

export default function PatternsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="Patterns"
        lede="How the components work together in the moments every product has: asking, waiting, nothing to show, things going wrong, and telling people what happened. Every example is live."
      />
      {PATTERNS.map((p) => (
        <Section key={p.id} id={p.id} title={p.title} intro={p.intro}>
          <div className="grid gap-8">
            <div className="cx-gridlines rounded-lg border border-line bg-base p-5 md:p-8">
              <PatternView id={p.id} />
            </div>
            <dl className="grid gap-x-8 gap-y-5 md:grid-cols-2">
              {p.rules.map(([t, b]) => (
                <div key={t}>
                  <dt className="text-label text-fg">{t}</dt>
                  <dd className="mt-1 text-body-s text-fg-secondary">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>
      ))}
    </>
  );
}
