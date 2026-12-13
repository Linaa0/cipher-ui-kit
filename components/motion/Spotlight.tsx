"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

export interface SpotlightProps extends HTMLAttributes<HTMLDivElement> {
  /** Tints the light toward malachite. Only on verified content. */
  verified?: boolean;
  children: ReactNode;
}

/**
 * Pointer-tracked border light. The pointer position goes into CSS variables inside
 * requestAnimationFrame, never into React state, so moving the mouse never re-renders.
 * Touch and pen get nothing: there is no hover to track. Styles live in components/motion/motion.css.
 */
export function Spotlight({ verified = false, className, children, ...rest }: SpotlightProps) {
  const ref = useSpotlight<HTMLDivElement>();
  return (
    <div
      ref={ref}
      {...rest}
      data-spotlight={verified ? "verified" : ""}
      className={["cx-spotlight", className].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}

/** The hook behind Spotlight, for components that already own their root element. */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      el.style.setProperty("--cx-spot-x", `${x}px`);
      el.style.setProperty("--cx-spot-y", `${y}px`);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") el.dataset.lit = "";
    };
    const leave = () => {
      delete el.dataset.lit;
    };
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}
