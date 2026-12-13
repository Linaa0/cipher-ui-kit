"use client";

import { useReducedMotionConfig, type Transition } from "motion/react";
import { reducedFade } from "./presets";

/**
 * Reduced-motion aware helpers, so no component has to remember the rule.
 * `reduced` is true when the OS asks for it, or when a MotionProvider forces it (docs previews).
 * `t(transition)` swaps any transition for a short fade. `offset(px)` drops movement to zero.
 */
export function useCipherMotion() {
  const reduced = useReducedMotionConfig() ?? false;
  return {
    reduced,
    t: (transition: Transition): Transition => (reduced ? reducedFade : transition),
    offset: (px: number) => (reduced ? 0 : px),
  };
}
