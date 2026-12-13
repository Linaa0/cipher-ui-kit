# Research notes, Phase 1 (13 Dec 2026)

Methods, not looks. Nothing here copies another company's visuals, illustrations or copy.
Each technique ends with where it lands in Cipher.

## Linear: 2026 UI refresh
Source: [Behind the latest design refresh](https://linear.app/now/behind-the-latest-design-refresh), [changelog 12 Mar 2026](https://linear.app/changelog/2026-03-12-ui-refresh)

1. **"Structure should be felt, not seen."** Fewer borders, dimmer chrome, smaller and fewer icons, so the work is brighter than the frame around it. *Cipher:* app chrome uses `line-subtle`, the sidebar sits one step dimmer than content, icons stay 16px in dense views.
2. **"Don't compete for attention you haven't earned."** Remove decorative treatments (colored icon backgrounds) that carry no meaning. *Cipher:* already our One Signal rule; extended to the spotlight, which is neutral except on verified content.
3. **Ship behind a flag with a one-click before/after compare.** It makes "did the refresh break this?" a one-click question. *Cipher:* Shape page has a v0.2 / v0.3 surface toggle.

## Vercel Geist
Source: [Geist design system](https://vercel.com/geist)

1. **Materials as named presets.** Radius, fill, stroke and shadow are bundled into a material; components ask for "a menu surface", not four values. *Cipher:* `cx-surface-raised/overlay/modal` and `cx-glass`, backed by component tokens.
2. **Layered shadows that also act as edges.** Several low-alpha layers (contact, near, ambient) read as depth without a heavy blur. *Cipher:* elevation 2 and 3 are now three layers each, plus a 1px inner top highlight.
3. **Component pages as live specimens with every state.** *Cipher:* every docs page in Phase 2 onward follows this.

## Stripe docs and dashboard
Source: [How Stripe builds interactive docs with Markdoc](https://stripe.com/blog/markdoc), [Stripe Apps design](https://docs.stripe.com/stripe-apps/design)

1. **Docs that behave like the product.** Shared components between docs and app, so a docs preview is the real thing. *Cipher:* docs render the real kit components; no screenshots of components.
2. **Content adapts to the reader** (for example, their own test key in samples). *Cipher:* code samples will reflect the selected variant and state in the preview.
3. **Errors say what happened and what to do next.** *Cipher:* error states in Phase 4 always carry one action.

## Apple Human Interface Guidelines, Motion
Source: [HIG: Motion](https://developer.apple.com/design/human-interface-guidelines/motion), [WWDC18 Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/)

1. **Motion keeps people oriented**: show where something came from and where it went. *Cipher:* origin-aware popovers, shared layout from card to detail.
2. **Avoid motion in frequently repeated interactions.** *Cipher:* hover and press are instant or 80ms; only state changes get longer motion.
3. **Interruptible, velocity-aware gestures** (fluid interfaces). *Cipher:* sheets and toasts release with the drag velocity; springs retarget instead of queueing.

## Raycast command UI
Source: [A fresh look and feel](https://raycast.com/blog/a-fresh-look-and-feel), [Raycast manual](https://manual.raycast.com/search-bar)

1. **Instant response.** The palette is usable on the frame it opens; results filter without animation. *Cipher:* command palette opens in `fast`, list filtering never animates.
2. **Uniform rows and one high-contrast selection.** *Cipher:* palette rows share one height per density; the selected row uses `bg-active`, never the accent.
3. **One shortcut from anywhere** ([Superhuman on command palettes](https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/)). *Cipher:* Ctrl/⌘K bound at the app shell level.

## Arc micro-interactions
Source: [Arc design study](https://blakecrosley.com/guides/design/arc) (secondary; Arc has no official design docs and is in maintenance mode)

1. **Organise by context, not recency.** *Cipher:* product switcher (Land, Capital, Permit) is a context, not a tab history.
2. **Soft physical transitions that feel continuous** (sidebar and split views slide as one object). *Cipher:* sidebar collapse and sheets use the `smooth` spring.
3. **Delight concentrated in rare moments** (onboarding), calm everywhere else. *Cipher:* the brand register exists for exactly this: onboarding and the moment of verification.

## Platform checks
- **Next.js 16.5 view transitions** (bundled docs, `node_modules/next/dist/docs/app/guides/view-transitions.md`): React 19.3's `ViewTransition` works with no config; `Link` navigations trigger it; Back/Forward do not.
- **Motion for React** ([reduce bundle size](https://motion.dev/docs/react-reduce-bundle-size), [LazyMotion](https://motion.dev/docs/react-lazy-motion)): `m` components plus `LazyMotion` with async-loaded features keep the initial cost to a few KB. `layoutId` and drag need `domMax`, which we load asynchronously.
- **CSS scroll-driven animations**: `animation-timeline: view()` with `@supports`, Motion `useScroll` as fallback.

## Library versions checked 13 Dec 2026
motion 15.0.2, cmdk 1.1.1, vaul 1.1.2, sonner 2.0.8, @tanstack/react-virtual 3.14.34, tailwind-merge 3.7.3, Radix packages (dialog 1.3.4, popover 1.3.4, dropdown-menu 2.2.4, context-menu 2.4.4, tabs 1.2.4, accordion 1.3.4, select 2.4.4, checkbox 1.4.4, radio-group 1.5.4, switch 1.4.4, avatar 1.3.4, progress 1.2.4, slot 1.5.3, collapsible 1.2.4).
