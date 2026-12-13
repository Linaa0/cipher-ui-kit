import type { Metadata } from "next";
import { PageHeader, Section, Specimen, Code, ScrollX } from "@/components/docs/Doc";
import { tokensUnder, TOKENS, px } from "@/lib/tokens";

export const metadata: Metadata = { title: "Spacing and layout" };

const BREAKPOINTS = [
  ["sm", "360", "4", "16", "16", "Phones. The floor. Every flow must work here."],
  ["md", "768", "8", "24", "32", "Tablets, small laptops."],
  ["lg", "1024", "12", "24", "48", "Laptops. Sidebar appears."],
  ["xl", "1440", "12", "32", "64", "Desktop. Content max width 1440."],
  ["2xl", "1920", "12", "32", "auto", "Wide monitors. Content centers, data views may stretch."],
];

const ROWS = [
  ["Gasabo", "1/02/05/03/3417", "Jean Mukamana", "RWF 18,500,000"],
  ["Musanze", "4/03/09/01/0882", "Eric Habimana", "RWF 9,200,000"],
  ["Huye", "2/08/04/02/1204", "Aline Uwase", "RWF 6,750,000"],
];

export default function LayoutPage() {
  const space = tokensUnder("space").sort((a, b) => (a[1].value as { value: number }).value - (b[1].value as { value: number }).value);
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Spacing and layout"
        lede="A 4px base, a 12 column grid and two densities. Marketing breathes. Apps get to the point."
      />
      <Section id="spacing" title="Spacing scale" intro={<>Tailwind uses the 4px base directly: <Code>p-4</Code> is 16px, <Code>gap-6</Code> is 24px.</>}>
        <ol className="border-t border-line">
          {space.map(([k, t]) => {
            const name = k.split(".").pop()!.replace("_", ".");
            const v = (t.value as { value: number }).value;
            return (
              <li key={k} className="grid grid-cols-[64px_64px_1fr] items-center gap-4 border-b border-line-subtle py-2">
                <span className="font-mono text-mono-s">{name}</span>
                <span className="font-mono text-mono-s text-fg-tertiary">{v}px</span>
                <span className="h-3 rounded-sm bg-fg-tertiary" style={{ width: v }} aria-hidden />
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="grid" title="Grid" intro="12 columns at 1024 and up, 8 on tablets, 4 on phones. Edges align to columns, not to whatever looks close.">
        <Specimen label="12 columns · 24px gutter" grid={false}>
          <div className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 lg:grid-cols-12">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`h-32 rounded-sm border border-dashed border-line-strong bg-hover ${i >= 4 ? "hidden md:block" : ""} ${i >= 8 ? "md:hidden lg:block" : ""}`}
              />
            ))}
            <div className="col-span-4 rounded-sm border border-line bg-raised p-4 text-body-s md:col-span-5">
              <span className="font-mono text-mono-s text-fg-tertiary">col-span-5</span>
              <p className="mt-1">Record summary</p>
            </div>
            <div className="col-span-4 rounded-sm border border-line bg-raised p-4 text-body-s md:col-span-3 lg:col-span-7">
              <span className="font-mono text-mono-s text-fg-tertiary">col-span-7</span>
              <p className="mt-1">Ownership timeline</p>
            </div>
          </div>
        </Specimen>
        <ScrollX label="Breakpoints" className="mt-6">
          <table className="w-full min-w-[600px] border-collapse text-body-s">
            <caption className="sr-only">Breakpoints</caption>
            <thead>
              <tr className="border-b border-line text-left text-caption text-fg-tertiary">
                {["Name", "Min width", "Columns", "Gutter", "Margin", "Use"].map((h) => (
                  <th key={h} scope="col" className="py-2 pr-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BREAKPOINTS.map((r) => (
                <tr key={r[0]} className="border-b border-line-subtle">
                  {r.map((c, i) => (
                    <td key={i} className={`py-2 pr-4 ${i < 5 ? "font-mono text-mono-s" : "text-fg-secondary"}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollX>
      </Section>

      <Section
        id="density"
        title="Density"
        intro={<>Comfortable is the default and the only option for public and mobile flows. Compact is for finance and audit tools on desktop. Switch it in the sidebar, or set <Code>data-density</Code> on any container.</>}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          {(["comfortable", "compact"] as const).map((d) => (
            <figure key={d} data-density={d} className="overflow-hidden rounded-lg border border-line">
              <figcaption className="flex items-center justify-between border-b border-line bg-raised px-4 py-2.5">
                <span className="eyebrow text-overline text-fg-tertiary">{d}</span>
                <span className="font-mono text-mono-s text-fg-tertiary">
                  control {px(TOKENS[`density.${d}.control`].value)} · row {px(TOKENS[`density.${d}.row`].value)}
                </span>
              </figcaption>
              <table className="w-full border-collapse text-body-s">
                <caption className="sr-only">Sample records, {d} density</caption>
                <thead>
                  <tr className="h-row border-b border-line text-left text-caption text-fg-tertiary">
                    <th scope="col" className="px-4 font-normal">District</th>
                    <th scope="col" className="px-4 font-normal">Owner</th>
                    <th scope="col" className="px-4 text-right font-normal">Last sale</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r[1]} className="h-row border-b border-line-subtle last:border-0">
                      <td className="px-4">{r[0]}</td>
                      <td className="px-4">{r[2]}</td>
                      <td className="tabular px-4 text-right">{r[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </figure>
          ))}
        </div>
      </Section>
    </>
  );
}
