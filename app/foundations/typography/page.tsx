import type { Metadata } from "next";
import { PageHeader, Section, Rules, Rule, Code } from "@/components/docs/Doc";
import { tokensUnder } from "@/lib/tokens";

export const metadata: Metadata = { title: "Typography" };

const SAMPLES: Record<string, string> = {
  "display-xl": "Proof, not promises.",
  display: "Know who owns the land.",
  h1: "Plot 1/02/05/03/3417",
  h2: "Ownership history",
  h3: "Solar installation, Nyagatare",
  h4: "Due diligence checklist",
  "body-l": "Check who truly owns a plot in Rwanda before you pay for it.",
  "body-m": "Jean Mukamana has owned this plot since 14 March 2019. There are no open disputes on the record.",
  "body-s": "The permission was signed by Kigali Office Supplies Ltd and expires on 31 December 2026.",
  label: "District",
  caption: "Checked 11 Dec 2026, 21:04 CAT",
  overline: "Cipher Land record",
  "mono-m": "0x7f3a9b02c4e1d8a55e19c21",
  "mono-s": "UPI 1/02/05/03/3417 · Block 4,812,077",
};

type TypeValue = {
  fontFamily: string;
  fontSize: { value: number };
  lineHeight: number;
  fontWeight: number;
  letterSpacing: { value: number };
};

export default function TypographyPage() {
  const scale = tokensUnder("type");
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Typography"
        lede={
          <>
            Two families and no more. Geist carries the interface and the headlines. Geist Mono carries anything a person might
            need to check character by character: hashes, IDs, plot numbers and amounts.
          </>
        }
      />
      <Section id="families" title="Families" intro="Both are open source (SIL OFL) and ship with the app, so nothing loads from a third party on slow connections.">
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          <div className="bg-raised p-6">
            <p className="font-mono text-mono-s text-fg-tertiary">Geist · 400, 500, 600</p>
            <p className="mt-6 text-display">Aa</p>
            <p className="mt-4 text-body-m text-fg-secondary">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</p>
          </div>
          <div className="bg-raised p-6">
            <p className="font-mono text-mono-s text-fg-tertiary">Geist Mono · 400, 500</p>
            <p className="mt-6 font-mono text-display tracking-normal">0x</p>
            <p className="mt-4 font-mono text-mono-m text-fg-secondary">ABCDEF abcdef 0123456789 RWF 18,500,000.00</p>
          </div>
        </div>
      </Section>

      <Section id="scale" title="Type scale" intro={<>Use the token, never a raw size. In Tailwind: <Code>text-h2</Code>, <Code>text-body-s</Code>. Display sizes step down one level below 768px.</>}>
        <ol className="border-t border-line">
          {scale.map(([k, t]) => {
            const name = k.split(".").pop()!;
            const v = t.value as TypeValue;
            const mono = v.fontFamily.includes("mono");
            return (
              <li key={k} className="grid gap-3 border-b border-line py-5 md:grid-cols-[180px_1fr] md:gap-6">
                <div className="font-mono text-mono-s text-fg-tertiary">
                  <span className="block text-fg">{name}</span>
                  <span className="block">
                    {v.fontSize.value}/{Math.round(v.fontSize.value * v.lineHeight)} · {v.fontWeight}
                  </span>
                  <span className="block">{v.letterSpacing.value === 0 ? "0" : `${v.letterSpacing.value}em`}</span>
                </div>
                <p
                  className={[mono ? "font-mono" : "", name === "overline" ? "eyebrow" : "", "min-w-0 break-words"].join(" ")}
                  style={{
                    fontSize: `var(--cx-type-${name}-size)`,
                    lineHeight: `var(--cx-type-${name}-line-height)`,
                    fontWeight: `var(--cx-type-${name}-weight)`,
                    letterSpacing: `var(--cx-type-${name}-tracking)`,
                  }}
                >
                  {SAMPLES[name]}
                </p>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="numbers" title="Numbers" intro="Tabular figures everywhere money or data appears, so columns line up and amounts can be compared at a glance.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-raised p-5">
            <p className="eyebrow mb-3 text-overline text-fg-tertiary">Tabular (use this)</p>
            <ul className="tabular text-right text-body-m">
              <li>RWF 18,500,000</li>
              <li>RWF 1,120,450</li>
              <li>RWF 711,000</li>
            </ul>
          </div>
          <div className="rounded-lg border border-line bg-raised p-5">
            <p className="eyebrow mb-3 text-overline text-fg-tertiary">Proportional (avoid in data)</p>
            <ul className="text-right text-body-m [font-variant-numeric:proportional-nums]">
              <li>RWF 18,500,000</li>
              <li>RWF 1,120,450</li>
              <li>RWF 711,000</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="languages" title="Three languages" intro="Layouts are tested with French and Kinyarwanda, which often run 30 to 40% longer than English.">
        <dl className="border-t border-line">
          {[
            ["EN", "Verified. Owned by Jean Mukamana since March 2019."],
            ["RW", "Byemejwe. Nyirabwo ni Jean Mukamana kuva muri Werurwe 2019."],
            ["FR", "Vérifié. Propriété de Jean Mukamana depuis mars 2019."],
          ].map(([lang, text]) => (
            <div key={lang} className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-4">
              <dt className="font-mono text-mono-s text-fg-tertiary">{lang}</dt>
              <dd className="text-h4" lang={lang === "RW" ? "rw" : lang.toLowerCase()}>
                {text}
              </dd>
            </div>
          ))}
        </dl>
        <Rules>
          <Rule kind="do">Let labels wrap to two lines. Buttons grow in height before they truncate.</Rule>
          <Rule kind="do">Write in sentence case. Use the eyebrow style for small section labels.</Rule>
          <Rule kind="dont">Set body text below 14px, or in all caps, or wider than 72 characters.</Rule>
          <Rule kind="dont">Use a third family, italics for emphasis in the interface, or weights above 600.</Rule>
        </Rules>
      </Section>
    </>
  );
}
