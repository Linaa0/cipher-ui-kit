"use client";

import dynamic from "next/dynamic";

// Each pattern loads on its own, so the page's first load stays small.
const VIEWS = {
  forms: dynamic(() => import("./PatternDemos").then((m) => m.FormPattern)),
  empty: dynamic(() => import("./PatternDemos").then((m) => m.EmptyPatterns)),
  loading: dynamic(() => import("./PatternDemos").then((m) => m.LoadingPatterns)),
  errors: dynamic(() => import("./PatternDemos").then((m) => m.ErrorPatterns)),
  notifications: dynamic(() => import("./PatternDemos").then((m) => m.NotificationPatterns)),
};

export function PatternView({ id }: { id: string }) {
  const V = VIEWS[id as keyof typeof VIEWS];
  return V ? <V /> : null;
}
