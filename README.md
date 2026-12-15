# Cipher UI Kit

Brand, design tokens and the component library for every Cipher product.
Status: **v0.7**: foundations, primitives, Cipher components, patterns, screens and brand. See `CHANGELOG.md`.

Live site: https://cipher-ui-kit.vercel.app. To use the kit in a product, read [docs/using-the-kit.md](docs/using-the-kit.md).

## Run the showcase

Requirements: Node 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000, rebuilds tokens first
```

Production build: `npm run build && npm start`.

## Folder structure

```
/tokens        tokens.json (W3C Design Tokens format, the source of truth)
               build.mjs -> css/tokens.css (light + dark + density), css/tailwind-theme.css, dist/resolved.json
/components    seal/ (Seal, loader, progress, geometry), brand/ (wordmark, lockup, pattern), icon/,
               motion/ (presets, MotionProvider, Spotlight, NumberRoll, Reveal), surface/ (materials CSS),
               docs/ (showcase only; nothing outside docs/ may import from it)
/app           the showcase site (Next.js App Router)
/brand         logo and seal SVGs (generated), BRAND.md arrives in Step 5
/docs          using-the-kit.md (how products use the kit), research.md (reference techniques)
/scripts       wordmark.py (outlines), export-brand.tsx (SVG export), screenshots.mjs (Playwright + axe), sync.mjs (copies the kit into an app)
/screenshots   review screenshots, made by `npm run shots`, not in Git
/directions    Step 1 mood pages and the accent candidates
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run tokens` | Rebuilds CSS variables and the Tailwind theme from `tokens/tokens.json` |
| `npx tsx scripts/export-brand.tsx` | Re-exports every logo and seal SVG into `/brand` and `/public/brand` |
| `python3 scripts/wordmark.py` | Rebuilds the wordmark outlines (needs `pip install fonttools`) |
| `npm run shots -- --step=phase-1` | With the app running: screenshots at 360, 768, 1440 in dark and light, comfortable and compact, plus an axe report. Options: `--base`, `--only`, `--widths`, `--themes`, `--densities`, `--chrome` |
| `npm run typecheck` | TypeScript, no emit |

## Rules for contributors

- Never hardcode a color, size, radius or duration. Tailwind's default palette is switched off on purpose; only token classes exist (`bg-raised`, `text-fg-secondary`, `border-line`, `bg-accent`).
- The accent (`accent`, `accent-fg`) means verified, primary action or live. Success is a separate token.
- Theme: `data-theme="dark|light"` on any element. Density: `data-density="comfortable|compact"`. Product: `data-product="land|capital|permit"` (tint and chart series only).
- Token tiers: primitive (`color.primitive`, `space`, `radius`...), semantic (`color.dark`, `color.light`), component (`component.*`). Components read component or semantic tokens only.
- Motion: animate through `m.*` inside `MotionProvider` and use the presets in `components/motion/presets.ts`. Product register stays within 360ms; the brand register (up to 700ms) is for marketing, onboarding and the moment of verification.

Fonts: Geist and Geist Mono (SIL OFL 1.1), shipped through the `geist` package.
