"use client";

import { createContext, useContext, type ReactNode } from "react";

/**
 * Every string a component writes on its own (close buttons, screen-reader text, pagination).
 * Components never hard-code copy: they read it from here, so an app can pass French or
 * Kinyarwanda once at the root. Text the product writes (labels, titles) always comes in as props.
 */
export const EN_STRINGS = {
  close: "Close",
  dismiss: "Dismiss",
  loading: "Loading",
  checking: "Checking the record",
  copy: "Copy",
  copied: "Copied",
  required: "required",
  optional: "optional",
  clearSelection: "Clear selection",
  noResults: "No results",
  search: "Search",
  select: "Select",
  breadcrumb: "Breadcrumb",
  pagination: "Pagination",
  previous: "Previous",
  next: "Next",
  previousPage: "Go to previous page",
  nextPage: "Go to next page",
  page: (n: number) => `Page ${n}`,
  pageOf: (n: number, total: number) => `Page ${n} of ${total}`,
  morePages: "More pages",
  otpCell: (n: number, total: number) => `Digit ${n} of ${total}`,
  otpComplete: "Code complete",
  moreAvatars: (n: number) => `${n} more`,
  notifications: "Notifications",
  progress: (pct: number) => `${pct}%`,
  remove: (label: string) => `Remove ${label}`,
  dragToClose: "Drag down to close",
} as const;

export type CipherStrings = { [K in keyof typeof EN_STRINGS]: (typeof EN_STRINGS)[K] extends (...a: infer A) => string ? (...a: A) => string : string };

const StringsCtx = createContext<CipherStrings>(EN_STRINGS);

/** Pass a partial set to translate. Anything left out stays English. */
export function StringsProvider({ strings, children }: { strings: Partial<CipherStrings>; children: ReactNode }) {
  const parent = useContext(StringsCtx);
  return <StringsCtx.Provider value={{ ...parent, ...strings }}>{children}</StringsCtx.Provider>;
}

export function useStrings() {
  return useContext(StringsCtx);
}
