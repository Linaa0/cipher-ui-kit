"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { standard } from "./presets";

// Features load in their own chunk after hydration, so Motion adds almost nothing to first-load JS.
// Nothing animates on first paint of app pages, so there is never anything waiting on this chunk.
const loadFeatures = () => import("./features").then((m) => m.default);

export interface MotionProviderProps {
  children: ReactNode;
  /** "user" follows prefers-reduced-motion. "always" forces the reduced version (docs previews, tests). */
  reducedMotion?: "user" | "always" | "never";
}

/**
 * Wrap the app once. Every Cipher component animates through `m.*` elements, which stay empty until
 * the features chunk arrives, and every transition respects reduced motion without the component
 * having to remember.
 */
export function MotionProvider({ children, reducedMotion = "user" }: MotionProviderProps) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion={reducedMotion} transition={standard("base")}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
