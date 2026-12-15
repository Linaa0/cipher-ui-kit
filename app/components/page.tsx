import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/docs/Doc";
import { Demo } from "@/components/docs/demos/Demo";
import { StatusBadge } from "@/components/docs/StatusBadge";
import { GROUPS, REGISTRY } from "@/components/docs/registry";

export const metadata: Metadata = { title: "Components" };

const INTRO: Record<(typeof GROUPS)[number], string> = {
  Actions: "Start something.",
  Inputs: "Collect an answer. Every input pairs with Field for its label, hint and error.",
  Navigation: "Move between views and pages.",
  Overlays: "Float above the page. All grow from their trigger and close faster than they open.",
  Display: "Show state and structure.",
  Signature: "Cipher's own: the seal in context, hashes people can compare, and the record card.",
  Flows: "The moment of verification: stepping through, scanning, checking a document, seeing the land.",
  Data: "Finding and following records at scale.",
  Shell: "The frame every Cipher product shares.",
};

export default function ComponentsIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="Components"
        lede="The primitives every Cipher product is built from. Each one works in dark and light, comfortable and compact, with the keyboard and with a screen reader. Every preview below is live."
      />
      {GROUPS.map((g) => (
        <Section key={g} id={g.toLowerCase()} title={g} intro={INTRO[g]}>
          <ul className="grid gap-4 lg:grid-cols-2">
            {REGISTRY.filter((e) => e.group === g).map((e) => (
              <li key={e.slug} className="flex flex-col overflow-hidden rounded-lg border border-line bg-base">
                <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
                  <Link href={`/components/${e.slug}`} className="rounded-sm text-label text-fg hover:underline">
                    {e.name}
                  </Link>
                  <StatusBadge status={e.status} />
                </div>
                <div className="cx-gridlines flex min-h-36 flex-1 items-center p-5">
                  <div className="min-w-0 flex-1">
                    <Demo group={e.demo} slug={e.slug} />
                  </div>
                </div>
                <p className="border-t border-line px-4 py-2.5 text-caption text-fg-secondary">{e.summary}</p>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
