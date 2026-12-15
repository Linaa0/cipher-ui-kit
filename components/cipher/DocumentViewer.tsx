"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Seal } from "@/components/seal/Seal";
import { MOTION_TOKENS } from "@/tokens/dist/motion";
import { useCipherMotion } from "@/components/motion/useCipherMotion";
import { IconButton } from "@/components/ui/IconButton";
import { Button } from "@/components/ui/Button";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";

export interface DocPage {
  id: string;
  /** The page itself: an <img>, a canvas or an SVG. Rendered at the page's aspect ratio. */
  content: ReactNode;
  /** Smaller version for the thumbnail rail. Falls back to content. */
  thumb?: ReactNode;
}

export type TamperResult = "match" | "mismatch";

export interface DocumentViewerProps {
  pages: DocPage[];
  /** Runs the check. Resolve "match" when the file hash equals the registered hash. */
  onTamperCheck?: () => Promise<TamperResult>;
  /** Width / height of a page. A4 portrait by default. */
  aspect?: number;
  title?: ReactNode;
  className?: string;
}

const ZOOMS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/**
 * Document viewer with page thumbnails, zoom and a tamper check. The check sweeps a scan line over
 * the page (brand register, the moment of verification) and stamps the seal when the hash matches.
 */
export function DocumentViewer({ pages, onTamperCheck, aspect = 210 / 297, title, className }: DocumentViewerProps) {
  const s = useStrings();
  const { reduced } = useCipherMotion();
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(2);
  const [check, setCheck] = useState<"idle" | "running" | TamperResult>("idle");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const run = async () => {
    if (!onTamperCheck || check === "running") return;
    setCheck("running");
    const started = performance.now();
    const result = await onTamperCheck();
    // Let the sweep finish so the stamp lands after the line has passed the page.
    const wait = reduced ? 0 : Math.max(0, MOTION_TOKENS.duration.narrative * 1000 - (performance.now() - started));
    timer.current = window.setTimeout(() => setCheck(result), wait);
  };

  const current = pages[page];
  return (
    <div className={cn("grid overflow-hidden rounded-lg border border-line bg-raised md:grid-cols-[7rem_1fr]", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2 md:col-span-2">
        <p className="min-w-0 truncate text-label text-fg">{title}</p>
        <div className="flex items-center gap-1">
          <IconButton size="sm" label={s.zoomOut} disabled={zoom === 0} onClick={() => setZoom((z) => Math.max(0, z - 1))} icon={<span aria-hidden className="text-body-m">−</span>} />
          <span className="w-12 text-center text-caption tabular text-fg-secondary">{s.zoomLevel(Math.round(ZOOMS[zoom] * 100))}</span>
          <IconButton size="sm" label={s.zoomIn} disabled={zoom === ZOOMS.length - 1} onClick={() => setZoom((z) => Math.min(ZOOMS.length - 1, z + 1))} icon={<span aria-hidden className="text-body-m">+</span>} />
          {onTamperCheck && (
            <Button size="sm" variant="verify" className="ms-2" loading={check === "running"} loadingLabel={s.checking} onClick={run}>
              {s.tamperCheck}
            </Button>
          )}
        </div>
      </div>

      <ol aria-label={s.pages} className="hidden max-h-[36rem] gap-3 overflow-y-auto border-e border-line p-3 md:grid md:content-start">
        {pages.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setPage(i)}
              aria-current={i === page ? "page" : undefined}
              className={cn(
                "block w-full overflow-hidden rounded-sm border bg-base transition-colors duration-instant ease-standard",
                i === page ? "border-fg" : "border-line hover:border-line-strong",
              )}
              style={{ aspectRatio: aspect }}
            >
              <span aria-hidden className="pointer-events-none block h-full w-full">
                {p.thumb ?? p.content}
              </span>
              <span className="sr-only">{s.pageN(i + 1)}</span>
            </button>
            <span aria-hidden className="mt-1 block text-center text-caption tabular text-fg-tertiary">
              {i + 1}
            </span>
          </li>
        ))}
      </ol>

      <div role="region" aria-label={s.pageN(page + 1)} tabIndex={0} className="max-h-[36rem] overflow-auto bg-inset p-6">
        <div className="relative mx-auto overflow-hidden bg-raised shadow-overlay" style={{ width: `${ZOOMS[zoom] * 100}%`, maxWidth: "none", aspectRatio: aspect }} data-theme="light">
          {current?.content}
          <span aria-hidden className="cx-tamper-sweep" data-run={check === "running" || undefined} />
          {(check === "match" || check === "mismatch") && (
            <span className="cx-stamp absolute bottom-[8%] end-[8%] flex flex-col items-center gap-1 rounded-md border border-line bg-raised/90 px-3 py-2">
              <Seal state={check === "match" ? "verified" : "disputed"} size={48} decorative />
              <span className="eyebrow text-overline text-fg-secondary">{check === "match" ? s.tamperMatch : s.tamperMismatch}</span>
            </span>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {check === "match" ? s.tamperMatch : check === "mismatch" ? s.tamperMismatch : check === "running" ? s.checking : ""}
      </p>
    </div>
  );
}
