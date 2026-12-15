"use client";

// Live kit components used as illustrations on the landing page. Sample, fictional data.
import { SealBadge } from "@/components/cipher/SealBadge";
import { HashChip } from "@/components/cipher/HashChip";
import { Fingerprint } from "@/components/cipher/Fingerprint";
import { RecordCard } from "@/components/cipher/RecordCard";
import { ParcelMap } from "@/components/cipher/ParcelMap";
import { StatTile } from "@/components/cipher/StatTile";
import { ProofPanel } from "@/components/cipher/ProofPanel";
import { Seal } from "@/components/seal/Seal";
import { SealLoader } from "@/components/seal/SealLoader";
import { SEAL_STATES } from "@/components/seal/geometry";
import { ATTESTATIONS, CORNERS, HASH, NEIGHBOURS, PARCEL } from "@/components/docs/demos/sample";

export function BentoRecord() {
  return (
    <RecordCard
      product="land"
      state="verified"
      kind="Cipher Land record"
      title="Verified. Owned by Jean Mukamana since March 2019."
      recordId="UPI 1/02/05/03/3417"
      fields={[
        { label: "Area", value: "612 m²" },
        { label: "District", value: "Gasabo" },
      ]}
      hash={HASH}
      className="w-full max-w-md"
    />
  );
}

export function BentoStates() {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
      {SEAL_STATES.map((s) => (
        <li key={s}>
          <SealBadge state={s} size="small" />
        </li>
      ))}
    </ul>
  );
}

export function BentoFingerprints() {
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex gap-3" role="img" aria-label="Fingerprints of three records, each one different">
        {["0x7f3a…e19c21", "0x2b91…e0a17", "0x9c0e…c3e5"].map((h) => (
          <Fingerprint key={h} hash={h} size={44} />
        ))}
      </div>
      <HashChip hash={HASH} />
    </div>
  );
}

export function BentoParcel() {
  return <ParcelMap parcel={PARCEL} neighbours={NEIGHBOURS} corners={CORNERS} verified label="A verified parcel and its neighbours" className="aspect-[4/3] w-full max-w-sm" />;
}

export function BentoCapital() {
  return (
    <div data-product="capital" className="w-full max-w-xs">
      <StatTile label="Collateral verified" value="94.2%" delta="1.1 pts" trend="up" positive series={[90, 90.4, 91, 91.2, 92, 92.1, 92.8, 93, 93.4, 93.9, 94, 94.2]} />
    </div>
  );
}

export function StoryVisual({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="grid justify-items-center gap-4 text-center">
        <Seal state="unverified" size={120} />
        <p className="font-mono text-mono-s text-fg-tertiary">UPI 1/02/05/03/3417 · unverified</p>
      </div>
    );
  if (step === 1)
    return (
      <div className="grid justify-items-center gap-4 text-center">
        <SealLoader size={120} />
        <p className="text-body-s text-fg-secondary">Checking the registry, the survey and the transfer</p>
      </div>
    );
  if (step === 2) return <ProofPanel entries={ATTESTATIONS.slice(0, 3)} className="w-full max-w-md" />;
  return <BentoRecord />;
}
