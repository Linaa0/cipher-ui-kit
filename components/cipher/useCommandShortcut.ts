"use client";

import { useEffect } from "react";

/**
 * Binds Ctrl+K and ⌘K to toggle a command palette. Lives in its own file so an app can bind the
 * shortcut on first load and fetch the palette itself only when it is first opened.
 */
export function useCommandShortcut(setOpen: (fn: (o: boolean) => boolean) => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey) && !e.altKey) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);
}
