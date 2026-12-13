# Cipher UI Kit

Brand, design tokens and the component library for every Cipher product.
Status: **v0.2, Step 2 (Foundations)**. Components, patterns and screens follow in Steps 3 and 4.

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
/components    seal/ (Cipher Seal, loader, geometry), brand/ (wordmark, lockup, pattern), icon/, docs/ (showcase only)
/app           the showcase site (Next.js App Router)
/brand         logo and seal SVGs (generated), BRAND.md arrives in Step 5
/scripts       wordmark.py (outlines), export-brand.tsx (SVG export), screenshots.mjs (Playwright + axe)
/screenshots   review screenshots per step
/directions    Step 1 mood pages and the accent candidates
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run tokens` | Rebuilds CSS variables and the Tailwind theme from `tokens/tokens.json` |
| `npx tsx scripts/export-brand.tsx` | Re-exports every logo and seal SVG into `/brand` and `/public/brand` |
| `python3 scripts/wordmark.py` | Rebuilds the wordmark outlines (needs `pip install fonttools`) |
| `npm run shots -- --step=step-2` | With the app running: screenshots at 360, 768, 1440 in dark and light, plus an axe report |
| `npm run typecheck` | TypeScript, no emit |

## Rules for contributors

- Never hardcode a color, size, radius or duration. Tailwind's default palette is switched off on purpose; only token classes exist (`bg-raised`, `text-fg-secondary`, `border-line`, `bg-accent`).
- The accent (`accent`, `accent-fg`) means verified, primary action or live. Success is a separate token.
- Theme: `data-theme="dark|light"` on any element. Density: `data-density="comfortable|compact"`.

Fonts: Geist and Geist Mono (SIL OFL 1.1), shipped through the `geist` package.
