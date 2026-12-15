"use client";

import { useState } from "react";
import { VerificationFlow } from "@/components/cipher/VerificationFlow";
import { VerifyByQr, type QrResult } from "@/components/cipher/VerifyByQr";
import { DocumentViewer, type DocPage } from "@/components/cipher/DocumentViewer";
import { ParcelMap } from "@/components/cipher/ParcelMap";
import { RecordCard } from "@/components/cipher/RecordCard";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Choice";
import { HASH, PARCEL, NEIGHBOURS, CORNERS } from "./sample";
import type { Demo } from "./types";

const STEPS = [
  { id: "submit", label: "Submit", hint: "Enter the parcel's UPI and the owner's national ID." },
  { id: "review", label: "Review", hint: "Check what the registry holds for this parcel." },
  { id: "attest", label: "Attest", hint: "Confirm in person. Your attestation is signed and logged." },
  { id: "sealed", label: "Sealed" },
];

function FlowPreview() {
  const [step, setStep] = useState(0);
  const body = [
    <div key="0" className="grid max-w-sm gap-4">
      <Field label="Parcel UPI">
        <Input mono defaultValue="1/02/05/03/3417" />
      </Field>
      <Field label="Owner's national ID">
        <Input mono inputMode="numeric" defaultValue="1199080012345678" />
      </Field>
    </div>,
    <dl key="1" className="grid max-w-sm grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-body-s">
      <dt className="text-fg-secondary">Owner</dt>
      <dd>Jean Mukamana</dd>
      <dt className="text-fg-secondary">Area</dt>
      <dd className="tabular">612 m²</dd>
      <dt className="text-fg-secondary">District</dt>
      <dd>Gasabo</dd>
    </dl>,
    <div key="2" className="max-w-sm">
      <Checkbox label="I saw the owner and their national ID in person today" defaultChecked />
    </div>,
  ];
  return (
    <div className="grid gap-6">
      <VerificationFlow
        steps={STEPS}
        current={step}
        sealed={
          <RecordCard
            product="land"
            state="verified"
            kind="Cipher Land record"
            title="Verified. Owned by Jean Mukamana since March 2019."
            recordId="UPI 1/02/05/03/3417"
            hash={HASH}
            interactive={false}
            className="mx-auto max-w-lg text-start"
          />
        }
      >
        {body[step]}
      </VerificationFlow>
      <div className="flex gap-2">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
          Back
        </Button>
        {step < 2 && (
          <Button variant="primary" onClick={() => setStep((s) => s + 1)}>
            Continue
          </Button>
        )}
        {step === 2 && (
          <Button variant="verify" onClick={() => setStep(3)}>
            Seal this record
          </Button>
        )}
        {step === 3 && <Button onClick={() => setStep(0)}>Start again</Button>}
      </div>
    </div>
  );
}

function QrPreview() {
  const [result, setResult] = useState<QrResult | null>(null);
  return (
    <div className="grid gap-4 md:grid-cols-[22rem_1fr] md:items-start">
      <VerifyByQr
        className="w-full max-w-[22rem]"
        feed={<div aria-hidden className="h-full w-full bg-[radial-gradient(circle_at_50%_40%,var(--cx-color-raised),var(--cx-color-base))]" />}
        result={result}
      />
      <div className="grid content-start gap-2">
        <p className="text-body-s text-fg-secondary">Simulate a scan:</p>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="verify"
            onClick={() =>
              setResult({
                state: "verified",
                title: "Verified title",
                detail: "UPI 1/02/05/03/3417 · Jean Mukamana",
                action: <Button variant="primary">Open record</Button>,
              })
            }
          >
            Valid certificate
          </Button>
          <Button onClick={() => setResult({ state: "revoked", title: "This certificate was revoked", detail: "Revoked 2 Oct 2026 by the Gasabo land office." })}>Revoked certificate</Button>
          <Button variant="ghost" onClick={() => setResult(null)}>
            Scan again
          </Button>
        </div>
      </div>
    </div>
  );
}

/** A fictional title deed page, drawn in SVG so the demo needs no images. */
const DeedPage = ({ n }: { n: number }) => (
  <svg viewBox="0 0 210 297" className="block h-full w-full text-fg" aria-hidden>
    <rect width="210" height="297" className="fill-raised" />
    <text x="20" y="34" className="fill-fg-tertiary font-mono" fontSize="6">REPUBLIC OF RWANDA · LAND REGISTRY</text>
    <text x="20" y="52" className="fill-fg" fontSize="12" fontWeight="600">
      {n === 1 ? "Certificate of land title" : n === 2 ? "Survey plan" : "Transfer record"}
    </text>
    {Array.from({ length: 14 }, (_, i) => (
      <rect key={i} x="20" y={70 + i * 12} width={i % 4 === 3 ? 110 : 170} height="3" rx="1.5" className="fill-line-strong" />
    ))}
    <text x="20" y="260" className="fill-fg-secondary font-mono" fontSize="6">UPI 1/02/05/03/3417 · page {n}</text>
  </svg>
);
const PAGES: DocPage[] = [1, 2, 3].map((n) => ({ id: `p${n}`, content: <DeedPage n={n} /> }));

function DocPreview() {
  return (
    <DocumentViewer
      title="Title deed, UPI 1/02/05/03/3417"
      pages={PAGES}
      onTamperCheck={() => new Promise((r) => window.setTimeout(() => r("match"), 300))}
    />
  );
}

function ParcelPreview() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ParcelMap parcel={PARCEL} neighbours={NEIGHBOURS} corners={CORNERS} verified label="Parcel 1/02/05/03/3417, 612 m², verified, four corners" caption="UPI 1/02/05/03/3417 · 612 m²" />
      <ParcelMap parcel={PARCEL} neighbours={NEIGHBOURS} label="Parcel 1/02/05/03/3418, pending, four corners" caption="UPI 1/02/05/03/3418 · pending" />
    </div>
  );
}

export const DEMOS: Record<string, Demo> = {
  "verification-flow": { preview: FlowPreview },
  "verify-by-qr": { preview: QrPreview },
  "document-viewer": { preview: DocPreview },
  "parcel-map": { preview: ParcelPreview },
};

/** Renders one demo by slug. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
