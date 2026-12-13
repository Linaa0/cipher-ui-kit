import type { Metadata } from "next";
import { PageHeader, Section, Rules, Rule } from "@/components/docs/Doc";
import { Pattern } from "@/components/brand/Pattern";
import { Seal } from "@/components/seal/Seal";

export const metadata: Metadata = { title: "Imigongo pattern" };

const VARIANTS = [
  ["lattice", "Lattice", "The seal unrolled into a field of nested diamonds. The default."],
  ["chevron", "Chevron", "Imigongo's zigzag bands. For section breaks and print."],
  ["steps", "Steps", "A stepped diamond, closest to the hand-built clay panels. For ceremonial moments only."],
] as const;

export default function PatternPage() {
  return (
    <>
      <PageHeader
        eyebrow="Brand"
        title="Imigongo pattern"
        lede="Cow-dung and clay panels from Nyakarambi in eastern Rwanda, reduced to their geometry. Used like a watermark: present, rarely noticed, never behind text people need to read."
      />
      <Section id="variants" title="Variants" intro="Three tiles, all built from the seal's own angles and stroke ratios.">
        <ul className="grid gap-4 md:grid-cols-3">
          {VARIANTS.map(([key, name, note]) => (
            <li key={key} className="overflow-hidden rounded-lg border border-line bg-raised">
              <div className="relative h-48 [--cx-pattern-strength:0.5]">
                <Pattern variant={key} fade="none" />
              </div>
              <div className="border-t border-line p-4">
                <p className="text-label">{name}</p>
                <p className="mt-1 text-caption text-fg-secondary">{note}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-mono-s text-fg-tertiary">Shown at 50% strength so you can see the tiles. In use: 6%.</p>
      </Section>

      <Section id="in-use" title="In use" intro="As a texture: hero sections and empty states only, always faded toward the text. As geometry, the same diamond also drives the lattice skeleton, chevron dividers, record fingerprints and the hero seal assembly.">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-lg border border-line bg-raised p-8">
            <Pattern variant="lattice" fade="left" />
            <div className="relative max-w-[30ch]">
              <p className="eyebrow mb-3 text-overline text-accent-fg">Cipher Land</p>
              <p className="text-h3">Know who owns the land before you pay for it.</p>
            </div>
          </div>
          <div className="relative flex flex-col items-center overflow-hidden rounded-lg border border-line bg-raised p-8 text-center">
            <Pattern variant="lattice" fade="radial" />
            <Seal state="unverified" size={48} className="relative" decorative />
            <p className="relative mt-4 text-h4">No records yet</p>
            <p className="relative mt-1 max-w-[36ch] text-body-s text-fg-secondary">
              Search by plot number or scan the QR code on a title deed to see its history.
            </p>
          </div>
        </div>
        <Rules>
          <Rule kind="do">Use one pattern per screen at 4 to 8% strength, faded toward the content.</Rule>
          <Rule kind="do">Reuse the geometry where it carries meaning: the lattice skeleton while loading, the chevron as a section break, the record fingerprint, the hero seal assembling from the lattice (brand register).</Rule>
          <Rule kind="dont">Tile the texture behind forms, tables or body text, or color it with the accent.</Rule>
          <Rule kind="dont">Animate the texture itself. Only the skeleton sheen (a loader) and the one-off hero assembly move.</Rule>
          <Rule kind="dont">Add traditional colors or literal cow and hut motifs. Abstraction is the point.</Rule>
        </Rules>
      </Section>
    </>
  );
}
