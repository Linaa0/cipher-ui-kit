import type { Metadata } from "next";
import { PageHeader, Section, Specimen, Rules, Rule, Code } from "@/components/docs/Doc";
import { SurfaceCompare, GlassDemo, SkeletonDemo } from "@/components/docs/ShapeLab";
import { SpotlightDemo } from "@/components/docs/SpotlightDemo";
import { Seal } from "@/components/seal/Seal";
import { SealProgress } from "@/components/seal/SealProgress";
import { Wordmark } from "@/components/brand/Wordmark";
import { tokensUnder, TOKENS } from "@/lib/tokens";

export const metadata: Metadata = { title: "Radius and elevation" };

const RADIUS_USE: Record<string, string> = {
  none: "Tables, grid cells, full-bleed media",
  sm: "Badges, checkboxes, inline code",
  md: "Buttons, inputs, menu items",
  lg: "Cards, panels, popovers",
  xl: "Dialogs, sheets, marketing media",
  full: "Pills, avatars, switches",
};

const LEVELS = [
  ["0", "base", "Base", "Page background", ""],
  ["1", "raised", "Raised", "Cards, panels, sidebar", "cx-surface-raised"],
  ["2", "overlay", "Overlay", "Menus, popovers, sticky bars", "cx-surface-overlay"],
  ["3", "modal", "Modal", "Dialogs and sheets", "cx-surface-modal"],
] as const;

function Elevation({ theme }: { theme: "dark" | "light" }) {
  return (
    <div data-theme={theme} className="rounded-lg border border-line p-6">
      <p className="eyebrow mb-6 text-overline text-fg-tertiary">{theme}</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {LEVELS.map(([n, , name, use, cls]) => (
          <div key={n} className={`flex h-36 flex-col justify-between rounded-lg p-4 ${cls || "border border-line bg-base"}`}>
            <span className="font-mono text-mono-s text-fg-tertiary">{n}</span>
            <span>
              <span className="block text-label">{name}</span>
              <span className="block text-caption text-fg-secondary">{use}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const STEPS = [
  ["Submitted", "Jean Mukamana", "10 Dec 2026, 09:12"],
  ["Surveyed", "K. Nshuti, licensed surveyor", "10 Dec 2026, 15:40"],
  ["Attested", "Land registry, Gasabo", "11 Dec 2026, 11:02"],
  ["Sealed", "Cipher", "11 Dec 2026, 21:04"],
] as const;

export default function ShapePage() {
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Radius and elevation"
        lede="Small, consistent corners. Depth from a real surface model: each step up gets a surface step, a hairline, a 1px inner highlight and, once it floats, layered soft shadows. Light is a material too, used with restraint."
      />
      <Section id="radius" title="Radius" intro="Six values. Nested corners use the next size down so inner and outer curves stay parallel.">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {tokensUnder("radius").map(([k, t]) => {
            const name = k.split(".").pop()!;
            const v = (t.value as { value: number }).value;
            return (
              <li key={k} className="rounded-lg border border-line bg-raised p-4">
                <div className="mb-4 h-20 border-l-2 border-t-2 border-fg-secondary" style={{ borderTopLeftRadius: `var(--cx-radius-${name})` }} aria-hidden />
                <p className="font-mono text-mono-s">
                  {name} <span className="text-fg-tertiary">{v === 9999 ? "full" : `${v}px`}</span>
                </p>
                <p className="mt-1 text-caption text-fg-secondary">{RADIUS_USE[name]}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        id="surfaces"
        title="Surface model"
        intro={<>Base, raised, overlay, modal. Use the material classes, never assemble the parts: <Code>cx-surface-raised</Code>, <Code>cx-surface-overlay</Code>, <Code>cx-surface-modal</Code>.</>}
      >
        <SurfaceCompare />
        <p className="mt-4 text-caption text-fg-secondary">
          Switch between versions to see what changed: the inner top highlight (<Code>surface.highlight</Code>) and three-layer shadows on floating surfaces. Dark mode leans on the surface step and highlight, light mode on the shadow.
        </p>
      </Section>

      <Section id="elevation" title="Elevation" intro={`Four levels per theme. Levels 0 and 1 have no shadow. Level 2: ${TOKENS["elevation.2"].description} Level 3: ${TOKENS["elevation.3"].description}`}>
        <div className="grid gap-4">
          <Elevation theme="dark" />
          <Elevation theme="light" />
        </div>
      </Section>

      <Section id="glass" title="Glass" intro={<>Floating chrome only: the command bar, toolbars and the mobile tab bar. A 16px backdrop blur over 72% surface. Solid when the browser cannot blur or the person asks for less transparency. Class: <Code>cx-glass</Code>.</>}>
        <GlassDemo />
      </Section>

      <Section id="light" title="Light" intro="Light marks what you can touch and what is proven. Neutral by default, malachite only on verified content.">
        <SpotlightDemo />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <figure className="cx-wash cx-grain relative overflow-hidden rounded-lg border border-line p-8">
            <Wordmark height={20} />
            <p className="mt-10 text-h3">Proof, not promises.</p>
            <figcaption className="mt-2 text-caption text-fg-secondary">Brand surface: neutral wash plus 2.5% grain. Large brand surfaces only.</figcaption>
          </figure>
          <figure data-verified="" className="cx-wash relative overflow-hidden rounded-lg border border-line p-8">
            <Seal state="verified" size={48} />
            <p className="mt-6 text-h3">Verified.</p>
            <figcaption className="mt-2 text-caption text-fg-secondary">Verified wash: the only place light turns green.</figcaption>
          </figure>
        </div>
      </Section>

      <Section id="geometry" title="Signature geometry" intro="The Imigongo diamond, used where it earns its place: focus on key actions, steps in a timeline, loading, section breaks and progress.">
        <div className="grid gap-4 md:grid-cols-2">
          <Specimen label="Diamond focus ticks · key actions">
            <button type="button" className="cx-focus-diamond inline-flex min-h-tap items-center rounded-md bg-accent px-5 text-label text-on-accent hover:bg-accent-hover">
              Verify record
            </button>
            <p className="mt-4 text-caption text-fg-secondary">Press Tab to focus it. Four diamonds converge on the ring&apos;s corners. Use on the one key action per screen; everything else gets the plain ring.</p>
          </Specimen>
          <Specimen label="Diamond step markers · timelines">
            <ol className="relative grid gap-5 pl-7">
              <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line-strong" />
              {STEPS.map(([s, who, when], i) => (
                <li key={s} className="relative">
                  <svg aria-hidden className="absolute -left-7 top-1" width="12" height="12" viewBox="0 0 12 12">
                    <path d="M6 0L12 6L6 12L0 6Z" fill={i === STEPS.length - 1 ? "var(--cx-color-accent-fg)" : "var(--cx-color-base)"} stroke={i === STEPS.length - 1 ? "var(--cx-color-accent-fg)" : "var(--cx-color-fg-secondary)"} strokeWidth="1.5" />
                  </svg>
                  <p className="text-label">{s}</p>
                  <p className="text-caption text-fg-secondary">{who} · <span className="font-mono">{when}</span></p>
                </li>
              ))}
            </ol>
          </Specimen>
          <Specimen label="Lattice skeleton · loading">
            <SkeletonDemo />
          </Specimen>
          <Specimen label="Seal rings · progress">
            <div className="flex items-center gap-6">
              <SealProgress value={0.25} size={48} label="Attestations" valueText="1 of 4" />
              <SealProgress value={0.5} size={48} label="Attestations" valueText="2 of 4" />
              <SealProgress value={0.75} size={48} label="Attestations" valueText="3 of 4" />
              <Seal state="verified" size={48} />
            </div>
            <p className="mt-4 text-caption text-fg-secondary">Neutral while it fills. Only the finished state is the Verified seal.</p>
          </Specimen>
        </div>
        <div className="mt-8">
          <p className="eyebrow mb-3 text-overline text-fg-tertiary">Chevron divider · section breaks</p>
          <hr className="cx-divider-chevron" />
        </div>
      </Section>

      <Section id="rules" title="Rules">
        <Rules>
          <Rule kind="do">Step one surface level up for each layer of nesting. Use the material class, which brings the border, highlight and shadow together.</Rule>
          <Rule kind="do">Use glass for floating chrome only, and check it with reduced transparency.</Rule>
          <Rule kind="do">Keep the spotlight neutral. It turns malachite only on verified records.</Rule>
          <Rule kind="dont">Add shadows to cards sitting on the page, or glass to anything that does not float over content.</Rule>
          <Rule kind="dont">Use glow effects, colored shadows or grain inside product screens. Grain is for large brand surfaces.</Rule>
        </Rules>
      </Section>
    </>
  );
}
