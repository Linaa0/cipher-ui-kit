# Changelog

All notable changes to the Cipher UI Kit. The kit follows [semantic versioning](https://semver.org): breaking token or component API changes bump the major version once the kit reaches 1.0.

## 0.3.0 · 13 Dec 2026 · Foundations upgrade (Phase 1)

### Added
- **Surface model.** `color.{dark,light}.surface.*` (highlight, glass, glass-solid, spotlight, spotlight-verified, scrim) and material classes `cx-surface-raised`, `cx-surface-overlay`, `cx-surface-modal`.
- **Glass material** (`cx-glass`) for floating chrome, with a solid fallback for browsers without `backdrop-filter` and for `prefers-reduced-transparency`.
- **Light as a material.** Pointer spotlight (`Spotlight`, `useSpotlight`), radial wash (`cx-wash`) and grain (`cx-grain`, brand surfaces only).
- **Signature geometry.** Diamond focus ticks (`cx-focus-diamond`), lattice skeleton (`cx-skeleton`), chevron divider (`cx-divider-chevron`), seal rings as progress (`SealProgress`).
- **Motion tokens.** `motion.duration.narrative` (brand register only), `motion.easing.enter` and `exit`, `motion.spring.snappy/smooth/gentle`, `motion.stagger.list/max`, `motion.distance.sm/md`, `motion.exit-ratio`.
- **Motion presets** in `components/motion/presets.ts`, generated numbers in `tokens/dist/motion.ts`, `MotionProvider` (lazy-loaded Motion features), `useCipherMotion` (reduced motion), `NumberRoll`, `Reveal`, origin-aware pop (`cx-pop`), page transitions with the View Transitions API.
- **Component token tier** (`component.*`), read through `--cx-<component>-<part>` variables, declared on every themed element.
- **Product theming** via `data-product="land|capital|permit"`: illustration tint and four chart series. Never the accent or seal colors.
- `material.*` and `focus.*` tokens.
- Screenshot script covers compact density (`--densities`).
- Research notes in `docs/research.md`.

### Changed
- Elevation 2 and 3 are now three soft layers each (same token paths).
- Motion page: two registers, four curves, springs, and a live demo for each of the 11 techniques, with a reduced-motion preview switch.
- Radius and elevation page: surface model with a v0.2 / v0.3 compare, glass, light and signature geometry.
- Rules updated with approval: glass is allowed on floating chrome only; durations above 360ms are allowed in the brand register only; Imigongo geometry may drive the skeleton, dividers, fingerprints and the hero assembly.

### Dependencies
motion 15.0.2, cmdk 1.1.1, vaul 1.1.2, sonner 2.0.8, @tanstack/react-virtual 3.14.34, tailwind-merge 3.7.3 and Radix primitives for Phase 2 (see `package.json`).

## 0.2.0 · 11 Dec 2026 · Foundations
Tokens, color, typography, layout, radius and elevation, motion, icons, Cipher Seal, logo and Imigongo pattern.

## 0.1.0 · Directions
Three mood directions and the accent candidates.
