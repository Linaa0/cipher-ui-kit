"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { Bell, FileCheck2, FileText, Home, KeyRound, Landmark, LayoutGrid, Map, Moon, Rows3, Rows4, Search, Sun, Users, Wallet } from "lucide-react";
import { AppShell, type ShellNavItem, type ShellProduct } from "@/components/cipher/AppShell";
import type { CommandGroup } from "@/components/cipher/CommandPalette";
import { useCommandShortcut } from "@/components/cipher/useCommandShortcut";
import type { Product } from "@/components/cipher/RecordCard";
import { Breadcrumbs } from "@/components/ui/Navigation";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { Avatar } from "@/components/ui/Avatar";
import { Kbd } from "@/components/ui/Display";

import { Icon } from "@/components/icon/Icon";

// The palette (cmdk + dialog) and the toaster load after the page, not with it.
const CommandPalette = dynamic(() => import("@/components/cipher/CommandPalette").then((m) => m.CommandPalette));
const Toaster = dynamic(() => import("@/components/ui/Toast").then((m) => m.Toaster));

export const PRODUCTS: ShellProduct[] = [
  { id: "land", name: "Cipher Land", icon: <Icon icon={Map} size="sm" /> },
  { id: "capital", name: "Cipher Capital", icon: <Icon icon={Landmark} size="sm" /> },
  { id: "permit", name: "Cipher Permit", icon: <Icon icon={FileCheck2} size="sm" /> },
];

const NAV: Record<Product, ShellNavItem[]> = {
  land: [
    { id: "home", label: "Overview", href: "/screens/land-record", icon: <Icon icon={Home} size="sm" />, mobile: true },
    { id: "records", label: "Records", href: "/screens/land-record", icon: <Icon icon={FileText} size="sm" />, count: 1284, mobile: true },
    { id: "verify", label: "Verify", href: "/screens/verify", icon: <Icon icon={KeyRound} size="sm" />, mobile: true },
    { id: "people", label: "People", href: "/screens/land-record", icon: <Icon icon={Users} size="sm" />, mobile: true },
  ],
  capital: [
    { id: "home", label: "Portfolio", href: "/screens/capital", icon: <Icon icon={LayoutGrid} size="sm" />, mobile: true },
    { id: "loans", label: "Loans", href: "/screens/capital", icon: <Icon icon={Wallet} size="sm" />, count: 312, mobile: true },
    { id: "collateral", label: "Collateral", href: "/screens/capital", icon: <Icon icon={Map} size="sm" />, mobile: true },
    { id: "people", label: "Borrowers", href: "/screens/capital", icon: <Icon icon={Users} size="sm" />, mobile: true },
  ],
  permit: [
    { id: "home", label: "Overview", href: "/screens/permit", icon: <Icon icon={Home} size="sm" />, mobile: true },
    { id: "apply", label: "New application", href: "/screens/permit", icon: <Icon icon={FileCheck2} size="sm" />, mobile: true },
    { id: "applications", label: "Applications", href: "/screens/permit", icon: <Icon icon={FileText} size="sm" />, count: 4, mobile: true },
  ],
};

const HOME: Record<Product, string> = { land: "/screens/land-record", capital: "/screens/capital", permit: "/screens/permit" };

/** Theme and density toggles for the top bar. Same storage keys as the docs site. */
function DisplayControls() {
  const [theme, setTheme] = useState("dark");
  const [density, setDensity] = useState("comfortable");
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme ?? "dark");
    setDensity(document.documentElement.dataset.density ?? "comfortable");
  }, []);
  const set = (key: "theme" | "density", v: string) => {
    document.documentElement.dataset[key] = v;
    localStorage.setItem(`cx-${key}`, v);
    if (key === "theme") setTheme(v);
    else setDensity(v);
  };
  return (
    <>
      <IconButton
        label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        icon={<Icon icon={theme === "dark" ? Sun : Moon} size="sm" />}
        onClick={() => set("theme", theme === "dark" ? "light" : "dark")}
      />
      <IconButton
        label={density === "comfortable" ? "Switch to compact density" : "Switch to comfortable density"}
        icon={<Icon icon={density === "comfortable" ? Rows4 : Rows3} size="sm" />}
        onClick={() => set("density", density === "comfortable" ? "compact" : "comfortable")}
      />
    </>
  );
}

export interface ScreenFrameProps {
  product: Product;
  current: string;
  crumbs: { label: string; href?: string }[];
  /** Extra palette groups for this screen (records, actions). */
  commands?: CommandGroup[];
  children: ReactNode;
}

/** The product app around each full screen: AppShell, Ctrl+K palette, theme and density, toasts. */
export function ScreenFrame({ product, current, crumbs, commands = [], children }: ScreenFrameProps) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  useCommandShortcut(setOpen);
  useEffect(() => {
    if (open) setUsed(true);
  }, [open]);
  const go = (href: string) => () => (window.location.href = href);
  const groups: CommandGroup[] = [
    ...commands,
    {
      heading: "Go to",
      items: [
        { id: "go-land", label: "Land record detail", meta: "Cipher Land", icon: <Icon icon={Map} size="sm" />, onSelect: go("/screens/land-record") },
        { id: "go-capital", label: "Portfolio dashboard", meta: "Cipher Capital", icon: <Icon icon={Landmark} size="sm" />, onSelect: go("/screens/capital") },
        { id: "go-permit", label: "Permit application", meta: "Cipher Permit", icon: <Icon icon={FileCheck2} size="sm" />, onSelect: go("/screens/permit") },
        { id: "go-verify", label: "Verify by QR", meta: "Phone", icon: <Icon icon={KeyRound} size="sm" />, onSelect: go("/screens/verify") },
        { id: "go-kit", label: "Back to the design system", icon: <Icon icon={LayoutGrid} size="sm" />, onSelect: go("/screens") },
      ],
    },
  ];
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-overlay focus:px-4 focus:py-3 focus:text-label">
        Skip to content
      </a>
      <AppShell
        products={PRODUCTS}
        product={product}
        onProductChange={(p) => (window.location.href = HOME[p])}
        nav={NAV[product]}
        current={current}
        renderLink={(item, kids, className) => (
          <Link href={item.href} className={className} aria-current={item.id === current ? "page" : undefined}>
            {kids}
          </Link>
        )}
        breadcrumb={
          <Breadcrumbs
            items={crumbs}
            renderLink={(href, kids, className) => (
              <Link href={href} className={className}>
                {kids}
              </Link>
            )}
          />
        }
        search={
          <>
            <Button size="sm" variant="secondary" icon={<Icon icon={Search} size="sm" />} onClick={() => setOpen(true)} className="hidden @2xl:inline-flex">
              Search
              <span className="ms-3 flex gap-1">
                <Kbd>Ctrl</Kbd>
                <Kbd>K</Kbd>
              </span>
            </Button>
            <IconButton label="Search" icon={<Icon icon={Search} size="sm" />} onClick={() => setOpen(true)} className="@2xl:hidden" />
          </>
        }
        actions={
          <>
            <DisplayControls />
            <IconButton label="Notifications" icon={<Icon icon={Bell} size="sm" />} />
          </>
        }
        account={
          <div className="flex min-w-0 items-center gap-2">
            <Avatar name="Gasabo Land Office" kind="org" size="sm" />
            <span className="min-w-0 truncate text-caption text-fg-secondary">Gasabo Land Office</span>
          </div>
        }
        className="min-h-dvh"
      >
        {children}
      </AppShell>
      {used && <CommandPalette open={open} onOpenChange={setOpen} groups={groups} />}
      <Toaster />
    </>
  );
}
