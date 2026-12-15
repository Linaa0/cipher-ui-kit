"use client";

import { useMemo, useState } from "react";
import { FileText, KeyRound, MapPin, Search, Upload } from "lucide-react";
import { DataTable, type Column } from "@/components/cipher/DataTable";
import { CommandPalette, useCommandShortcut, type CommandGroup } from "@/components/cipher/CommandPalette";
import { ActivityFeed, type ActivityEntry } from "@/components/cipher/ActivityFeed";
import { StatTile } from "@/components/cipher/StatTile";
import { EmptyState } from "@/components/cipher/EmptyState";
import { SealBadge } from "@/components/cipher/SealBadge";
import { HashChip } from "@/components/cipher/HashChip";
import { Button } from "@/components/ui/Button";
import { Kbd } from "@/components/ui/Display";
import { SegmentedControl } from "@/components/ui/Tabs";
import { Icon } from "@/components/icon/Icon";
import { makeRows, type LandRow } from "./sample";
import type { Demo } from "./types";

const ROWS = makeRows(10_000);
const nf = new Intl.NumberFormat("en");

const COLUMNS: Column<LandRow>[] = [
  { id: "state", header: "Seal", width: 140, cell: (r) => <SealBadge state={r.state} />, sortValue: (r) => r.state },
  { id: "upi", header: "UPI", width: 170, mono: true, cell: (r) => r.upi, sortValue: (r) => r.upi },
  { id: "owner", header: "Owner", width: 200, cell: (r) => r.owner, sortValue: (r) => r.owner },
  { id: "district", header: "District", width: 140, cell: (r) => r.district, sortValue: (r) => r.district },
  { id: "area", header: "Area (m²)", width: 120, align: "end", cell: (r) => nf.format(r.area), sortValue: (r) => r.area },
  { id: "checked", header: "Checked", width: 130, mono: true, cell: (r) => r.checked, sortValue: (r) => r.checked },
];

function TablePreview() {
  const [mode, setMode] = useState("data");
  return (
    <div className="grid gap-3">
      <SegmentedControl
        label="Table state"
        size="sm"
        value={mode}
        onValueChange={setMode}
        options={[
          { value: "data", label: "10,000 rows" },
          { value: "loading", label: "Loading" },
          { value: "empty", label: "Empty" },
          { value: "error", label: "Error" },
        ]}
      />
      <DataTable
        label="Land records"
        rows={mode === "data" ? ROWS : []}
        rowId={(r) => r.upi}
        columns={COLUMNS}
        selectable
        loading={mode === "loading"}
        error={mode === "error" ? "Couldn't reach the registry. Your filters are kept." : undefined}
        onRetry={() => setMode("data")}
        empty={<EmptyState motif="search" title="No records match" description="Try the UPI or the owner's national ID." action={<Button onClick={() => setMode("data")}>Clear filters</Button>} />}
        expand={(r) => (
          <div className="flex flex-wrap items-center gap-4 text-body-s text-fg-secondary">
            <span>Ledger hash</span>
            <HashChip hash={r.hash} fingerprint />
            <span>Owner since 2019 · 2 transfers</span>
          </div>
        )}
        height="26rem"
      />
    </div>
  );
}

function CommandPreview() {
  const [open, setOpen] = useState(false);
  useCommandShortcut(setOpen);
  const [ran, setRan] = useState<string | null>(null);
  const groups: CommandGroup[] = useMemo(
    () => [
      {
        heading: "Records",
        items: ROWS.slice(0, 40).map((r) => ({ id: r.upi, label: r.owner, meta: r.upi, keywords: [r.district], icon: <Icon icon={MapPin} size="sm" />, onSelect: () => setRan(`Opened ${r.upi}`) })),
      },
      {
        heading: "Actions",
        items: [
          { id: "verify", label: "Verify a record", icon: <Icon icon={KeyRound} size="sm" />, shortcut: "V", onSelect: () => setRan("Verify a record") },
          { id: "upload", label: "Upload a document", icon: <Icon icon={Upload} size="sm" />, onSelect: () => setRan("Upload a document") },
          { id: "proof", label: "Download proof", icon: <Icon icon={FileText} size="sm" />, onSelect: () => setRan("Download proof") },
        ],
      },
    ],
    [],
  );
  return (
    <div className="grid justify-items-start gap-3">
      <Button icon={<Icon icon={Search} size="sm" />} onClick={() => setOpen(true)}>
        Search records
        <span className="ms-3 flex gap-1">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </span>
      </Button>
      <p className="text-caption text-fg-tertiary" aria-live="polite">
        {ran ? `Ran: ${ran}` : "Try typing 3417, Gasabo or verify."}
      </p>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        groups={groups}
        recent={[{ id: "1/02/05/03/3417", label: "Jean Mukamana", meta: "1/02/05/03/3417", icon: <Icon icon={MapPin} size="sm" />, onSelect: () => setRan("Opened 1/02/05/03/3417") }]}
        footer={
          <>
            <span className="flex items-center gap-1">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd> move
            </span>
            <span className="flex items-center gap-1">
              <Kbd>Enter</Kbd> open
            </span>
          </>
        }
      />
    </div>
  );
}

const BASE = Date.parse("2026-12-13T12:00:00Z");
const iso = (minsAgo: number) => new Date(BASE - minsAgo * 60_000).toISOString();
const SEED: ActivityEntry[] = [
  { id: "e1", at: iso(4), text: <><strong>Title verified</strong> for UPI 1/02/05/03/3417</>, actor: "registry-check", state: "verified" },
  { id: "e2", at: iso(52), text: <><strong>Eric Habimana</strong> attached a survey plan</>, actor: "e.habimana" },
  { id: "e3", at: iso(190), text: <><strong>Lease pending</strong> second signature</>, actor: "sacco-kimironko", state: "pending" },
  { id: "e4", at: iso(60 * 26), text: <><strong>Objection filed</strong> on permit CP-KGL-2026-1187</>, actor: "a.uwase", state: "disputed" },
  { id: "e5", at: iso(60 * 30), text: <><strong>Proof link shared</strong> with Bank of Kigali</>, actor: "j.mukamana" },
];

function FeedPreview() {
  const [entries, setEntries] = useState(SEED);
  const [variant, setVariant] = useState<"feed" | "audit">("feed");
  return (
    <div className="grid max-w-xl gap-4">
      <div className="flex flex-wrap gap-2">
        <SegmentedControl label="Variant" size="sm" value={variant} onValueChange={(v) => setVariant(v as "feed" | "audit")} options={[{ value: "feed", label: "Feed" }, { value: "audit", label: "Audit log" }]} />
        <Button
          size="sm"
          onClick={() =>
            setEntries((e) => [{ id: `n${e.length}`, at: new Date().toISOString(), text: <><strong>Title verified</strong> for UPI 1/02/05/03/{3400 + e.length}</>, actor: "registry-check", state: "verified" }, ...e])
          }
        >
          Add live entry
        </Button>
      </div>
      <ActivityFeed label="Record activity" entries={entries} variant={variant} />
    </div>
  );
}

function StatPreview() {
  const [n, setN] = useState(48213);
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-3">
        <StatTile label="Records verified" value={nf.format(n)} delta="4.2%" trend="up" positive footnote="Last 30 days" />
        <div data-product="capital">
          <StatTile label="Collateral pledged (RWF m)" value={nf.format(Math.round(n / 31))} delta="1.8%" trend="down" positive={false} series={[12, 14, 13, 17, 16, 19, 21, 20, 23, 22, 25, 24]} footnote="Capital · 12 weeks" />
        </div>
        <StatTile label="Disputes open" value="37" delta="0" trend="flat" footnote="All districts" />
      </div>
      <div>
        <Button size="sm" onClick={() => setN((x) => x + 1 + Math.floor(Math.random() * 400))}>
          New verifications
        </Button>
      </div>
    </div>
  );
}

function EmptyPreview() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <EmptyState motif="search" title="No records match" description="Try the UPI or the owner's national ID." action={<Button>Clear filters</Button>} />
      <EmptyState motif="documents" title="No documents yet" description="Upload the title deed to start a verification." action={<Button variant="primary">Upload document</Button>} />
    </div>
  );
}

export const DEMOS: Record<string, Demo> = {
  "data-table": { preview: TablePreview },
  "command-palette": { preview: CommandPreview },
  "activity-feed": { preview: FeedPreview },
  "stat-tile": { preview: StatPreview },
  "empty-state": { preview: EmptyPreview },
};

/** Renders one demo by slug. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
