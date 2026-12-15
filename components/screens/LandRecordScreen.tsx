"use client";

import { Download, MapPin, Share2 } from "lucide-react";
import { ScreenFrame } from "./ScreenFrame";
import { RecordCard } from "@/components/cipher/RecordCard";
import { ProofPanel } from "@/components/cipher/ProofPanel";
import { ParcelMap } from "@/components/cipher/ParcelMap";
import { ActivityFeed, type ActivityEntry } from "@/components/cipher/ActivityFeed";
import { DocumentViewer, type DocPage } from "@/components/cipher/DocumentViewer";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { Menu } from "@/components/ui/Overlays";
import { toast } from "@/components/ui/Toast";
import { Icon } from "@/components/icon/Icon";
import { ATTESTATIONS, CORNERS, HASH, NEIGHBOURS, PARCEL } from "@/components/docs/demos/sample";

const BASE = Date.parse("2026-12-13T12:00:00Z");
const iso = (m: number) => new Date(BASE - m * 60_000).toISOString();
const AUDIT: ActivityEntry[] = [
  { id: "a1", at: iso(4), text: <><strong>Proof viewed</strong> by Bank of Kigali, loan desk</>, actor: "bk-loans" },
  { id: "a2", at: iso(38), text: <><strong>Title verified</strong> against the national registry</>, actor: "registry-check", state: "verified" },
  { id: "a3", at: iso(60 * 25), text: <><strong>Proof link shared</strong> with Bank of Kigali</>, actor: "j.mukamana" },
  { id: "a4", at: iso(60 * 24 * 9), text: <><strong>Survey plan</strong> re-checked, no change</>, actor: "e.habimana" },
];

const Page = ({ title, n }: { title: string; n: number }) => (
  <svg viewBox="0 0 210 297" className="block h-full w-full" aria-hidden>
    <rect width="210" height="297" className="fill-raised" />
    <text x="20" y="34" className="fill-fg-tertiary font-mono" fontSize="6">LAND REGISTRY · UPI 1/02/05/03/3417</text>
    <text x="20" y="52" className="fill-fg" fontSize="12" fontWeight="600">{title}</text>
    {Array.from({ length: 13 }, (_, i) => (
      <rect key={i} x="20" y={70 + i * 12} width={i % 4 === 3 ? 110 : 170} height="3" rx="1.5" className="fill-line-strong" />
    ))}
    <text x="20" y="262" className="fill-fg-secondary font-mono" fontSize="6">page {n}</text>
  </svg>
);
const PAGES: DocPage[] = [
  { id: "deed", content: <Page title="Certificate of land title" n={1} /> },
  { id: "survey", content: <Page title="Survey plan" n={2} /> },
  { id: "transfer", content: <Page title="Transfer record, 2019" n={3} /> },
];

export function LandRecordScreen() {
  return (
    <ScreenFrame
      product="land"
      current="records"
      crumbs={[{ label: "Cipher Land", href: "/screens/land-record" }, { label: "Records", href: "/screens/land-record" }, { label: "1/02/05/03/3417" }]}
      commands={[
        {
          heading: "This record",
          items: [
            { id: "proof", label: "Download proof", meta: "PDF with QR", icon: <Icon icon={Download} size="sm" />, onSelect: () => toast.seal("verified", "Proof downloaded", { description: "UPI 1/02/05/03/3417" }) },
            { id: "share", label: "Share proof link", icon: <Icon icon={Share2} size="sm" />, onSelect: () => toast("Link copied", { description: "Valid for 7 days" }) },
          ],
        },
      ]}
    >
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:px-6 lg:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-overline uppercase text-fg-tertiary">Land record</p>
            <h1 className="mt-1 text-h2 text-fg">Plot in Kimironko, Gasabo</h1>
            <p className="mt-1 flex items-center gap-1.5 text-body-s text-fg-secondary">
              <Icon icon={MapPin} size="sm" /> Kimironko sector, Gasabo district, Kigali
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Menu>
              <Menu.Trigger asChild>
                <Button variant="secondary" icon={<Icon icon={Share2} size="sm" />}>
                  Share
                </Button>
              </Menu.Trigger>
              <Menu.Content align="end">
                <Menu.Item onSelect={() => toast("Link copied", { description: "Valid for 7 days" })}>Copy proof link</Menu.Item>
                <Menu.Item onSelect={() => toast("Sent to Bank of Kigali")}>Send to a bank</Menu.Item>
              </Menu.Content>
            </Menu>
            <Button variant="primary" icon={<Icon icon={Download} size="sm" />} onClick={() => toast.seal("verified", "Proof downloaded", { description: "UPI 1/02/05/03/3417" })}>
              Download proof
            </Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
          <div className="grid min-w-0 content-start gap-6">
            <RecordCard
              product="land"
              state="verified"
              kind="Cipher Land record"
              title="Verified. Owned by Jean Mukamana since March 2019."
              recordId="UPI 1/02/05/03/3417"
              headingLevel={2}
              fields={[
                { label: "Area", value: "612 m²" },
                { label: "Land use", value: "Residential" },
                { label: "Tenure", value: "Freehold" },
                { label: "Last transfer", value: "RWF 18,500,000" },
                { label: "Encumbrances", value: "None" },
                { label: "Ledger block", value: "4,812,077", mono: true },
              ]}
              issuer="Rwanda Land Management and Use Authority"
              hash={HASH}
              checked={<time dateTime="2026-12-11T21:04:00+02:00">11 Dec 2026, 21:04 CAT</time>}
              interactive={false}
            />

            <Tabs defaultValue="map">
              <Tabs.List aria-label="Record details">
                <Tabs.Trigger value="map">Parcel</Tabs.Trigger>
                <Tabs.Trigger value="docs">Documents</Tabs.Trigger>
                <Tabs.Trigger value="audit">Audit log</Tabs.Trigger>
              </Tabs.List>
              <Tabs.Panel value="map" className="pt-4">
                <div className="grid gap-6 md:grid-cols-[minmax(0,26rem)_1fr] md:items-start">
                  <ParcelMap
                    parcel={PARCEL}
                    neighbours={NEIGHBOURS}
                    corners={CORNERS}
                    verified
                    label="Parcel 1/02/05/03/3417, 612 m², verified, four surveyed corners"
                    caption="UPI 1/02/05/03/3417 · 612 m²"
                  />
                  <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-body-s">
                    <dt className="text-fg-secondary">Surveyed</dt>
                    <dd>2 Mar 2019 by Eric Habimana</dd>
                    <dt className="text-fg-secondary">Corners</dt>
                    <dd className="tabular">4, all monumented</dd>
                    <dt className="text-fg-secondary">Neighbours</dt>
                    <dd className="tabular">5 parcels, no overlaps</dd>
                    <dt className="text-fg-secondary">Datum</dt>
                    <dd className="font-mono text-mono-s">WGS 84</dd>
                  </dl>
                </div>
              </Tabs.Panel>
              <Tabs.Panel value="docs" className="pt-4">
                <DocumentViewer title="Title deed and survey" pages={PAGES} onTamperCheck={() => new Promise((r) => window.setTimeout(() => r("match"), 300))} />
              </Tabs.Panel>
              <Tabs.Panel value="audit" className="pt-4">
                <ActivityFeed label="Audit log" entries={AUDIT} variant="audit" />
              </Tabs.Panel>
            </Tabs>
          </div>

          <aside className="grid content-start gap-6" aria-label="Proof">
            <ProofPanel entries={ATTESTATIONS} />
            <section className="rounded-lg border border-line bg-raised p-5">
              <h2 className="text-label text-fg">Who has seen this proof</h2>
              <ActivityFeed label="Recent proof views" entries={AUDIT.slice(0, 3)} className="mt-3" />
            </section>
          </aside>
        </div>
      </div>
    </ScreenFrame>
  );
}
