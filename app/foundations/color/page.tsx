import type { Metadata } from "next";
import { PageHeader, Section, Rules, Rule, Code, ThemePair, ScrollX } from "@/components/docs/Doc";
import { TOKENS, COLOR_NAMES, tokensUnder, themeColor } from "@/lib/tokens";
import { contrast, grade } from "@/lib/contrast";
import { Seal } from "@/components/seal/Seal";

export const metadata: Metadata = { title: "Color" };

const RAMPS = [
  ["neutral", "Warm neutral", "Near-black and off-white, never pure. 17 steps from 0 to 1000."],
  ["malachite", "Malachite (accent)", "Verified, primary action, live. Nothing else."],
  ["leaf", "Leaf (success)", "Completed actions. Kept yellower than the accent so the two never read as one."],
  ["amber", "Amber (warning)", "Needs attention, not broken."],
  ["clay", "Clay (danger)", "Revoked, failed, outside permission."],
  ["lake", "Lake (info)", "Pending and neutral information."],
] as const;

const PAIRS: { fg: string; bg: string; use: string }[] = [
  { fg: "fg", bg: "base", use: "Body text" },
  { fg: "fg", bg: "raised", use: "Text on cards" },
  { fg: "fg", bg: "modal", use: "Text in dialogs" },
  { fg: "fg-secondary", bg: "base", use: "Secondary text" },
  { fg: "fg-secondary", bg: "raised", use: "Secondary on cards" },
  { fg: "fg-tertiary", bg: "base", use: "Tertiary, placeholders" },
  { fg: "fg-tertiary", bg: "raised", use: "Tertiary on cards" },
  { fg: "accent-fg", bg: "base", use: "Verified text, links" },
  { fg: "accent-fg", bg: "raised", use: "Verified on cards" },
  { fg: "on-accent", bg: "accent", use: "Primary button label" },
  { fg: "on-accent", bg: "accent-hover", use: "Primary button, hover" },
  { fg: "success", bg: "base", use: "Success text" },
  { fg: "warning", bg: "base", use: "Warning text" },
  { fg: "danger", bg: "base", use: "Danger text" },
  { fg: "on-danger", bg: "danger-fill", use: "Destructive button label" },
  { fg: "info", bg: "base", use: "Info and pending" },
  { fg: "success", bg: "success-subtle", use: "Success badge" },
  { fg: "warning", bg: "warning-subtle", use: "Warning badge" },
  { fg: "danger", bg: "danger-subtle", use: "Danger badge" },
  { fg: "info", bg: "info-subtle", use: "Info badge" },
  { fg: "accent-fg", bg: "accent-subtle", use: "Verified badge" },
];

function Ramp({ name }: { name: string }) {
  const steps = tokensUnder(`color.primitive.${name}`);
  return (
    <ol className="grid grid-cols-4 overflow-hidden rounded-md border border-line bg-line gap-px md:grid-cols-6 lg:grid-cols-[repeat(auto-fit,minmax(56px,1fr))]">
      {steps.map(([k, t]) => {
        const hex = t.value as string;
        const step = k.split(".").pop();
        return (
          <li key={k} className="flex flex-col bg-raised">
            <span className="h-16" style={{ background: hex }} aria-hidden />
            <span className="px-2 pb-2 pt-1.5">
              <span className="block font-mono text-mono-s">{step}</span>
              <span className="block font-mono text-mono-s text-fg-tertiary">{hex.slice(1)}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function ContrastTable({ theme }: { theme: "dark" | "light" }) {
  return (
    <ScrollX label={`Contrast table, ${theme}`}>
      <table className="w-full min-w-[520px] border-collapse text-body-s">
        <caption className="sr-only">Contrast ratios, {theme} theme</caption>
        <thead>
          <tr className="border-b border-line text-left text-caption text-fg-tertiary">
            <th scope="col" className="py-2 pr-3 font-normal">Sample</th>
            <th scope="col" className="py-2 pr-3 font-normal">Text token</th>
            <th scope="col" className="py-2 pr-3 font-normal">On</th>
            <th scope="col" className="py-2 pr-3 text-right font-normal">Ratio</th>
            <th scope="col" className="py-2 text-right font-normal">WCAG</th>
          </tr>
        </thead>
        <tbody>
          {PAIRS.map((p) => {
            const fg = themeColor(theme, p.fg);
            const bg = themeColor(theme, p.bg);
            const r = contrast(fg, bg);
            return (
              <tr key={p.fg + p.bg} className="border-b border-line-subtle">
                <td className="py-2 pr-3">
                  <span
                    className="inline-flex h-7 min-w-24 items-center rounded-sm px-2 text-label"
                    style={{ background: bg, color: fg, boxShadow: `inset 0 0 0 1px ${themeColor(theme, "line")}` }}
                  >
                    {p.use}
                  </span>
                </td>
                <td className="py-2 pr-3 font-mono text-mono-s">{p.fg}</td>
                <td className="py-2 pr-3 font-mono text-mono-s text-fg-secondary">{p.bg}</td>
                <td className="py-2 pr-3 text-right font-mono text-mono-s">{r.toFixed(2)}:1</td>
                <td className={`py-2 text-right font-mono text-mono-s ${r >= 4.5 ? "text-fg" : "text-danger"}`}>{grade(r)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </ScrollX>
  );
}

function SemanticTable() {
  const rows = Object.entries(COLOR_NAMES);
  return (
    <ScrollX label="Semantic tokens">
      <table className="w-full min-w-[640px] border-collapse text-body-s">
        <caption className="sr-only">Semantic color tokens</caption>
        <thead>
          <tr className="border-b border-line text-left text-caption text-fg-tertiary">
            <th scope="col" className="py-2 pr-3 font-normal">Token</th>
            <th scope="col" className="py-2 pr-3 font-normal">Tailwind</th>
            <th scope="col" className="py-2 pr-3 font-normal">Dark</th>
            <th scope="col" className="py-2 font-normal">Light</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([path, name]) => {
            const d = TOKENS[`color.dark.${path}`];
            const l = TOKENS[`color.light.${path}`];
            return (
              <tr key={path} className="border-b border-line-subtle align-top">
                <td className="py-2 pr-3">
                  <span className="font-mono text-mono-s">{path}</span>
                  {d.description && <span className="block text-caption text-fg-tertiary">{d.description}</span>}
                </td>
                <td className="py-2 pr-3 font-mono text-mono-s text-fg-secondary">{name}</td>
                {[d, l].map((t, i) => (
                  <td key={i} className="py-2 pr-3">
                    <span className="inline-flex items-center gap-2 font-mono text-mono-s text-fg-secondary">
                      <span className="h-4 w-4 flex-none rounded-sm border border-line" style={{ background: t.value as string }} />
                      {t.ref?.replace("{color.primitive.", "").replace("}", "")}
                    </span>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </ScrollX>
  );
}

export default function ColorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Color"
        lede={
          <>
            Warm neutrals do almost all of the work. Malachite appears only where something is verified, where the main action is,
            or where something is live. Every text pair below is measured, not eyeballed.
          </>
        }
      />
      <Section id="ramps" title="Ramps" intro="Primitive colors. Products never use these directly; they use the semantic tokens further down.">
        <div className="grid gap-8">
          {RAMPS.map(([key, title, note]) => (
            <div key={key}>
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-label">{title}</h3>
                <p className="text-caption text-fg-tertiary">{note}</p>
              </div>
              <Ramp name={key} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="accent" title="One accent" intro="Malachite. Accent versus success, side by side, so they never get confused.">
        <ThemePair>
          <div className="flex flex-wrap items-center gap-6">
            <Seal size="lg" />
            <span className="inline-flex h-11 items-center rounded-md bg-accent px-5 text-label text-on-accent">Verify a plot</span>
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-accent-line bg-accent-subtle px-3 text-caption text-accent-fg">
              Verified
            </span>
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full border border-success-line bg-success-subtle px-3 text-caption text-success">
              Payment received
            </span>
          </div>
        </ThemePair>
        <Rules>
          <Rule kind="do">Use the accent for the single most important action on a screen, the Verified state and live indicators.</Rule>
          <Rule kind="do">Use success for things that finished: a payment received, an upload done, a form saved.</Rule>
          <Rule kind="dont">Use the accent for decoration, charts, illustrations, links in body copy or more than one primary button.</Rule>
          <Rule kind="dont">Signal state with color alone. Every state also has a label, an icon or a seal shape.</Rule>
        </Rules>
      </Section>

      <Section id="semantic" title="Semantic tokens" intro={<>Use these in code. Tailwind classes follow the short name, for example <Code>bg-raised</Code> or <Code>text-fg-secondary</Code>.</>}>
        <SemanticTable />
      </Section>

      <Section id="contrast" title="Contrast" intro="Computed from the token values at build time. Every text pair passes WCAG AA (4.5:1). Most pass AAA.">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10">
          <div>
            <h3 className="mb-3 text-label">Dark</h3>
            <ContrastTable theme="dark" />
          </div>
          <div>
            <h3 className="mb-3 text-label">Light</h3>
            <ContrastTable theme="light" />
          </div>
        </div>
      </Section>
    </>
  );
}
