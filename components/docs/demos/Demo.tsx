"use client";

// Client switch from a docs entry to its demo group. next/dynamic splits each group into its own
// chunk, so a component page loads only the demos it shows (Server Components can't split this way).
import dynamic from "next/dynamic";
import type { DemoGroup } from "@/components/docs/registry";

type ViewProps = { slug: string; part?: "preview" | "states" };
const VIEWS = {
  actions: dynamic<ViewProps>(() => import("./actions").then((m) => m.View)),
  inputs: dynamic<ViewProps>(() => import("./inputs").then((m) => m.View)),
  navigation: dynamic<ViewProps>(() => import("./navigation").then((m) => m.View)),
  overlays: dynamic<ViewProps>(() => import("./overlays").then((m) => m.View)),
  display: dynamic<ViewProps>(() => import("./display").then((m) => m.View)),
  identity: dynamic<ViewProps>(() => import("./identity").then((m) => m.View)),
  flows: dynamic<ViewProps>(() => import("./flows").then((m) => m.View)),
  data: dynamic<ViewProps>(() => import("./data").then((m) => m.View)),
  shell: dynamic<ViewProps>(() => import("./shell").then((m) => m.View)),
};

export function Demo({ group, slug, part }: { group: DemoGroup } & ViewProps) {
  const V = VIEWS[group];
  return <V slug={slug} part={part} />;
}
