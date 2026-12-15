"use client";

import { SealBadge } from "@/components/cipher/SealBadge";
import { HashChip } from "@/components/cipher/HashChip";
import { Fingerprint } from "@/components/cipher/Fingerprint";
import { RecordCard } from "@/components/cipher/RecordCard";
import { ProofPanel } from "@/components/cipher/ProofPanel";
import { Button } from "@/components/ui/Button";
import { SEAL_STATES } from "@/components/seal/geometry";
import { ATTESTATIONS, HASH } from "./sample";
import type { Demo } from "./types";

function SealBadgePreview() {
  return (
    <div className="grid gap-4">
      <p className="max-w-md text-body-s text-fg-secondary">
        Parcel <span className="font-mono text-mono-s text-fg">1/02/05/03/3417</span> is <SealBadge state="verified" verifier="Land Authority" />, and the
        lease on it is <SealBadge state="pending" />.
      </p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {SEAL_STATES.map((s) => (
          <SealBadge key={s} state={s} size="small" />
        ))}
      </div>
    </div>
  );
}

function HashPreview() {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <HashChip hash={HASH} fingerprint />
        <HashChip hash="0x2b91d4e07c6a35f18e0b9a4c7d2e6f1a3b5c8d9e0a17" />
      </div>
      <div className="flex flex-wrap items-center gap-3" aria-label="Fingerprints of six records" role="group">
        {["0x7f3a…e19c21", "0x2b91…e0a17", "0x9c0e…c3e5", "0x51aa…07bd", "0xe4c2…9f10", "0x0d77…3a42"].map((h) => (
          <Fingerprint key={h} hash={h} size={40} label={`Fingerprint of ${h}`} />
        ))}
      </div>
    </div>
  );
}

const field = (label: string, value: string, mono = false) => ({ label, value, mono });

function RecordCardPreview() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <RecordCard
        product="land"
        state="verified"
        kind="Cipher Land record"
        title="Verified. Owned by Jean Mukamana since March 2019."
        recordId="UPI 1/02/05/03/3417"
        fields={[field("Area", "612 m²"), field("Sector", "Kimironko"), field("District", "Gasabo"), field("Last transfer", "RWF 18,500,000")]}
        issuer="Rwanda Land Management and Use Authority"
        hash={HASH}
        checked={<time dateTime="2026-12-11T21:04:00+02:00">11 Dec 2026, 21:04 CAT</time>}
        action={<Button size="sm">View proof</Button>}
      />
      <RecordCard
        product="capital"
        state="pending"
        kind="Cipher Capital record"
        title="Pending. Collateral pledge awaiting the second signature."
        recordId="LN-2026-004118"
        fields={[field("Amount", "RWF 42,000,000"), field("Lender", "Umurenge SACCO"), field("Term", "36 months")]}
        hash="0x51aa3c90d2e7b64f18a0c5e3d9b2f07bd"
        checked={<time dateTime="2026-12-13T08:15:00+02:00">13 Dec 2026, 08:15 CAT</time>}
        action={<Button size="sm">View proof</Button>}
      />
      <RecordCard
        product="permit"
        state="disputed"
        kind="Cipher Permit record"
        title="Disputed. A neighbour has objected to the site plan."
        recordId="CP-KGL-2026-1187"
        fields={[field("Type", "Residential, 2 floors"), field("Filed", "2 Nov 2026"), field("Objection", "28 Nov 2026")]}
        checked={<time dateTime="2026-12-12T16:40:00+02:00">12 Dec 2026, 16:40 CAT</time>}
        action={<Button size="sm">View proof</Button>}
      />
    </div>
  );
}

function ProofPreview() {
  return <ProofPanel entries={ATTESTATIONS} className="max-w-xl" />;
}

export const DEMOS: Record<string, Demo> = {
  "seal-badge": { preview: SealBadgePreview },
  "hash-chip": { preview: HashPreview },
  "record-card": { preview: RecordCardPreview },
  "proof-panel": { preview: ProofPreview },
};

/** Renders one demo by slug. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
