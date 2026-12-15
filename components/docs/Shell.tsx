"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { Lockup } from "@/components/brand/Wordmark";
import { Icon } from "@/components/icon/Icon";
import { NAV } from "./nav";
import { ThemeControls } from "./ThemeControls";

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navId = useId();

  useEffect(() => setOpen(false), [pathname]);

  // Full screens (/screens/…) are product apps with their own shell.
  if (pathname.startsWith("/screens/") || pathname === "/landing") return <>{children}</>;

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[264px_1fr]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-overlay focus:px-4 focus:py-3 focus:text-label"
      >
        Skip to content
      </a>

      {/* top bar, mobile and tablet */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-base px-4 lg:hidden">
        <Link href="/" className="inline-flex min-h-tap items-center rounded-sm" aria-label="Cipher Design System, overview">
          <Lockup height={13} />
        </Link>
        <button
          type="button"
          className="inline-flex min-h-tap min-w-tap items-center justify-center rounded-md text-fg hover:bg-hover"
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon icon={open ? X : Menu} size="lg" />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </header>

      <div className="lg:border-r lg:border-line lg:bg-raised">
      <aside
        id={navId}
        className={[
          "border-line bg-raised lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col",
          open ? "block border-b" : "hidden lg:flex",
        ].join(" ")}
      >
        <div className="hidden h-16 items-center border-b border-line px-6 lg:flex">
          <Link href="/" className="inline-flex items-center rounded-sm" aria-label="Cipher Design System, overview">
            <Lockup height={14} />
          </Link>
          <span className="ml-auto font-mono text-mono-s text-fg-tertiary">v0.7</span>
        </div>
        <nav aria-label="Documentation" className="flex-1 overflow-y-auto px-3 py-4">
          {NAV.map((group) => (
            <div key={group.title} className="mb-5">
              <p className="eyebrow px-3 pb-2 text-overline text-fg-tertiary">{group.title}</p>
              <ul>
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  if (item.pending) {
                    return (
                      <li key={item.href}>
                        <span className="flex min-h-10 items-center justify-between rounded-md px-3 text-body-s text-fg-tertiary">
                          {item.label}
                          <span className="font-mono text-mono-s">{item.pending}</span>
                        </span>
                      </li>
                    );
                  }
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={[
                          "relative flex min-h-10 items-center rounded-md px-3 text-body-s transition-colors duration-fast ease-standard",
                          active ? "bg-hover text-fg" : "text-fg-secondary hover:bg-hover hover:text-fg",
                        ].join(" ")}
                      >
                        {active && <span aria-hidden className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent" />}
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-line p-4">
          <ThemeControls />
        </div>
      </aside>
      </div>

      <main id="main" className="min-w-0" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
