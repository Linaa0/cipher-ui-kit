"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Rasterises an SVG at its real pixel size, then enlarges the bitmap without smoothing,
 * so you see exactly what a 1x screen shows at 16 or 24px.
 */
export function PixelTest({ children, size, scale = 8, label }: { children: ReactNode; size: number; scale?: number; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const src = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const holder = src.current;
    if (!canvas || !holder) return;
    const el = holder.querySelector("svg");
    if (!el) return;
    const clone = el.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const svg = clone.outerHTML;
    const color = getComputedStyle(el).color;
    const data = svg.replace(/currentColor/g, color);
    const img = new Image();
    img.onload = () => {
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      off.getContext("2d")!.drawImage(img, 0, 0, size, size);
      const ctx = canvas.getContext("2d")!;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0, size * scale, size * scale);
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(data);
  }, [size, scale]);
  return (
    <figure className="flex flex-col items-start gap-2">
      <div ref={src} hidden>
        {children}
      </div>
      <canvas
        ref={ref}
        width={size * scale}
        height={size * scale}
        className="rounded-sm border border-line cx-gridlines"
        style={{ backgroundSize: `${scale}px ${scale}px`, imageRendering: "pixelated" }}
        role="img"
        aria-label={`${label}, rendered at ${size}px and enlarged ${scale} times`}
      />
      <figcaption className="font-mono text-mono-s text-fg-tertiary">
        {size}px at 1x, shown {scale}x
      </figcaption>
    </figure>
  );
}
