// Builds CSS variables, the Tailwind theme and a resolved JSON from tokens/tokens.json.
// Run with: npm run tokens
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = JSON.parse(readFileSync(join(here, "tokens.json"), "utf8"));

const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), src);
const resolve = (v) => {
  if (typeof v === "string" && /^\{.+\}$/.test(v)) {
    const t = get(v.slice(1, -1));
    if (!t) throw new Error(`Unresolved token reference ${v}`);
    return resolve(t.$value);
  }
  return v;
};
const dim = (v) => (typeof v === "object" && v && "unit" in v ? `${v.value}${v.unit}` : String(v));
const isToken = (o) => o && typeof o === "object" && "$value" in o;
const walk = (node, fn, path = []) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith("$")) continue;
    if (isToken(v)) fn([...path, k], v);
    else if (v && typeof v === "object") walk(v, fn, [...path, k]);
  }
};
const kebab = (p) => p.join("-").replace(/_/g, "-");

// ---------------------------------------------------------------- primitives
const root = [];
walk(src.color.primitive, (p, t) => root.push(`--cx-${kebab(p)}: ${t.$value};`));
walk(src.space, (p, t) => root.push(`--cx-space-${kebab(p)}: ${dim(t.$value)};`));
walk(src.radius, (p, t) => root.push(`--cx-radius-${kebab(p)}: ${dim(t.$value)};`));
walk(src.size, (p, t) => root.push(`--cx-size-${kebab(p)}: ${dim(t.$value)};`));
walk(src.breakpoint, (p, t) => root.push(`--cx-bp-${kebab(p)}: ${dim(t.$value)};`));
walk(src.grid, (p, t) => root.push(`--cx-grid-${kebab(p)}: ${dim(t.$value)};`));
walk(src.border, (p, t) => root.push(`--cx-border-${kebab(p)}: ${dim(t.$value)};`));
const fam = (f) => f.map((x) => (x.includes(" ") ? `"${x}"` : x)).join(", ");
root.push(`--cx-font-sans: var(--font-geist-sans), ${fam(src.font.family.sans.$value)};`);
root.push(`--cx-font-mono: var(--font-geist-mono), ${fam(src.font.family.mono.$value)};`);
walk(src.motion.duration, (p, t) => root.push(`--cx-duration-${kebab(p)}: ${dim(t.$value)};`));
walk(src.motion.easing, (p, t) => root.push(`--cx-ease-${kebab(p)}: cubic-bezier(${t.$value.join(", ")});`));
walk(src.motion.spring, (p, t) => {
  for (const [k, v] of Object.entries(t.$value)) root.push(`--cx-spring-${kebab(p)}-${k}: ${v};`);
});
walk(src.motion.stagger, (p, t) => root.push(`--cx-stagger-${kebab(p)}: ${dim(t.$value)};`));
walk(src.motion.distance, (p, t) => root.push(`--cx-distance-${kebab(p)}: ${dim(t.$value)};`));
walk(src.motion.delay, (p, t) => root.push(`--cx-delay-${kebab(p)}: ${dim(t.$value)};`));
root.push(`--cx-exit-ratio: ${src.motion["exit-ratio"].$value};`);
walk(src.material, (p, t) => root.push(`--cx-material-${kebab(p)}: ${dim(t.$value)};`));
walk(src.focus, (p, t) => root.push(`--cx-focus-${kebab(p)}: ${dim(t.$value)};`));
const shadow = (list) =>
  list.length
    ? list.map((s) => `${dim(s.offsetX)} ${dim(s.offsetY)} ${dim(s.blur)} ${dim(s.spread)} ${s.color}`).join(", ")
    : "none";
walk(src.elevation, (p, t) => root.push(`--cx-elevation-${kebab(p)}: ${shadow(t.$value)};`));
walk(src.type, (p, t) => {
  const v = t.$value;
  const n = kebab(p);
  root.push(
    `--cx-type-${n}-family: var(--cx-font-${resolveFamily(v.fontFamily)});`,
    `--cx-type-${n}-size: ${dim(v.fontSize)};`,
    `--cx-type-${n}-line-height: ${v.lineHeight};`,
    `--cx-type-${n}-weight: ${v.fontWeight};`,
    `--cx-type-${n}-tracking: ${dim(v.letterSpacing)};`,
  );
});
function resolveFamily(ref) {
  return ref.includes(".mono") ? "mono" : "sans";
}

// ---------------------------------------------------------------- semantic color, per theme
// Semantic path -> short public name used by CSS variables and Tailwind classes.
const NAMES = {
  "bg.base": "base", "bg.raised": "raised", "bg.overlay": "overlay", "bg.modal": "modal",
  "bg.inset": "inset", "bg.hover": "hover", "bg.active": "pressed",
  "text.primary": "fg", "text.secondary": "fg-secondary", "text.tertiary": "fg-tertiary",
  "text.disabled": "fg-disabled", "text.inverse": "fg-inverse",
  "border.subtle": "line-subtle", "border.default": "line", "border.strong": "line-strong", "border.grid": "grid",
  "accent.fill": "accent", "accent.fill-hover": "accent-hover", "accent.fill-active": "accent-active",
  "accent.text": "accent-fg", "accent.on": "on-accent", "accent.subtle": "accent-subtle", "accent.border": "accent-line",
  "success.text": "success", "success.subtle": "success-subtle", "success.border": "success-line",
  "warning.text": "warning", "warning.subtle": "warning-subtle", "warning.border": "warning-line",
  "danger.text": "danger", "danger.fill": "danger-fill", "danger.on": "on-danger", "danger.subtle": "danger-subtle", "danger.border": "danger-line",
  "info.text": "info", "info.subtle": "info-subtle", "info.border": "info-line",
  "focus.ring": "ring",
  "surface.highlight": "highlight", "surface.glass": "glass", "surface.glass-solid": "glass-solid",
  "surface.spotlight": "spotlight", "surface.spotlight-verified": "spotlight-verified", "surface.scrim": "scrim",
};
const isRef = (v) => typeof v === "string" && /^\{.+\}$/.test(v);
const themeBlock = (theme) => {
  const lines = [];
  walk(src.color[theme], (p, t) => {
    const key = p.join(".");
    const name = NAMES[key];
    if (!name) throw new Error(`No public name for color.${theme}.${key}`);
    if (!isRef(t.$value)) return lines.push(`--cx-color-${name}: ${t.$value};`);
    const ref = t.$value.slice(1, -1).split(".").slice(2).join("-");
    lines.push(`--cx-color-${name}: var(--cx-${ref});`);
  });
  return lines;
};

// ---------------------------------------------------------------- product theming
// Each product names primitive ramps; the step comes from the theme. Never touches accent or seal colors.
const PRODUCTS = Object.keys(src.product).filter((k) => !k.startsWith("$") && k !== "steps");
const productVars = (product, theme) => {
  const p = src.product[product];
  const s = src.product.steps[theme];
  const series = p.series.$value.split(" ");
  return [
    `--cx-product-tint: var(--cx-${p.tint.$value}-${s.tint.$value});`,
    ...series.map((ramp, i) => `--cx-chart-${i + 1}: var(--cx-${ramp}-${s.series.$value});`),
  ];
};
const defaultProduct = (theme) => {
  const s = src.product.steps[theme];
  return [
    `--cx-product-tint: var(--cx-color-fg-tertiary);`,
    ...["lake", "leaf", "amber", "neutral"].map((ramp, i) => `--cx-chart-${i + 1}: var(--cx-${ramp}-${s.series.$value});`),
  ];
};
const dark = [...themeBlock("dark"), ...defaultProduct("dark")];
const light = [...themeBlock("light"), ...defaultProduct("light")];
const productCss = PRODUCTS.map(
  (p) => `[data-product="${p}"] {
${productVars(p, "dark").map((l) => `  ${l}`).join("\n")}
}
[data-theme="light"] [data-product="${p}"], [data-theme="light"][data-product="${p}"] {
${productVars(p, "light").map((l) => `  ${l}`).join("\n")}
}`,
).join("\n");

// ---------------------------------------------------------------- component tier
// {color.semantic.a.b} is the semantic color a.b in whatever theme is active.
const refVar = (ref) => {
  const path = ref.slice(1, -1).split(".");
  if (path[0] === "color" && path[1] === "semantic") {
    const name = NAMES[path.slice(2).join(".")];
    if (!name) throw new Error(`Unknown semantic color ${ref}`);
    return `var(--cx-color-${name})`;
  }
  if (path[0] === "elevation") return `var(--cx-elevation-${path[1]})`;
  return `var(--cx-${kebab(path)})`;
};
const component = [];
walk(src.component, (p, t) => {
  const v = isRef(t.$value) ? refVar(t.$value) : dim(t.$value);
  component.push(`--cx-${kebab(p)}: ${v};`);
});


// ---------------------------------------------------------------- density
const dens = (d) => Object.entries(src.density[d]).filter(([k]) => !k.startsWith("$")).map(([k, t]) => `--cx-density-${k}: ${dim(t.$value)};`);

const ind = (a) => a.map((l) => `  ${l}`).join("\n");
const css = `/* Generated by tokens/build.mjs from tokens/tokens.json. Do not edit by hand. */
:root {
${ind(root)}
}

:root, [data-theme="dark"] {
  color-scheme: dark;
${ind(dark)}
}

[data-theme="light"] {
  color-scheme: light;
${ind(light)}
}

/* Regulators and banks print. Print always uses the light theme. */
@media print {
  :root, [data-theme] {
    color-scheme: light;
${light.map((l) => `    ${l}`).join("\n")}
  }
}

:root, [data-density="comfortable"] {
${ind(dens("comfortable"))}
}

[data-density="compact"] {
${ind(dens("compact"))}
}

/* Component tier. Declared on every themed element so references follow a nested data-theme. */
:root, [data-theme] {
${ind(component)}
}

/* Product theming: data-product="land|capital|permit" shifts illustration tint and chart series only. */
${productCss}
`;

// ---------------------------------------------------------------- tailwind v4 theme
const tw = [];
tw.push("--color-*: initial;", "--color-transparent: transparent;", "--color-current: currentColor;");
for (const name of Object.values(NAMES)) tw.push(`--color-${name}: var(--cx-color-${name});`);
tw.push("--color-product-tint: var(--cx-product-tint);");
for (let i = 1; i <= 4; i++) tw.push(`--color-chart-${i}: var(--cx-chart-${i});`);
tw.push("--spacing: 4px;");
tw.push("--radius-*: initial;");
walk(src.radius, (p) => tw.push(`--radius-${kebab(p)}: var(--cx-radius-${kebab(p)});`));
tw.push("--font-*: initial;", "--font-sans: var(--cx-font-sans);", "--font-mono: var(--cx-font-mono);");
tw.push("--text-*: initial;");
walk(src.type, (p) => {
  const n = kebab(p);
  tw.push(
    `--text-${n}: var(--cx-type-${n}-size);`,
    `--text-${n}--line-height: var(--cx-type-${n}-line-height);`,
    `--text-${n}--letter-spacing: var(--cx-type-${n}-tracking);`,
    `--text-${n}--font-weight: var(--cx-type-${n}-weight);`,
  );
});
tw.push("--shadow-*: initial;", "--shadow-overlay: var(--cx-elevation-2);", "--shadow-modal: var(--cx-elevation-3);");
tw.push("--ease-*: initial;");
walk(src.motion.easing, (p) => tw.push(`--ease-${kebab(p)}: var(--cx-ease-${kebab(p)});`));
tw.push("--breakpoint-*: initial;");
walk(src.breakpoint, (p, t) => { if (p[0] !== "sm") tw.push(`--breakpoint-${p[0]}: ${dim(t.$value)};`); });
const twcss = `/* Generated by tokens/build.mjs. Wires the tokens into Tailwind v4. Default Tailwind colors are removed on purpose. */
@theme inline {
${ind(tw)}
}
`;

// ---------------------------------------------------------------- resolved json (docs, contrast checks, Figma)
const resolved = {};
walk(src, (p, t) => {
  if (p[0] === "$description") return;
  let v = t.$value;
  // Component tokens point at the current theme; resolved.json reports the dark value.
  if (typeof v === "string" && v.startsWith("{color.semantic.")) v = resolve(v.replace("{color.semantic.", "{color.dark."));
  else if (typeof v === "string") v = resolve(v);
  resolved[p.join(".")] = { value: v, type: t.$type ?? null, description: t.$description ?? null, ref: typeof t.$value === "string" && t.$value.startsWith("{") ? t.$value : null };
});
// type tokens are composites; inherit $type from group
mkdirSync(join(here, "css"), { recursive: true });
mkdirSync(join(here, "dist"), { recursive: true });
writeFileSync(join(here, "css", "tokens.css"), css);
writeFileSync(join(here, "css", "tailwind-theme.css"), twcss);
writeFileSync(join(here, "dist", "resolved.json"), JSON.stringify(resolved, null, 2));
writeFileSync(join(here, "dist", "names.json"), JSON.stringify(NAMES, null, 2));

// ---------------------------------------------------------------- Tailwind scale names, so tailwind-merge knows text-label is a size and text-fg a color
const twNames = {
  color: [...Object.values(NAMES), "product-tint", "chart-1", "chart-2", "chart-3", "chart-4"],
  text: Object.keys(src.type).filter((k) => !k.startsWith("$")),
  radius: Object.keys(src.radius).filter((k) => !k.startsWith("$")),
  shadow: ["overlay", "modal"],
  ease: Object.keys(src.motion.easing).filter((k) => !k.startsWith("$")),
};
writeFileSync(
  join(here, "dist", "tailwind-names.ts"),
  `// Generated by tokens/build.mjs. Do not edit by hand.
export const TW_NAMES = ${JSON.stringify(twNames)} as const;
`,
);

// ---------------------------------------------------------------- motion tokens for TypeScript (Motion for React)
const sec = (d) => d.value / 1000;
const mo = src.motion;
const motionTs = {
  duration: Object.fromEntries(Object.entries(mo.duration).filter(([k]) => !k.startsWith("$")).map(([k, t]) => [k, sec(t.$value)])),
  ease: Object.fromEntries(Object.entries(mo.easing).filter(([k]) => !k.startsWith("$")).map(([k, t]) => [k, t.$value])),
  spring: Object.fromEntries(Object.entries(mo.spring).filter(([k]) => !k.startsWith("$")).map(([k, t]) => [k, t.$value])),
  stagger: { list: sec(mo.stagger.list.$value), max: mo.stagger.max.$value },
  distance: Object.fromEntries(Object.entries(mo.distance).filter(([k]) => !k.startsWith("$")).map(([k, t]) => [k, t.$value.value])),
  exitRatio: mo["exit-ratio"].$value,
  delayMs: Object.fromEntries(Object.entries(mo.delay).filter(([k]) => !k.startsWith("$")).map(([k, t]) => [k, t.$value.value])),
};
writeFileSync(
  join(here, "dist", "motion.ts"),
  `// Generated by tokens/build.mjs from tokens/tokens.json. Do not edit by hand. Durations in seconds, distances in px.
export const MOTION_TOKENS = ${JSON.stringify(motionTs, null, 2)} as const;

/** Component numbers that JavaScript APIs need as plain numbers (Radix offsets, Motion scales). */
export const COMPONENT_NUMBERS = ${JSON.stringify({
  popoverOffset: src.component.popover.offset.$value.value,
  pressScale: src.component.button["press-scale"].$value,
  cardLift: src.component.card.lift.$value.value,
  stackGap: src.space["2"].$value.value,
}, null, 2)} as const;
`,
);
console.log(`tokens: ${Object.keys(resolved).length} resolved, css + tailwind theme written`);
