"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, FileCheck2, FileText, Home, Landmark, Map, Search, Users } from "lucide-react";
import { AppShell, type ShellNavItem, type ShellProduct } from "@/components/cipher/AppShell";
import type { Product } from "@/components/cipher/RecordCard";
import { StatTile } from "@/components/cipher/StatTile";
import { Breadcrumbs } from "@/components/ui/Navigation";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { Avatar } from "@/components/ui/Avatar";
import { Kbd } from "@/components/ui/Display";
import { Icon } from "@/components/icon/Icon";
import type { Demo } from "./types";

const PRODUCTS: ShellProduct[] = [
  { id: "land", name: "Cipher Land", icon: <Icon icon={Map} size="sm" /> },
  { id: "capital", name: "Cipher Capital", icon: <Icon icon={Landmark} size="sm" /> },
  { id: "permit", name: "Cipher Permit", icon: <Icon icon={FileCheck2} size="sm" /> },
];
const NAV: ShellNavItem[] = [
  { id: "home", label: "Overview", href: "#", icon: <Icon icon={Home} size="sm" />, mobile: true },
  { id: "records", label: "Records", href: "#", icon: <Icon icon={FileText} size="sm" />, count: 128, mobile: true },
  { id: "reviews", label: "Reviews", href: "#", icon: <Icon icon={FileCheck2} size="sm" />, count: 6, mobile: true },
  { id: "people", label: "People", href: "#", icon: <Icon icon={Users} size="sm" />, mobile: true },
];

function ShellPreview() {
  const [product, setProduct] = useState<Product>("land");
  const [current, setCurrent] = useState("records");
  const name = PRODUCTS.find((p) => p.id === product)!.name;
  // The shell normally fills the window; in a narrow docs card, start collapsed so the main column has room.
  const box = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e.contentRect.width < 720 && setCollapsed(true));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="h-[34rem] overflow-hidden rounded-lg border border-line [transform:translateZ(0)]">
      <div className="h-full overflow-auto">
        <AppShell
          products={PRODUCTS}
          product={product}
          onProductChange={setProduct}
          nav={NAV}
          current={current}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          renderLink={(item, children, className) => (
            <button type="button" onClick={() => setCurrent(item.id)} className={`${className} w-full`} aria-current={item.id === current ? "page" : undefined}>
              {children}
            </button>
          )}
          breadcrumb={<Breadcrumbs items={[{ label: name, href: "#" }, { label: NAV.find((n) => n.id === current)!.label }]} />}
          search={
            <Button size="sm" variant="secondary" icon={<Icon icon={Search} size="sm" />} className="hidden @xl:inline-flex">
              Search <span className="ms-2 flex gap-1"><Kbd>Ctrl</Kbd><Kbd>K</Kbd></span>
            </Button>
          }
          actions={<IconButton label="Notifications" icon={<Icon icon={Bell} size="sm" />} />}
          account={
            <div className="flex items-center gap-2">
              <Avatar name="Gasabo Land Office" kind="org" size="sm" />
              <span className="truncate text-caption text-fg-secondary">Gasabo Land Office</span>
            </div>
          }
          className="min-h-full [&_aside]:h-[34rem] [&_nav.fixed]:absolute"
        >
          <div className="grid gap-4 p-6 md:grid-cols-2">
            <StatTile label="Records verified" value="1,284" delta="3.1%" trend="up" positive footnote="This month" />
            <StatTile label="Awaiting review" value="6" footnote="Oldest: 2 days" series={product === "capital" ? [3, 5, 4, 6, 8, 7, 6] : undefined} />
          </div>
        </AppShell>
      </div>
    </div>
  );
}

export const DEMOS: Record<string, Demo> = {
  "app-shell": { preview: ShellPreview },
};

/** Renders one demo by slug. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
