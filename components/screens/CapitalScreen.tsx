"use client";

import { useMemo } from "react";
import { Plus } from "lucide-react";
import { ScreenFrame } from "./ScreenFrame";
import { StatTile } from "@/components/cipher/StatTile";
import { DataTable, type Column } from "@/components/cipher/DataTable";
import { SealBadge } from "@/components/cipher/SealBadge";
import { HashChip } from "@/components/cipher/HashChip";
import { ActivityFeed, type ActivityEntry } from "@/components/cipher/ActivityFeed";
import { Button } from "@/components/ui/Button";
import { SegmentedControl } from "@/components/ui/Tabs";
import { Progress } from "@/components/ui/Avatar";
import { Icon } from "@/components/icon/Icon";
import type { SealState } from "@/components/seal/geometry";

interface Loan {
  id: string;
  borrower: string;
  collateral: string;
  amount: number;
  ltv: number;
  state: SealState;
  hash: string;
}

const NAMES = ["Aline Uwase", "Eric Habimana", "Jean Mukamana", "Diane Ingabire", "Olivier Mugisha", "Grace Mukeshimana", "Patrick Nshimiyimana", "Sandrine Uwimana"];
const STATES: SealState[] = ["verified", "verified", "verified", "pending", "verified", "expired", "verified", "disputed"];

function loans(n: number): Loan[] {
  let x = 88172645;
  const r = () => ((x = (x * 1103515245 + 12345) >>> 0) / 0xffffffff);
  return Array.from({ length: n }, (_, i) => ({
    id: `LN-2026-${String(4000 + i).padStart(6, "0")}`,
    borrower: NAMES[Math.floor(r() * NAMES.length)],
    collateral: `UPI ${1 + Math.floor(r() * 5)}/0${1 + Math.floor(r() * 8)}/0${1 + Math.floor(r() * 8)}/0${1 + Math.floor(r() * 8)}/${2000 + i}`,
    amount: Math.round((4 + r() * 80) * 1_000_000),
    ltv: Math.round(20 + r() * 55),
    state: STATES[Math.floor(r() * STATES.length)],
    hash: `0x${(Math.floor(r() * 0xffffffff) >>> 0).toString(16).padStart(8, "0")}${((i + 7) * 2654435761 >>> 0).toString(16).padStart(8, "0")}a1`,
  }));
}

const rwf = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });
const COLUMNS: Column<Loan>[] = [
  { id: "state", header: "Collateral seal", width: 150, cell: (l) => <SealBadge state={l.state} />, sortValue: (l) => l.state },
  { id: "id", header: "Loan", width: 160, mono: true, cell: (l) => l.id, sortValue: (l) => l.id },
  { id: "borrower", header: "Borrower", width: 190, cell: (l) => l.borrower, sortValue: (l) => l.borrower },
  { id: "collateral", header: "Collateral", width: 190, mono: true, cell: (l) => l.collateral },
  { id: "amount", header: "Amount (RWF)", width: 150, align: "end", cell: (l) => rwf.format(l.amount), sortValue: (l) => l.amount },
  {
    id: "ltv",
    header: "Loan to value",
    width: 160,
    cell: (l) => <Progress value={l.ltv} label={`${l.ltv}% loan to value`} showValue size="sm" className="w-full" />,
    sortValue: (l) => l.ltv,
  },
];

const BASE = Date.parse("2026-12-13T12:00:00Z");
const iso = (m: number) => new Date(BASE - m * 60_000).toISOString();
const FEED: ActivityEntry[] = [
  { id: "c1", at: iso(9), text: <><strong>Collateral verified</strong> for LN-2026-004118</>, state: "verified" },
  { id: "c2", at: iso(70), text: <><strong>Pledge pending</strong> second signature on LN-2026-004121</>, state: "pending" },
  { id: "c3", at: iso(60 * 6), text: <><strong>Valuation expired</strong> on LN-2026-004007</>, state: "expired" },
  { id: "c4", at: iso(60 * 27), text: <><strong>Dispute raised</strong> on collateral UPI 3/04/02/06/2210</>, state: "disputed" },
];

export function CapitalScreen() {
  const rows = useMemo(() => loans(312), []);
  return (
    <ScreenFrame product="capital" current="home" crumbs={[{ label: "Cipher Capital", href: "/screens/capital" }, { label: "Portfolio" }]}>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:px-6 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-overline uppercase text-fg-tertiary">Umurenge SACCO, Kimironko</p>
            <h1 className="mt-1 text-h2 text-fg">Portfolio</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SegmentedControl label="Period" size="sm" defaultValue="90" options={[{ value: "30", label: "30 days" }, { value: "90", label: "90 days" }, { value: "365", label: "12 months" }]} />
            <Button variant="primary" icon={<Icon icon={Plus} size="sm" />}>
              New loan
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatTile label="Outstanding (RWF m)" value="12,846" delta="3.4%" trend="up" positive series={[9.8, 10.1, 10.4, 10.2, 10.9, 11.3, 11.2, 11.8, 12.1, 12.4, 12.6, 12.8]} footnote="12 weeks" />
          <StatTile label="Collateral verified" value="94.2%" delta="1.1 pts" trend="up" positive series={[90, 90.4, 91, 91.2, 92, 92.1, 92.8, 93, 93.4, 93.9, 94, 94.2]} footnote="Of pledged parcels" />
          <StatTile label="Average loan to value" value="48%" delta="2 pts" trend="down" positive series={[53, 52, 52, 51, 51, 50, 50, 49, 49, 48, 48, 48]} footnote="Lower is safer" />
          <StatTile label="Disputed collateral" value="3" delta="1" trend="up" positive={false} series={[1, 1, 2, 2, 2, 1, 2, 2, 2, 2, 3, 3]} footnote="Needs review" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <section aria-labelledby="loans-h" className="grid min-w-0 content-start gap-3">
            <h2 id="loans-h" className="text-h4 text-fg">
              Loans <span className="tabular text-fg-tertiary">{rows.length}</span>
            </h2>
            <DataTable
              label="Loans"
              rows={rows}
              rowId={(l) => l.id}
              columns={COLUMNS}
              selectable
              defaultSort={{ id: "amount", dir: "desc" }}
              expand={(l) => (
                <div className="flex flex-wrap items-center gap-4 text-body-s text-fg-secondary">
                  <span>Collateral ledger hash</span>
                  <HashChip hash={l.hash} fingerprint />
                </div>
              )}
              height="30rem"
            />
          </section>
          <section aria-labelledby="feed-h" className="grid content-start gap-3">
            <h2 id="feed-h" className="text-h4 text-fg">
              Collateral activity
            </h2>
            <div className="rounded-lg border border-line bg-raised p-5">
              <ActivityFeed label="Collateral activity" entries={FEED} />
            </div>
          </section>
        </div>
      </div>
    </ScreenFrame>
  );
}
