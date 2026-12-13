// Motion presets for Motion for React, built only from tokens (tokens/tokens.json -> tokens/dist/motion.ts).
// Two registers:
//   product: every app surface. instant / fast / base / slow, opacity and transform only.
//   brand:   marketing, onboarding and the moment of verification. May use `narrative` (700ms).
import type { Transition, Variants } from "motion/react";
import { MOTION_TOKENS as T } from "@/tokens/dist/motion";

type Bezier = [number, number, number, number];
const bez = (k: keyof typeof T.ease) => [...T.ease[k]] as Bezier;

export const duration = T.duration;
export const ease = {
  standard: bez("standard"),
  enter: bez("enter"),
  exit: bez("exit"),
  /** The seal locking into Verified. Nowhere else. */
  lock: bez("lock"),
};
export const distance = T.distance;

/** Springs for drag, layout and sheets. All at or near critical damping: no visible bounce. */
export const spring = {
  snappy: { type: "spring", ...T.spring.snappy },
  smooth: { type: "spring", ...T.spring.smooth },
  gentle: { type: "spring", ...T.spring.gentle },
} as const satisfies Record<string, Transition>;

export type DurationName = keyof typeof T.duration;
export type ProductDuration = Exclude<DurationName, "narrative">;

/** Entry transition. Decelerates in. */
export const enter = (d: DurationName = "base", delay = 0): Transition => ({ duration: T.duration[d], ease: ease.enter, delay });
/** Exit transition. Accelerates out at 70% of the entry duration, so leaving never feels slower than arriving. */
export const exit = (d: DurationName = "base"): Transition => ({ duration: T.duration[d] * T.exitRatio, ease: ease.exit });
/** Everything else that moves or fades. */
export const standard = (d: DurationName = "base"): Transition => ({ duration: T.duration[d], ease: ease.standard });

/** Delay for the i-th child of a list. Capped so long lists never wait. */
export const staggerDelay = (i: number) => Math.min(i, T.stagger.max) * T.stagger.list;
export const stagger = { list: T.stagger.list, max: T.stagger.max };

/** Fade and rise by a token distance. The default enter for panels and rows. */
export const fadeRise = (d: keyof typeof T.distance = "sm", dur: DurationName = "base"): Variants => ({
  hidden: { opacity: 0, y: T.distance[d] },
  shown: (i: number = 0) => ({ opacity: 1, y: 0, transition: enter(dur, staggerDelay(i)) }),
  gone: { opacity: 0, y: -T.distance[d] / 2, transition: exit(dur) },
});

/** Container that waits for itself, then lets children stagger in after it. */
export const container: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { ...enter("fast"), when: "beforeChildren", staggerChildren: T.stagger.list } },
  gone: { opacity: 0, transition: { ...exit("fast"), when: "afterChildren" } },
};

export type Side = "top" | "right" | "bottom" | "left";
/** Transform origin on the edge that faces the trigger, so a popover grows out of what opened it. */
export const originFor = (side: Side, align: "start" | "center" | "end" = "center") => {
  const a = align === "start" ? "0%" : align === "end" ? "100%" : "50%";
  return {
    top: `${a} 100%`,
    bottom: `${a} 0%`,
    left: `100% ${a}`,
    right: `0% ${a}`,
  }[side];
};

/** Reduced-motion version of any transition: a short fade with no movement. */
export const reducedFade: Transition = { duration: T.duration.fast, ease: ease.standard };

export const MOTION = { duration, ease, spring, distance, stagger, enter, exit, standard, staggerDelay, fadeRise, container, originFor, reducedFade };
