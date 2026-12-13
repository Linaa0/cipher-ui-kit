import type { Metadata } from "next";
import { PageHeader, Section, Specimen, ThemePair, Rules, Rule, Code, ScrollX } from "@/components/docs/Doc";
import { Seal } from "@/components/seal/Seal";
import { SealLoader } from "@/components/seal/SealLoader";
import { SEAL_STATES, SEAL_LABELS, SEAL_MASTERS, type SealState } from "@/components/seal/geometry";
import { PixelTest } from "@/components/docs/PixelTest";

export const metadata: Metadata = { title: "Cipher Seal" };

const MEANING: Record<SealState, string> = {
  verified: "The record matches the permanent record and is current.",
  pending: "Submitted and waiting for confirmation.",
  unverified: "No record found, or not checked yet.",
  revoked: "Was valid, then withdrawn by the issuer.",
  expired: "Was valid until a date that has passed.",
  disputed: "Two or more claims conflict. A person needs to look.",
};

const SHAPE: Record<SealState, string> = {
  verified: "Solid core",
  pending: "Dashed outer ring, faint core",
  unverified: "Empty core",
  revoked: "Struck through, no core",
  expired: "Dotted outer ring, open core",
  disputed: "Half-filled core",
};

export default function SealPage() {
  return (
    <>
      <PageHeader
        eyebrow="Brand"
        title="The Cipher Seal"
        lede="Three nested diamonds from the Imigongo grid. It is the monogram, the verification stamp, the loader and, very rarely, a texture. Every state is legible by shape alone, so it still works in one color, on paper and for people who do not see color."
        aside={
          <div className="flex justify-start lg:justify-end">
            <Seal size={160} animate label="Cipher Seal, verified" />
          </div>
        }
      />

      <Section id="anatomy" title="Anatomy" intro="Three optical masters, each drawn on its own grid so strokes and gaps survive at that size. The component picks the master automatically.">
        <div className="grid gap-4 md:grid-cols-3">
          {(["micro", "small", "full"] as const).map((k) => {
            const m = SEAL_MASTERS[k];
            const sample = k === "micro" ? 16 : k === "small" ? 24 : 48;
            return (
              <Specimen key={k} label={`${k} · ${m.box}px grid`}>
                <div className="flex h-32 items-center justify-center">
                  <Seal size={sample * (k === "full" ? 2 : k === "small" ? 4 : 6)} decorative />
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-mono-s">
                  <dt className="text-fg-tertiary">Used at</dt>
                  <dd>{k === "micro" ? "up to 20px" : k === "small" ? "21 to 32px" : "33px and up"}</dd>
                  <dt className="text-fg-tertiary">Rings</dt>
                  <dd>{m.rings.length}</dd>
                  <dt className="text-fg-tertiary">Stroke</dt>
                  <dd>{m.stroke} units</dd>
                </dl>
              </Specimen>
            );
          })}
        </div>
      </Section>

      <Section id="states" title="States" intro={<>Six states, four sizes. In code: <Code>{`<Seal state="revoked" size="md" />`}</Code></>}>
        <ThemePair>
          <ScrollX label="Seal states table">
            <table className="w-full min-w-[360px] border-collapse">
              <caption className="sr-only">Seal states at 16, 24, 48 and 96 pixels</caption>
              <thead>
                <tr className="text-left font-mono text-mono-s text-fg-tertiary">
                  <th scope="col" className="pb-3 font-normal">State</th>
                  {[16, 24, 48, 96].map((s) => (
                    <th key={s} scope="col" className="pb-3 text-center font-normal">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SEAL_STATES.map((s) => (
                  <tr key={s} className="border-t border-line-subtle">
                    <th scope="row" className="py-3 pr-2 text-left text-label font-medium">
                      {SEAL_LABELS[s]}
                    </th>
                    {(["sm", "md", "lg", "xl"] as const).map((sz) => (
                      <td key={sz} className="py-3 text-center align-middle">
                        <Seal state={s} size={sz} className="mx-auto" decorative={sz !== "md"} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollX>
        </ThemePair>
        <dl className="mt-6 border-t border-line">
          {SEAL_STATES.map((s) => (
            <div key={s} className="grid gap-1 border-b border-line-subtle py-3 md:grid-cols-[140px_200px_1fr] md:gap-4">
              <dt className="flex items-center gap-2 text-label">
                <Seal state={s} size="sm" decorative /> {SEAL_LABELS[s]}
              </dt>
              <dd className="font-mono text-mono-s text-fg-tertiary">{SHAPE[s]}</dd>
              <dd className="text-body-s text-fg-secondary">{MEANING[s]}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="small" title="16 and 24px test" intro="Each seal is drawn at its real pixel size on a 1x canvas, then enlarged without smoothing. This is what a low-end Android screen actually shows.">
        <div className="grid gap-6 md:grid-cols-2">
          <Specimen label="16px · micro master">
            <div className="flex flex-wrap gap-6">
              <PixelTest size={16} label="Verified seal">
                <Seal state="verified" size={16} decorative />
              </PixelTest>
              <PixelTest size={16} label="Revoked seal">
                <Seal state="revoked" size={16} decorative />
              </PixelTest>
            </div>
          </Specimen>
          <Specimen label="24px · small master">
            <div className="flex flex-wrap gap-6">
              <PixelTest size={24} scale={6} label="Verified seal">
                <Seal state="verified" size={24} decorative />
              </PixelTest>
              <PixelTest size={24} scale={6} label="Disputed seal">
                <Seal state="disputed" size={24} decorative />
              </PixelTest>
            </div>
          </Specimen>
        </div>
      </Section>

      <Section id="stamp" title="One-color stamp" intro="For print, fax, rubber stamps and embossing. Same geometry, one ink. States stay readable because they are carried by shape.">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col items-center gap-4 rounded-lg border border-line bg-[var(--cx-neutral-0)] p-8 text-[var(--cx-neutral-1000)]">
            <Seal size={96} tone="mono" decorative />
            <span className="font-mono text-mono-s">Black on paper</span>
          </div>
          <div className="flex flex-col items-center gap-4 rounded-lg border border-line bg-[var(--cx-neutral-1000)] p-8 text-[var(--cx-neutral-0)]">
            <Seal size={96} tone="mono" decorative />
            <span className="font-mono text-mono-s">Paper on black</span>
          </div>
          <div className="flex flex-col items-center gap-4 rounded-lg border border-line bg-[var(--cx-neutral-0)] p-8 text-[var(--cx-neutral-1000)]">
            <div className="flex gap-3">
              {SEAL_STATES.map((s) => (
                <Seal key={s} state={s} size={24} tone="mono" decorative />
              ))}
            </div>
            <span className="font-mono text-mono-s">All six states, one ink</span>
          </div>
        </div>
      </Section>

      <Section id="loader" title="Loader" intro="While a record is being checked, the rings light from the outside in. With reduced motion it holds still and the label is announced.">
        <ThemePair>
          <div className="flex items-center gap-8">
            <SealLoader size={24} />
            <SealLoader size={48} />
            <span className="flex items-center gap-2 text-body-s text-fg-secondary">
              <SealLoader size={16} label="Checking plot 1/02/05/03/3417" />
              Checking plot 1/02/05/03/3417
            </span>
          </div>
        </ThemePair>
      </Section>

      <Section id="rules" title="Rules">
        <Rules>
          <Rule kind="do">Always pair the seal with a word: Verified, Revoked. The seal confirms, the word explains.</Rule>
          <Rule kind="do">Keep clear space of one ring gap around the seal, and never place it smaller than 16px.</Rule>
          <Rule kind="dont">Rotate, outline, add gradients or shadows, or redraw the rings at other spacings.</Rule>
          <Rule kind="dont">Show a green Verified seal for anything that is not a verified record. Use the success color instead.</Rule>
        </Rules>
      </Section>
    </>
  );
}
