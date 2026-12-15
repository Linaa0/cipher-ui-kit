"use client";

import { useState, type FormEvent } from "react";
import { Upload } from "lucide-react";
import { ScreenFrame } from "./ScreenFrame";
import { VerificationFlow } from "@/components/cipher/VerificationFlow";
import { RecordCard } from "@/components/cipher/RecordCard";
import { SealBadge } from "@/components/cipher/SealBadge";
import { EmptyState } from "@/components/cipher/EmptyState";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { RadioGroup, Checkbox } from "@/components/ui/Choice";
import { Notice } from "@/components/ui/Notice";
import { Icon } from "@/components/icon/Icon";

const STEPS = [
  { id: "parcel", label: "Parcel", hint: "Which land is this for? We check it is verified before you start." },
  { id: "project", label: "Project", hint: "What you plan to build." },
  { id: "documents", label: "Documents", hint: "Attach the site plan. We record its hash so it can't change after you submit." },
  { id: "review", label: "Review", hint: "Check everything. You can't edit after submitting, but you can withdraw." },
  { id: "submitted", label: "Submitted" },
];

export function PermitScreen() {
  const [step, setStep] = useState(0);
  const [upi, setUpi] = useState("1/02/05/03/3417");
  const [upiError, setUpiError] = useState<string | undefined>();
  const [floors, setFloors] = useState("2");
  const [file, setFile] = useState<string | null>(null);
  const [agree, setAgree] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);

  const next = (e: FormEvent) => {
    e.preventDefault();
    if (step === 0 && !/^\d\/\d{2}\/\d{2}\/\d{2}\/\d+$/.test(upi.trim())) {
      setUpiError("Enter the UPI as it appears on the title, for example 1/02/05/03/3417.");
      return;
    }
    if (step === 3 && !agree) {
      setTriedSubmit(true);
      return;
    }
    setUpiError(undefined);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const body = [
    <div key="parcel" className="grid max-w-md gap-4">
      <Field label="Parcel UPI" hint="On the land title, top right." error={upiError} required>
        <Input mono value={upi} onChange={(e) => setUpi(e.target.value)} autoComplete="off" />
      </Field>
      {!upiError && (
        <div className="flex flex-wrap items-center gap-2 text-body-s text-fg-secondary">
          Land record <SealBadge state="verified" verifier="Land Authority" />
        </div>
      )}
    </div>,
    <div key="project" className="grid max-w-md gap-4">
      <RadioGroup
        label="Type of building"
        defaultValue="residential"
        options={[
          { value: "residential", label: "Residential" },
          { value: "commercial", label: "Commercial" },
          { value: "mixed", label: "Mixed use" },
        ]}
      />
      <Field label="Floors above ground">
        <Select
          value={floors}
          onValueChange={setFloors}
          options={["1", "2", "3", "4"].map((v) => ({ value: v, label: v }))}
        />
      </Field>
      <Field label="Description" optional>
        <Textarea defaultValue="Two-storey family house with a covered parking space." rows={3} />
      </Field>
    </div>,
    <div key="docs" className="grid max-w-xl gap-4">
      {file ? (
        <Notice tone="success" title="Site plan attached" onDismiss={() => setFile(null)}>
          <span className="font-mono text-mono-s">{file}</span> · hash recorded
        </Notice>
      ) : (
        <EmptyState
          motif="documents"
          title="No site plan yet"
          description="PDF or image, up to 20 MB. A licensed architect must sign it."
          action={
            <Button icon={<Icon icon={Upload} size="sm" />} onClick={() => setFile("site-plan-kimironko-v3.pdf")}>
              Attach site plan
            </Button>
          }
        />
      )}
    </div>,
    <div key="review" className="grid max-w-xl gap-4">
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-lg border border-line bg-raised p-5 text-body-s">
        <dt className="text-fg-secondary">Parcel</dt>
        <dd className="font-mono text-mono-s">{upi}</dd>
        <dt className="text-fg-secondary">Building</dt>
        <dd>Residential, {floors} floors</dd>
        <dt className="text-fg-secondary">Site plan</dt>
        <dd>{file ?? <span className="text-warning">Missing</span>}</dd>
      </dl>
      {!file && (
        <Notice tone="warning" title="The site plan is missing" action={<Button size="sm" onClick={() => setStep(2)}>Attach it</Button>}>
          The district can't review the application without it.
        </Notice>
      )}
      <Checkbox
        label="I confirm the details are correct and I have the owner's consent"
        checked={agree}
        onCheckedChange={(v) => setAgree(v === true)}
        aria-invalid={triedSubmit && !agree}
      />
      {triedSubmit && !agree && <p className="text-caption text-danger" role="alert">Confirm the details before you submit.</p>}
    </div>,
  ];

  return (
    <ScreenFrame product="permit" current="apply" crumbs={[{ label: "Cipher Permit", href: "/screens/permit" }, { label: "New application" }]}>
      <div className="mx-auto grid max-w-3xl gap-6 px-4 py-6 md:px-6 lg:py-10">
        <div>
          <p className="text-overline uppercase text-fg-tertiary">Building permit</p>
          <h1 className="mt-1 text-h2 text-fg">Apply for a building permit</h1>
          <p className="mt-2 text-body-m text-fg-secondary">About 10 minutes. Your progress is saved on this device.</p>
        </div>
        <form onSubmit={next} noValidate className="rounded-xl border border-line bg-raised p-5 md:p-8">
          <VerificationFlow
            steps={STEPS}
            current={step}
            outcome="pending"
            sealed={
              <div className="grid gap-4">
                <p className="text-body-m text-fg-secondary">Submitted to Gasabo district. Most applications are reviewed within 14 days.</p>
                <RecordCard
                  product="permit"
                  state="pending"
                  kind="Cipher Permit record"
                  title="Pending. Under review by Gasabo district."
                  recordId="CP-KGL-2026-1204"
                  fields={[
                    { label: "Parcel", value: upi, mono: true },
                    { label: "Building", value: `Residential, ${floors} floors` },
                  ]}
                  checked={<time dateTime="2026-12-15T09:12:00+02:00">15 Dec 2026, 09:12 CAT</time>}
                  interactive={false}
                  className="text-start"
                />
              </div>
            }
          >
            {body[step]}
          </VerificationFlow>
          {step < STEPS.length - 1 && (
            <div className="mt-8 flex flex-wrap justify-between gap-2 border-t border-line pt-5">
              <Button type="button" variant="ghost" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
                Back
              </Button>
              <Button type="submit" variant="primary" disabled={step === 2 && !file}>
                {step === 3 ? "Submit application" : "Continue"}
              </Button>
            </div>
          )}
        </form>
      </div>
    </ScreenFrame>
  );
}
