"use client";

import * as m from "motion/react-m";
import { useState, type ReactNode } from "react";
import { spring } from "@/components/motion/presets";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { Menu } from "@/components/ui/Overlays";
import { IconButton } from "@/components/ui/IconButton";
import { Tooltip } from "@/components/ui/Tooltip";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";
import type { Product } from "./RecordCard";

export interface ShellNavItem {
  id: string;
  label: string;
  icon: ReactNode;
  href: string;
  /** Count shown after the label, e.g. pending reviews. */
  count?: number;
  /** Include in the mobile bottom tab bar (keep to 4 or 5). */
  mobile?: boolean;
}

export interface ShellProduct {
  id: Product;
  name: string;
  icon: ReactNode;
}

export interface AppShellProps {
  products: ShellProduct[];
  product: Product;
  onProductChange?: (p: Product) => void;
  nav: ShellNavItem[];
  /** The id of the current nav item. */
  current: string;
  /** Your router's link: (item, children, className) => <Link …>. Defaults to <a>. */
  renderLink?: (item: ShellNavItem, children: ReactNode, className: string) => ReactNode;
  /** Top bar, start: usually Breadcrumbs. */
  breadcrumb?: ReactNode;
  /** Top bar search trigger: usually a button that opens the CommandPalette. */
  search?: ReactNode;
  /** Top bar, end: theme and density controls, account menu. */
  actions?: ReactNode;
  /** Sidebar footer: the signed-in organisation or person. */
  account?: ReactNode;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (c: boolean) => void;
  children: ReactNode;
  className?: string;
}

/**
 * App shell for every Cipher product. Collapsible sidebar with a product switcher, a top bar for
 * breadcrumb, search and controls, and a bottom tab bar on phones. Sets data-product so tints and
 * charts follow the product; the accent never changes.
 */
export function AppShell({
  products,
  product,
  onProductChange,
  nav,
  current,
  renderLink,
  breadcrumb,
  search,
  actions,
  account,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  children,
  className,
}: AppShellProps) {
  const s = useStrings();
  const { t } = useCipherMotion();
  const [inner, setInner] = useState(defaultCollapsed);
  const collapsed = collapsedProp ?? inner;
  const setCollapsed = (c: boolean) => (onCollapsedChange ? onCollapsedChange(c) : setInner(c));
  const active = products.find((p) => p.id === product) ?? products[0];
  const link = (item: ShellNavItem, children: ReactNode, cls: string) =>
    renderLink ? (
      renderLink(item, children, cls)
    ) : (
      <a href={item.href} className={cls} aria-current={item.id === current ? "page" : undefined}>
        {children}
      </a>
    );

  return (
    <div data-product={product} className={cn("grid min-h-full bg-base md:grid-cols-[auto_1fr]", className)}>
      {/* sidebar */}
      <m.aside
        layout
        transition={t(spring.smooth)}
        aria-label={s.navigation}
        className={cn("sticky top-0 hidden h-dvh flex-col border-e border-line bg-raised md:flex", collapsed ? "w-16" : "w-60")}
      >
        <div className="flex h-14 items-center gap-2 border-b border-line px-3">
          <Menu>
            <Menu.Trigger
              aria-label={`${s.switchProduct}: ${active.name}`}
              className="flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-md px-2 text-start text-label text-fg hover:bg-hover"
            >
              <span className="flex h-6 w-6 flex-none items-center justify-center rounded-sm bg-inset text-product-tint">{active.icon}</span>
              {!collapsed && (
                <>
                  <span className="min-w-0 flex-1 truncate">{active.name}</span>
                  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" className="flex-none text-fg-tertiary">
                    <path d="M4 5.5l3-3 3 3M4 8.5l3 3 3-3" />
                  </svg>
                </>
              )}
            </Menu.Trigger>
            <Menu.Content align="start" className="min-w-56">
              <Menu.Label>{s.switchProduct}</Menu.Label>
              {products.map((p) => (
                <Menu.Item key={p.id} data-product={p.id} icon={<span className="text-product-tint">{p.icon}</span>} onSelect={() => onProductChange?.(p.id)}>
                  {p.name}
                </Menu.Item>
              ))}
            </Menu.Content>
          </Menu>
        </div>

        <nav className="flex-1 overflow-y-auto p-2">
          <ul className="grid gap-0.5">
            {nav.map((item) => {
              const isCur = item.id === current;
              const inner = (
                <>
                  <span className="flex h-5 w-5 flex-none items-center justify-center">{item.icon}</span>
                  {!collapsed && <span className="min-w-0 flex-1 truncate text-start">{item.label}</span>}
                  {!collapsed && item.count !== undefined && <span className="text-caption tabular text-fg-tertiary">{item.count}</span>}
                  {collapsed && <span className="sr-only">{item.label}</span>}
                </>
              );
              const cls = cn(
                "relative flex min-h-10 items-center gap-3 rounded-md px-3 text-body-s transition-colors duration-instant ease-standard",
                isCur ? "bg-active text-fg" : "text-fg-secondary hover:bg-hover hover:text-fg",
                collapsed && "justify-center px-0",
              );
              return (
                <li key={item.id}>
                  {collapsed ? (
                    <Tooltip content={item.label} side="right">
                      {link(item, inner, cls)}
                    </Tooltip>
                  ) : (
                    link(item, inner, cls)
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 border-t border-line p-2">
          {!collapsed && <div className="min-w-0 flex-1">{account}</div>}
          <IconButton
            size="sm"
            label={collapsed ? s.expandSidebar : s.collapseSidebar}
            onClick={() => setCollapsed(!collapsed)}
            aria-expanded={!collapsed}
            className={collapsed ? "mx-auto" : undefined}
            icon={
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className={cn("transition-transform duration-base ease-standard rtl:-scale-x-100", collapsed && "rotate-180")}>
                <rect x="2" y="2.5" width="12" height="11" rx="2" />
                <path d="M6 2.5v11M10.5 6.5L9 8l1.5 1.5" />
              </svg>
            }
          />
        </div>
      </m.aside>

      {/* main column */}
      <div className="@container flex min-w-0 flex-col">
        <header className="cx-glass sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-line px-4 md:px-6">
          <div className="min-w-0 flex-1 overflow-hidden">{breadcrumb}</div>
          {search}
          {actions && <div className="flex items-center gap-1">{actions}</div>}
        </header>
        <main id="main" className="min-w-0 flex-1 pb-20 md:pb-0">
          {children}
        </main>
      </div>

      {/* mobile tab bar */}
      <nav aria-label={s.navigation} className="cx-glass fixed inset-x-0 bottom-0 z-30 border-t border-line pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid" style={{ gridTemplateColumns: `repeat(${nav.filter((n) => n.mobile).length || 1}, minmax(0, 1fr))` }}>
          {nav
            .filter((n) => n.mobile)
            .map((item) => (
              <li key={item.id}>
                {link(
                  item,
                  <>
                    <span className="flex h-6 w-6 items-center justify-center">{item.icon}</span>
                    <span className="max-w-full truncate text-overline">{item.label}</span>
                  </>,
                  cn("flex min-h-14 flex-col items-center justify-center gap-0.5 px-1", item.id === current ? "text-fg" : "text-fg-tertiary"),
                )}
              </li>
            ))}
        </ul>
      </nav>
    </div>
  );
}
