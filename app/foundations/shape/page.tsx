import type { Metadata } from "next";
import { PageHeader, Section, Rules, Rule } from "@/components/docs/Doc";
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
  ["0", "base", "Base", "Page background"],
  ["1", "raised", "Raised", "Cards, panels, sidebar"],
  ["2", "overlay", "Overlay", "Menus, popovers, sticky bars"],
  ["3", "modal", "Modal", "Dialogs and sheets"],
] as const;

function Elevation({ theme }: { theme: "dark" | "light" }) {
  return (
    <div data-theme={theme} className="rounded-lg border border-line p-6">
      <p className="eyebrow mb-6 text-overline text-fg-tertiary">{theme}</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {LEVELS.map(([n, token, name, use]) => (
          <div
            key={n}
            className="flex h-36 flex-col justify-between rounded-lg border border-line p-4"
            style={{ background: `var(--cx-color-${token})`, boxShadow: `var(--cx-elevation-${n})` }}
          >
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

export default function ShapePage() {
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Radius and elevation"
        lede="Small, consistent corners. Depth comes from surface steps and hairline borders; shadows only appear when something floats."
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

      <Section id="elevation" title="Elevation" intro={`Four levels per theme. Levels 0 and 1 have no shadow. Level 2: ${TOKENS["elevation.2"].description} Level 3: ${TOKENS["elevation.3"].description}`}>
        <div className="grid gap-4">
          <Elevation theme="dark" />
          <Elevation theme="light" />
        </div>
        <Rules>
          <Rule kind="do">Step one surface level up for each layer of nesting, and add a 1px border.</Rule>
          <Rule kind="dont">Add shadows to cards on the page, or use blur, glass or glow effects anywhere.</Rule>
        </Rules>
      </Section>
    </>
  );
}
