"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import * as m from "motion/react-m";
import { useScroll, useTransform } from "motion/react";
import { useCipherMotion } from "./useCipherMotion";
import { distance } from "./presets";

export interface RevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Brand register only. Content fades and rises as it scrolls into view.
 * Uses CSS scroll-driven animations (animation-timeline: view()) where the browser has them,
 * and Motion's useScroll where it does not. With reduced motion it is simply there.
 */
export function Reveal({ children, className }: RevealProps) {
  const [native, setNative] = useState(true);
  useEffect(() => {
    setNative(typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()"));
  }, []);
  if (native) return <div className={["cx-reveal", className].filter(Boolean).join(" ")}>{children}</div>;
  return <ScrollFallback className={className}>{children}</ScrollFallback>;
}

function ScrollFallback({ children, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useCipherMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 60%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [distance.md * 3, 0]);
  return (
    <m.div ref={ref} className={className} style={reduced ? undefined : { opacity, y }}>
      {children}
    </m.div>
  );
}
