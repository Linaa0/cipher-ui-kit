"use client";

import type React from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import * as CB from "@radix-ui/react-checkbox";
import { Fragment, useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Skeleton } from "@/components/ui/Display";
import { Button } from "@/components/ui/Button";
import { useStrings } from "@/components/ui/strings";
import { cn } from "@/components/ui/cn";

export interface Column<T> {
  id: string;
  header: string;
  /** Cell content. */
  cell: (row: T) => ReactNode;
  /** Value used for sorting. Leave undefined to make the column unsortable. */
  sortValue?: (row: T) => string | number;
  /** Starting width in px. Columns can be resized by pointer or keyboard. */
  width?: number;
  minWidth?: number;
  align?: "start" | "end";
  /** Mono for IDs and hashes. */
  mono?: boolean;
}

export type SortState = { id: string; dir: "asc" | "desc" } | null;

export interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowId: (row: T) => string;
  /** Accessible name of the table. */
  label: string;
  /** Row details shown when a row is expanded. Leave undefined for no expansion. */
  expand?: (row: T) => ReactNode;
  selectable?: boolean;
  selected?: Set<string>;
  onSelectedChange?: (ids: Set<string>) => void;
  sort?: SortState;
  /** Initial sort when uncontrolled. */
  defaultSort?: SortState;
  onSortChange?: (s: SortState) => void;
  loading?: boolean;
  error?: ReactNode;
  onRetry?: () => void;
  /** Shown when there are no rows and nothing is loading. Use EmptyState. */
  empty?: ReactNode;
  /** Height of the scroll area. The header sticks to its top. */
  height?: string;
  className?: string;
}

/** Row height from the density token, kept in sync when the density switch changes. */
function useRowHeight(el: React.RefObject<HTMLElement | null>) {
  const [h, setH] = useState(52);
  useEffect(() => {
    const read = () => {
      const v = el.current ? parseFloat(getComputedStyle(el.current).getPropertyValue("--cx-density-row")) : NaN;
      if (!Number.isNaN(v)) setH(v);
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-density"] });
    return () => mo.disconnect();
  }, [el]);
  return h;
}

/**
 * Data table for records. Virtualised (10,000 rows scroll at 60fps), sortable, resizable, selectable,
 * expandable, with a sticky header and density-aware rows. Uses ARIA grid semantics on a div layout
 * so the virtual rows can be positioned with transforms.
 */
export function DataTable<T>({
  rows,
  columns,
  rowId,
  label,
  expand,
  selectable,
  selected: selectedProp,
  onSelectedChange,
  sort: sortProp,
  defaultSort = null,
  onSortChange,
  loading,
  error,
  onRetry,
  empty,
  height = "32rem",
  className,
}: DataTableProps<T>) {
  const s = useStrings();
  const id = useId();
  const scroller = useRef<HTMLDivElement>(null);
  const [widths, setWidths] = useState<Record<string, number>>(() => Object.fromEntries(columns.map((c) => [c.id, c.width ?? 160])));
  const [innerSort, setInnerSort] = useState<SortState>(defaultSort);
  const [innerSel, setInnerSel] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<Set<string>>(new Set());
  const sort = sortProp !== undefined ? sortProp : innerSort;
  const selected = selectedProp ?? innerSel;

  const setSort = (next: SortState) => (onSortChange ? onSortChange(next) : setInnerSort(next));
  const setSelected = (next: Set<string>) => (onSelectedChange ? onSelectedChange(next) : setInnerSel(next));

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.id === sort.id);
    if (!col?.sortValue) return rows;
    const v = col.sortValue;
    const out = [...rows].sort((a, b) => {
      const x = v(a);
      const y = v(b);
      return typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
    });
    return sort.dir === "desc" ? out.reverse() : out;
  }, [rows, columns, sort]);

  const rowH = useRowHeight(scroller);
  const virt = useVirtualizer({
    count: sorted.length,
    getScrollElement: () => scroller.current,
    estimateSize: () => rowH,
    overscan: 8,
    getItemKey: (i) => rowId(sorted[i]),
  });

  useEffect(() => virt.measure(), [rowH, virt]);

  const template = [selectable ? "var(--cx-space-12)" : null, expand ? "var(--cx-space-10)" : null, ...columns.map((c) => `${widths[c.id]}px`)].filter(Boolean).join(" ");
  const totalW = `calc(${columns.reduce((a, c) => a + widths[c.id], 0)}px + ${selectable ? "var(--cx-space-12)" : "0px"} + ${expand ? "var(--cx-space-10)" : "0px"})`;

  /* ---------------- column resize (pointer and keyboard) */
  const resize = useCallback(
    (colId: string, next: number) => {
      const col = columns.find((c) => c.id === colId);
      setWidths((w) => ({ ...w, [colId]: Math.max(col?.minWidth ?? 80, Math.round(next)) }));
    },
    [columns],
  );
  const startDrag = (colId: string) => (e: PointerEvent<HTMLSpanElement>) => {
    const startX = e.clientX;
    const start = widths[colId];
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    el.dataset.active = "";
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    const move = (ev: globalThis.PointerEvent) => resize(colId, start + (ev.clientX - startX) * rtl);
    const up = () => {
      delete el.dataset.active;
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
  };
  const keyResize = (colId: string) => (e: KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      resize(colId, widths[colId] + (e.key === "ArrowRight" ? 16 : -16));
    }
  };

  const allSelected = sorted.length > 0 && sorted.every((r) => selected.has(rowId(r)));
  const someSelected = !allSelected && sorted.some((r) => selected.has(rowId(r)));
  const toggleAll = () => setSelected(allSelected ? new Set() : new Set(sorted.map(rowId)));
  const toggle = (k: string) => {
    const n = new Set(selected);
    if (n.has(k)) n.delete(k);
    else n.add(k);
    setSelected(n);
  };
  const toggleOpen = (k: string) => {
    const n = new Set(open);
    if (n.has(k)) n.delete(k);
    else n.add(k);
    setOpen(n);
    requestAnimationFrame(() => virt.measure());
  };

  const cellCls = (c?: Column<T>) =>
    cn("flex min-w-0 items-center px-3 text-body-s tabular", c?.align === "end" && "justify-end text-end", c?.mono && "font-mono text-mono-s");

  const box = (checked: boolean | "indeterminate", onChange: () => void, name: string) => (
    <CB.Root
      checked={checked}
      onCheckedChange={onChange}
      aria-label={name}
      className="cx-hit flex h-4.5 w-4.5 items-center justify-center rounded-sm border border-line-strong bg-inset text-fg-inverse data-[state=checked]:border-fg data-[state=checked]:bg-fg data-[state=indeterminate]:border-fg data-[state=indeterminate]:bg-fg"
    >
      <CB.Indicator>
        <svg aria-hidden width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {checked === "indeterminate" ? <path d="M3.5 7h7" /> : <path d="M3 7.5l2.5 2.5L11 4.5" />}
        </svg>
      </CB.Indicator>
    </CB.Root>
  );

  const showBody = !loading && !error && sorted.length > 0;

  return (
    <div className={cn("overflow-hidden rounded-lg border border-line bg-raised", className)}>
      {selectable && selected.size > 0 && (
        <p className="border-b border-line bg-inset px-4 py-2 text-caption tabular text-fg-secondary" aria-live="polite">
          {s.rowsSelected(selected.size)}
        </p>
      )}
      <div
        ref={scroller}
        role="grid"
        aria-label={label}
        aria-rowcount={sorted.length + 1}
        aria-multiselectable={selectable || undefined}
        aria-busy={loading || undefined}
        tabIndex={0}
        className="relative overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-(--cx-focus-ring)"
        style={{ height }}
      >
        <div style={{ minWidth: totalW }}>
          {/* header */}
          <div role="row" aria-rowindex={1} className="sticky top-0 z-10 grid h-10 border-b border-line bg-raised" style={{ gridTemplateColumns: template }}>
            {selectable && (
              <div role="columnheader" className="flex items-center justify-center">
                {box(allSelected ? true : someSelected ? "indeterminate" : false, toggleAll, s.selectAll)}
              </div>
            )}
            {expand && <div role="columnheader" aria-label={s.expandRow} />}
            {columns.map((c) => {
              const active = sort?.id === c.id;
              const ariaSort = active ? (sort!.dir === "asc" ? "ascending" : "descending") : c.sortValue ? "none" : undefined;
              return (
                <div key={c.id} role="columnheader" aria-sort={ariaSort} className="relative flex min-w-0 items-center">
                  {c.sortValue ? (
                    <button
                      type="button"
                      onClick={() => setSort(!active ? { id: c.id, dir: "asc" } : sort!.dir === "asc" ? { id: c.id, dir: "desc" } : null)}
                      className={cn("flex h-full min-w-0 flex-1 items-center gap-1 px-3 text-caption font-medium text-fg-secondary hover:text-fg", c.align === "end" && "flex-row-reverse text-end")}
                    >
                      <span className="truncate">{c.header}</span>
                      <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" className={cn("flex-none transition-transform duration-fast ease-standard", !active && "opacity-0", active && sort!.dir === "desc" && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M6 9.5v-7M3 5l3-3 3 3" />
                      </svg>
                    </button>
                  ) : (
                    <span className={cn("truncate px-3 text-caption font-medium text-fg-secondary", c.align === "end" && "flex-1 text-end")}>{c.header}</span>
                  )}
                  <span
                    role="separator"
                    aria-orientation="vertical"
                    aria-label={s.resizeColumn(c.header)}
                    aria-valuenow={widths[c.id]}
                    aria-valuemin={c.minWidth ?? 80}
                    tabIndex={0}
                    onPointerDown={startDrag(c.id)}
                    onKeyDown={keyResize(c.id)}
                    className="cx-resize-handle absolute inset-y-0 -end-1 z-10 w-2 cursor-col-resize outline-none"
                  />
                </div>
              );
            })}
          </div>

          {/* states */}
          {loading && (
            <div role="row" aria-rowindex={2}>
              <div role="gridcell" className="grid gap-3 p-4" aria-label={s.loading}>
                {Array.from({ length: 8 }, (_, i) => (
                  <Skeleton key={i} className={cn("h-4", i % 3 === 0 ? "w-3/4" : i % 3 === 1 ? "w-1/2" : "w-2/3")} />
                ))}
              </div>
            </div>
          )}
          {!loading && error && (
            <div role="row" aria-rowindex={2}>
              <div role="gridcell" className="grid justify-items-center gap-3 px-6 py-16 text-center">
                <p className="text-body-s text-danger">{error}</p>
                {onRetry && (
                  <Button size="sm" onClick={onRetry}>
                    {s.retry}
                  </Button>
                )}
              </div>
            </div>
          )}
          {!loading && !error && sorted.length === 0 && (
            <div role="row" aria-rowindex={2}>
              <div role="gridcell" className="py-10">
                {empty}
              </div>
            </div>
          )}

          {/* virtual body */}
          {showBody && (
            <div className="relative" style={{ height: virt.getTotalSize() }}>
              {virt.getVirtualItems().map((vi) => {
                const row = sorted[vi.index];
                const k = rowId(row);
                const isSel = selected.has(k);
                const isOpen = open.has(k);
                return (
                  <div
                    key={vi.key}
                    data-index={vi.index}
                    ref={virt.measureElement}
                    className="absolute inset-x-0 top-0"
                    style={{ transform: `translateY(${vi.start}px)` } as CSSProperties}
                  >
                    <div
                      role="row"
                      aria-rowindex={vi.index + 2}
                      aria-selected={selectable ? isSel : undefined}
                      className={cn("cx-table-row grid border-b border-line hover:bg-hover", isSel && "bg-active hover:bg-active")}
                      style={{ gridTemplateColumns: template, height: "var(--cx-density-row)" }}
                    >
                      {selectable && (
                        <div role="gridcell" className="flex items-center justify-center">
                          {box(isSel, () => toggle(k), s.selectRow)}
                        </div>
                      )}
                      {expand && (
                        <div role="gridcell" className="flex items-center justify-center">
                          <button
                            type="button"
                            aria-label={s.expandRow}
                            aria-expanded={isOpen}
                            aria-controls={`${id}-x-${k}`}
                            onClick={() => toggleOpen(k)}
                            className="cx-hit flex h-7 w-7 items-center justify-center rounded-sm text-fg-tertiary hover:bg-hover hover:text-fg"
                          >
                            <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" className={cn("transition-transform duration-fast ease-standard rtl:-scale-x-100", isOpen && "rotate-90")}>
                              <path d="M4.5 2.5L8 6l-3.5 3.5" />
                            </svg>
                          </button>
                        </div>
                      )}
                      {columns.map((c) => (
                        <div key={c.id} role="gridcell" className={cellCls(c)}>
                          <span className="truncate">{c.cell(row)}</span>
                        </div>
                      ))}
                    </div>
                    {expand && isOpen && (
                      <Fragment>
                        <div id={`${id}-x-${k}`} role="row" className="border-b border-line bg-inset">
                          <div role="gridcell" className="px-4 py-4 ps-[calc(var(--cx-space-12)+var(--cx-space-10))]">
                            {expand(row)}
                          </div>
                        </div>
                      </Fragment>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
