// Exports logo and seal SVGs from the same React components the product uses.
// Run: npx tsx scripts/export-brand.tsx
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import resolved from "../tokens/dist/resolved.json";
import { Seal } from "../components/seal/Seal";
import { Wordmark } from "../components/brand/Wordmark";
import { WORDMARK } from "../components/brand/wordmark-data";
import { SEAL_MASTERS, SEAL_STATES, diamond, type SealState } from "../components/seal/geometry";

const T = resolved as unknown as Record<string, { value: string }>;
const c = (k: string) => T[k].value;

const THEMES = {
  dark: {
    ink: c("color.dark.text.primary"),
    accent: c("color.dark.accent.text"),
    states: {
      verified: c("color.dark.accent.text"), pending: c("color.dark.info.text"), unverified: c("color.dark.text.tertiary"),
      revoked: c("color.dark.danger.text"), expired: c("color.dark.text.tertiary"), disputed: c("color.dark.warning.text"),
    } as Record<SealState, string>,
  },
  light: {
    ink: c("color.light.text.primary"),
    accent: c("color.light.accent.text"),
    states: {
      verified: c("color.light.accent.text"), pending: c("color.light.info.text"), unverified: c("color.light.text.tertiary"),
      revoked: c("color.light.danger.text"), expired: c("color.light.text.tertiary"), disputed: c("color.light.warning.text"),
    } as Record<SealState, string>,
  },
};
const BLACK = c("color.primitive.neutral.1000");
const WHITE = c("color.primitive.neutral.0");

const clean = (svg: string, color?: string) => {
  let s = svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
  if (color) s = s.replace(/currentColor/g, color);
  s = s.replace(/ style="color:[^"]*"/g, "").replace(/ class="[^"]*"/g, "").replace(/ data-[a-z]+="[^"]*"/g, "");
  return `<?xml version="1.0" encoding="UTF-8"?>\n${s}\n`;
};

const outDirs = ["brand", "public/brand"].map((d) => join(process.cwd(), d));
const files: Record<string, string> = {};

// wordmarks
for (const [name, t] of Object.entries(THEMES)) {
  files[`wordmark-${name}.svg`] = clean(renderToStaticMarkup(<Wordmark height={71} ink={t.ink} accent={t.accent} />), t.ink);
}
files["wordmark-mono-black.svg"] = clean(renderToStaticMarkup(<Wordmark height={71} tone="mono" />), BLACK);
files["wordmark-mono-white.svg"] = clean(renderToStaticMarkup(<Wordmark height={71} tone="mono" />), WHITE);

// lockups: built by hand so the file is one flat SVG
const lockup = (ink: string, accent: string, sealColor: string) => {
  const cap = WORDMARK.capHeight;
  const sealSize = cap * 1.6;
  const gap = cap * 0.6;
  const m = SEAL_MASTERS.full;
  const k = sealSize / m.box;
  const [vx, , vw] = WORDMARK.viewBox.split(" ").map(Number);
  const width = sealSize + gap + vw;
  const ty = (sealSize - cap) / 2;
  const rings = m.rings.map((r) => `<path d="${diamond(m.box / 2, r)}" fill="none" stroke="${sealColor}" stroke-width="${m.stroke}"/>`).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width.toFixed(1)} ${sealSize.toFixed(1)}" role="img" aria-label="Cipher">
<g transform="scale(${k.toFixed(4)})">${rings}<path d="${diamond(m.box / 2, m.core)}" fill="${sealColor}"/></g>
<g transform="translate(${(sealSize + gap - vx).toFixed(1)} ${ty.toFixed(1)})"><path d="${WORDMARK.letters}" fill="${ink}"/><path d="${WORDMARK.diamond}" fill="${accent}"/></g>
</svg>
`;
};
files["lockup-dark.svg"] = lockup(THEMES.dark.ink, THEMES.dark.accent, THEMES.dark.accent);
files["lockup-light.svg"] = lockup(THEMES.light.ink, THEMES.light.accent, THEMES.light.accent);
files["lockup-mono-black.svg"] = lockup(BLACK, BLACK, BLACK);
files["lockup-mono-white.svg"] = lockup(WHITE, WHITE, WHITE);

// monogram and every seal state, in each master
for (const [name, t] of Object.entries(THEMES)) {
  files[`monogram-${name}.svg`] = clean(renderToStaticMarkup(<Seal size={480} color={t.accent} decorative />), t.accent);
  for (const s of SEAL_STATES) {
    for (const [master, px] of [["full", 480], ["small", 24], ["micro", 16]] as const) {
      files[`seal/${name}/seal-${s}-${master}.svg`] = clean(renderToStaticMarkup(<Seal state={s} size={px} color={t.states[s]} />), t.states[s]);
    }
  }
}
for (const s of SEAL_STATES) {
  files[`seal/mono/seal-${s}-stamp.svg`] = clean(renderToStaticMarkup(<Seal state={s} size={480} tone="mono" />), BLACK);
}

for (const dir of outDirs) {
  for (const [f, body] of Object.entries(files)) {
    const p = join(dir, f);
    mkdirSync(join(p, ".."), { recursive: true });
    writeFileSync(p, body);
  }
}
console.log(`brand: ${Object.keys(files).length} SVGs written to /brand and /public/brand`);
