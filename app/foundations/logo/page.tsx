import type { Metadata } from "next";
import { Download } from "lucide-react";
import { PageHeader, Section, Specimen, ThemePair, Rules, Rule } from "@/components/docs/Doc";
import { Wordmark, Lockup } from "@/components/brand/Wordmark";
import { Seal } from "@/components/seal/Seal";
import { Icon } from "@/components/icon/Icon";

export const metadata: Metadata = { title: "Logo" };

const FILES = [
  ["wordmark-dark.svg", "Wordmark for dark backgrounds"],
  ["wordmark-light.svg", "Wordmark for light backgrounds"],
  ["wordmark-mono-black.svg", "One color, black"],
  ["wordmark-mono-white.svg", "One color, white"],
  ["lockup-dark.svg", "Seal and wordmark, dark"],
  ["lockup-light.svg", "Seal and wordmark, light"],
  ["monogram-dark.svg", "Monogram, dark"],
  ["monogram-light.svg", "Monogram, light"],
];

export default function LogoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Brand"
        title="Logo"
        lede="A heavy, wide-set wordmark drawn from Geist at weight 780 with 0.12em tracking. The I carries the seal's core diamond, cut cleanly out of the stem. It is the only place the accent touches the logo."
      />

      <Section id="wordmark" title="Wordmark" intro="Use the brand version on screen. The diamond stays in the accent; the letters take the text color.">
        <ThemePair>
          <div className="flex min-h-40 items-center">
            <Wordmark height={48} className="max-w-full text-fg" />
          </div>
        </ThemePair>
      </Section>

      <Section id="lockups" title="Lockups and monogram" intro="The monogram is the Verified seal. Use it alone for app icons, favicons and avatars.">
        <ThemePair>
          <div className="flex flex-col gap-8">
            <Lockup height={24} />
            <div className="flex items-end gap-6">
              <span className="grid h-16 w-16 place-items-center rounded-lg border border-line bg-raised">
                <Seal size={40} decorative />
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-md border border-line bg-raised">
                <Seal size={24} decorative />
              </span>
              <Seal size={16} label="Cipher monogram at 16 pixels" />
            </div>
          </div>
        </ThemePair>
      </Section>

      <Section id="clearspace" title="Clear space and minimum size" intro="Clear space is half the cap height on every side. Nothing enters that box: no text, no edges, no other marks.">
        <Specimen label="Clear space · x = cap height">
          <div className="flex justify-center py-6">
            <div className="relative p-[24px] outline outline-1 outline-dashed outline-line-strong">
              <span className="pointer-events-none absolute inset-[24px] outline outline-1 outline-line" aria-hidden />
              <span className="absolute left-0 top-1/2 -translate-y-1/2 px-1 font-mono text-[10px] text-fg-tertiary" aria-hidden>
                ½x
              </span>
              <span className="absolute left-1/2 top-0 -translate-x-1/2 font-mono text-[10px] leading-6 text-fg-tertiary" aria-hidden>
                ½x
              </span>
              <Wordmark height={48} className="block text-fg" />
            </div>
          </div>
        </Specimen>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Wordmark", "10px cap height, about 64px wide on screen. 15mm wide in print.", <Wordmark key="w" height={10} className="text-fg" />],
            ["Lockup", "12px cap height on screen. 20mm wide in print.", <Lockup key="l" height={12} />],
            ["Monogram", "16px on screen. 5mm in print. Below that, use the wordmark alone.", <Seal key="s" size={16} decorative />],
          ].map(([name, rule, el]) => (
            <div key={name as string} className="rounded-lg border border-line bg-raised p-4">
              <div className="flex h-12 items-center">{el}</div>
              <p className="text-label">{name}</p>
              <p className="mt-1 text-caption text-fg-secondary">{rule}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="mono" title="One color" intro="For print, embossing, stamps and partner materials where the accent cannot be reproduced.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex min-h-32 items-center justify-center rounded-lg border border-line bg-[var(--cx-neutral-0)] p-8 text-[var(--cx-neutral-1000)]">
            <Lockup height={22} tone="mono" className="!text-[var(--cx-neutral-1000)]" />
          </div>
          <div className="flex min-h-32 items-center justify-center rounded-lg border border-line bg-[var(--cx-neutral-1000)] p-8 text-[var(--cx-neutral-0)]">
            <Lockup height={22} tone="mono" className="!text-[var(--cx-neutral-0)]" />
          </div>
        </div>
      </Section>

      <Section id="misuse" title="Misuse" intro="Each of these breaks recognition. All four are real mistakes partners make.">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Stretched", "scale-x-125"],
            ["Rotated", "-rotate-6"],
            ["Accent on letters", "text-accent-fg"],
            ["On a busy photo or pattern", "bg-[repeating-linear-gradient(45deg,var(--cx-color-line)_0_6px,transparent_6px_12px)]"],
          ].map(([name, cls]) => (
            <li key={name} className="rounded-lg border border-line bg-raised">
              <div className={`flex h-28 items-center justify-center overflow-hidden ${name.startsWith("On") ? cls : ""}`}>
                <Wordmark height={18} className={`text-fg ${name.startsWith("On") ? "" : cls}`} title={`Wordmark, ${name.toLowerCase()}, incorrect`} />
              </div>
              <p className="flex items-center gap-2 border-t border-line px-4 py-3 text-caption text-danger">
                <span className="eyebrow text-overline">Don&apos;t</span>
                <span className="text-fg-secondary">{name}</span>
              </p>
            </li>
          ))}
        </ul>
        <Rules>
          <Rule kind="dont">Recreate the wordmark in a font, add effects, change the diamond, or put it inside a container shape.</Rule>
        </Rules>
      </Section>

      <Section id="files" title="Files" intro="Clean SVG, outlined, no fonts required. Source lives in /brand.">
        <ul className="grid border-t border-line md:grid-cols-2">
          {FILES.map(([file, desc]) => (
            <li key={file} className="border-b border-line md:odd:border-r">
              <a
                href={`/brand/${file}`}
                download
                className="flex min-h-14 items-center gap-3 px-4 py-3 transition-colors duration-fast ease-standard hover:bg-hover"
              >
                <Icon icon={Download} size="sm" className="text-fg-tertiary" />
                <span className="font-mono text-mono-s">{file}</span>
                <span className="ml-auto text-caption text-fg-tertiary">{desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
