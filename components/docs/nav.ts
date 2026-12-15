import { COMPONENT_LIST, PRIMITIVE_COUNT } from "./component-list";

export interface NavItem {
  href: string;
  label: string;
  /** Shown but not linked until that step ships. */
  pending?: string;
}
export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV: NavGroup[] = [
  { title: "Start", items: [{ href: "/", label: "Overview" }] },
  {
    title: "Foundations",
    items: [
      { href: "/foundations/color", label: "Color" },
      { href: "/foundations/typography", label: "Typography" },
      { href: "/foundations/layout", label: "Spacing and layout" },
      { href: "/foundations/shape", label: "Radius and elevation" },
      { href: "/foundations/motion", label: "Motion" },
      { href: "/foundations/icons", label: "Icons" },
    ],
  },
  {
    title: "Brand",
    items: [
      { href: "/foundations/seal", label: "Cipher Seal" },
      { href: "/foundations/logo", label: "Logo" },
      { href: "/foundations/pattern", label: "Imigongo pattern" },
    ],
  },
  {
    title: "Library",
    items: [
      { href: "/components", label: "All components" },
      { href: "/patterns", label: "Patterns" },
      { href: "/screens", label: "Screens" },
      { href: "/blocks", label: "Brand blocks" },
      { href: "/landing", label: "Landing page" },
    ],
  },
  {
    title: "Cipher components",
    items: COMPONENT_LIST.slice(PRIMITIVE_COUNT).map(([slug, label]) => ({ href: `/components/${slug}`, label })),
  },
  {
    title: "Primitives",
    items: COMPONENT_LIST.slice(0, PRIMITIVE_COUNT).map(([slug, label]) => ({ href: `/components/${slug}`, label })),
  },
];
