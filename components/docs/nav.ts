import { COMPONENT_LIST } from "./component-list";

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
      { href: "/patterns", label: "Patterns", pending: "Step 4" },
      { href: "/screens", label: "Screens", pending: "Step 4" },
    ],
  },
  {
    title: "Components",
    items: COMPONENT_LIST.map(([slug, label]) => ({ href: `/components/${slug}`, label })),
  },
];
