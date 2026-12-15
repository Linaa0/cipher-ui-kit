# Changelog

All notable changes to the Cipher UI Kit. The kit follows [semantic versioning](https://semver.org): breaking token or component API changes bump the major version once the kit reaches 1.0.

## Unreleased

### Added
- `scripts/sync.mjs`: copies the kit into a product's app, and updates that copy later.
- `docs/using-the-kit.md`: how products start from the kit, update it and add to it.

### Changed
- Review screenshots are no longer kept in Git.

## 0.7.1 · 15 Dec 2026 · First deploy

### Fixed
- `ActivityFeed` printed times in the server's zone and then the browser's, which caused a hydration error once deployed. It now takes `timeZone` (default `Africa/Kigali`) and prints the same text in both.

### Added
- `.vercelignore`, so review screenshots are not uploaded with the site.

## 0.7.0 · 15 Dec 2026 · Brand blocks and landing page (Phase 5)

### Added
- **Brand blocks in `components/blocks`**, copy always passed as props: `Hero` with `AssemblingSeal` (lattice points leave the Imigongo field, travel into the rings, the seal settles; CSS only, about 1.3s, finished seal under reduced motion), `BentoGrid` and `BentoCell` (live components as illustrations), `ScrollStory` (pinned visual that follows the step in view; no scroll-jacking), `TrustStrip`, `Testimonial`, `Pricing` (period toggle rolls the prices), `Faq`, `Footer`, `BlockSection`.
- **`/blocks`** docs page and **`/landing`**, a full marketing page composed only from blocks and kit components. All company facts and quotes on it are labelled as sample copy.
- **Overview:** the hero seal now assembles from the lattice; a Library section links components, patterns, screens, blocks and the landing page.

## 0.6.0 · 15 Dec 2026 · Patterns and screens (Phase 4)

### Added
- **`/patterns`:** forms (error summary that takes focus and links to fields, errors that clear as they are fixed), empty states (first use, no results, nothing new, no access), loading (layout-matched skeletons, the seal loader only while checking), errors (field, section, offline, and Disputed as an honest answer), notifications (toast vs notice vs feed). Live examples and rules for each.
- **`/screens`** with four full screens outside the docs chrome: Land record detail (desktop), Verify by QR (phone, with a type-the-ID drawer), Capital portfolio dashboard, and a Permit application flow. Each has Ctrl+K search, theme and density toggles in the top bar, and a skip link.
- `Notice` (`components/ui/Notice.tsx`): inline notice in four tones; danger and warning are announced.
- `VerificationFlow` gains `outcome` (default `verified`): any other state ends with that seal and no lock-in, so a submitted application ends Pending.
- `DataTable` gains `defaultSort`.

## 0.5.0 · 13 Dec 2026 · Cipher components (Phase 3)

### Added
- **14 Cipher signature components in `components/cipher`**, each imported from its own file (`index.ts` lists them). They use only `components/ui`, `components/seal`, `components/motion` and tokens.
  - Signature: `SealBadge` (micro and small optical sizes, optional verifier), `HashChip` (middle truncation, copy with a check morph) and `Fingerprint` (a deterministic Imigongo identicon per hash), `RecordCard` (Land, Capital and Permit variants; pointer spotlight and 1px lift), `ProofPanel` (chain of custody with diamond markers, a line that draws in on scroll, expandable hash and signature).
  - Flows: `VerificationFlow` (submit, review, attest, sealed; the seal locks in and the record card rises into place), `VerifyByQr` (seal-ring viewfinder, scan line, rising result sheet; you supply the camera feed), `DocumentViewer` (thumbnails, zoom, a tamper check that sweeps the page and stamps the seal), `ParcelMap` (SVG plot, hairline neighbours, mono corner coordinates, accent fill only when verified).
  - Data: `DataTable` (virtualised for 10,000 rows, sortable, sticky header, pointer and keyboard column resize, selection, seal column, row expansion, lattice loading, error and empty states), `CommandPalette` and `useCommandShortcut` (Ctrl+K / ⌘K, grouped results, recent items, glass, scale-and-fade from the centre), `ActivityFeed` (grouped by day, relative times with the absolute time on hover and focus, live entries slide in; audit variant), `StatTile` and `Sparkline` (rolling tabular digits, delta that knows whether up is good), `EmptyState` (four Imigongo motifs, one action).
  - Shell: `AppShell` (collapsible sidebar with product switcher, top bar slots for breadcrumb, search and controls, mobile bottom tab bar).
- **Strings:** about 50 new keys in `EN_STRINGS` for the Cipher components (copy hash, chain of custody, tamper check results, table controls, relative-day labels …).
- **Docs:** a page for each component under Signature, Flows, Data and Shell; the sidebar lists Cipher components before primitives.
- **Tests:** 20 new interaction checks (hash copy, palette search by ID segment, table sort, resize, expansion and scrolling to row 10,000, the sealed flow, tamper check, QR result on a phone, shell collapse and product switch, live feed entry).

### Changed
- Breadcrumb links are at least 24px tall (WCAG 2.2 target size).

### Dependencies
None new. `@tanstack/react-virtual`, `cmdk` and `@radix-ui/react-collapsible` were already installed and are now used here.

## 0.4.0 · 13 Dec 2026 · Primitives (Phase 2)

### Added
- **30 primitives in `components/ui`**, exported from `components/ui/index.ts`. No imports from the docs site, so the folder can move to `packages/ui` later.
  - Actions: `Button` (primary, secondary, ghost, danger, verify; sm, md, lg; loading with the seal loader at a fixed width; `asChild`; `keyAction` diamond focus), `IconButton` (required label that doubles as its tooltip), `Kbd`.
  - Inputs: `Field` (label, hint, animated error, required and optional), `Input`, `Textarea`, `Select`, `Combobox` (substring search on name and meta), `Checkbox`, `RadioGroup`, `Switch`, `OtpInput` (paste, SMS autofill, success flash on the accent ring).
  - Navigation: `SegmentedControl` and `Tabs` with a sliding shared-layout indicator, `Breadcrumbs` (collapse on phones), `Pagination` (“Page 3 of 12” on phones), `Accordion`.
  - Overlays: `Tooltip`, `Popover`, `Menu` (dropdown), `ContextMenu`, `Dialog`, `Sheet`, `Drawer` (drag to dismiss), `Toaster` and `toast` (with `toast.seal` for verification events).
  - Display: `Badge`, `Tag`, `Avatar`, `AvatarStack`, `Skeleton`, `Progress`, `Divider`.
- **Compound components** (`Tabs.List`, `Dialog.Content`, `Menu.Item` …), controlled and uncontrolled modes, `className` merging through `cn` (tailwind-merge taught the token class names).
- **Strings provider** (`StringsProvider`, `useStrings`): every built-in string (close, loading, page 3 of 12 …) can be translated; components hold no hard-coded copy.
- **Tokens:** `motion.delay.{tooltip, tooltip-skip, feedback, toast}`; `tokens/dist/tailwind-names.ts`; `COMPONENT_NUMBERS.stackGap`.
- **Docs:** `/components` index of live previews and one page per component with status, preview, states, props, keyboard map, motion spec, rules and copyable code.
- `scripts/interactions.mjs`: keyboard, overlay, OTP, drawer-drag and toast checks, with axe while overlays are open.
- `SealLoader` gains `tone="current"` so it takes the button's text color.

### Changed
- The Library nav links to Components; a Components group lists every page.
- Dropdown menus are non-modal by default (`modal` prop to opt in), so the page is not hidden from screen readers while it stays focusable.

### Dependencies
None new. `@radix-ui/react-tooltip` and `@radix-ui/react-toggle-group` are now used.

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
