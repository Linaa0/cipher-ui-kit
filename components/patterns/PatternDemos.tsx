"use client";

import { useRef, useState, type FormEvent } from "react";
import { RefreshCw, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import { Skeleton, Badge } from "@/components/ui/Display";
import { Toaster, toast } from "@/components/ui/Toast";
import { EmptyState } from "@/components/cipher/EmptyState";
import { RecordCard } from "@/components/cipher/RecordCard";
import { DataTable } from "@/components/cipher/DataTable";
import { SealBadge } from "@/components/cipher/SealBadge";
import { SealLoader } from "@/components/seal/SealLoader";
import { Icon } from "@/components/icon/Icon";

/* ---------- Forms ---------- */

export function FormPattern() {
  const [errors, setErrors] = useState<{ name?: string; id?: string }>({});
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: typeof errors = {};
    if (!String(f.get("name")).trim()) next.name = "Enter the owner's full name as it is on their ID.";
    if (!/^\d{16}$/.test(String(f.get("nid")).replace(/\s/g, ""))) next.id = "A national ID has 16 digits. Check for a missing digit.";
    setErrors(next);
    setSent(false);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setSent(true);
    }, 900);
  };
  const n = Object.keys(errors).length;
  return (
    <form onSubmit={submit} noValidate className="grid max-w-md gap-4">
      {n > 0 && (
        <div ref={summary} tabIndex={-1} className="rounded-lg outline-none">
          <Notice tone="danger" title={n === 1 ? "1 thing to fix" : `${n} things to fix`}>
            <ul className="list-disc ps-5">
              {errors.name && (
                <li>
                  <a href="#p-name" className="underline">
                    Owner's name
                  </a>
                </li>
              )}
              {errors.id && (
                <li>
                  <a href="#p-nid" className="underline">
                    National ID
                  </a>
                </li>
              )}
            </ul>
          </Notice>
        </div>
      )}
      {sent && <Notice tone="success" title="Owner added" onDismiss={() => setSent(false)}>They'll get a text to confirm.</Notice>}
      <Field label="Owner's full name" error={errors.name} id="p-name" required>
        <Input name="name" autoComplete="name" onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))} />
      </Field>
      <Field label="National ID" hint="16 digits, on the front of the card." error={errors.id} id="p-nid" required>
        <Input name="nid" mono inputMode="numeric" autoComplete="off" onChange={() => errors.id && setErrors((e) => ({ ...e, id: undefined }))} />
      </Field>
      <div>
        <Button type="submit" variant="primary" loading={busy}>
          Add owner
        </Button>
      </div>
    </form>
  );
}

/* ---------- Empty states ---------- */

export function EmptyPatterns() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <EmptyState motif="records" title="No records yet" description="Add a parcel by its UPI to verify it and keep its proof." action={<Button variant="primary">Add a parcel</Button>} />
      <EmptyState motif="search" title="No records match “Gisozi 44”" description="Check the spelling, or search by UPI or national ID." action={<Button>Clear search</Button>} />
      <EmptyState motif="activity" title="Nothing new since yesterday" description="Verifications, shares and disputes will show here." />
      <EmptyState motif="documents" title="You can't see these documents" description="Ask the record owner to share the proof with you." action={<Button>Request access</Button>} />
    </div>
  );
}

/* ---------- Loading ---------- */

export function LoadingPatterns() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="grid gap-6">
      <div>
        <Button size="sm" onClick={() => setLoading((l) => !l)}>
          {loading ? "Show loaded" : "Show loading"}
        </Button>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div aria-busy={loading}>
          {loading ? (
            <div className="grid gap-4 rounded-lg border border-line bg-raised p-5">
              <span role="status" className="sr-only">Loading the record</span>
              <div className="flex gap-4">
                <Skeleton shape="block" className="h-10 w-10 flex-none" />
                <div className="grid flex-1 gap-2">
                  <Skeleton className="w-1/3" />
                  <Skeleton className="h-6 w-5/6" />
                  <Skeleton className="w-1/2" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-line pt-4">
                <Skeleton />
                <Skeleton />
                <Skeleton />
                <Skeleton />
              </div>
            </div>
          ) : (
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
            />
          )}
        </div>
        <div className="grid content-start gap-4">
          <p className="flex items-center gap-3 text-body-s text-fg-secondary">
            <SealLoader size={20} /> Checking the record against the registry…
          </p>
          <div>
            <Button variant="verify" loading>
              Verify title
            </Button>
          </div>
        </div>
      </div>
      <DataTable label="Records loading" rows={[] as { id: string }[]} rowId={(r) => r.id} columns={[{ id: "a", header: "Seal", cell: () => null }, { id: "b", header: "UPI", cell: () => null }, { id: "c", header: "Owner", cell: () => null }]} loading height="14rem" />
    </div>
  );
}

/* ---------- Errors ---------- */

export function ErrorPatterns() {
  const [retrying, setRetrying] = useState(false);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Field label="UPI" error="That UPI has 4 parts. A UPI has 5, like 1/02/05/03/3417." required>
        <Input mono defaultValue="1/02/05/3417" />
      </Field>
      <Notice
        tone="danger"
        title="Couldn't reach the registry"
        action={
          <Button
            size="sm"
            loading={retrying}
            icon={<Icon icon={RefreshCw} size="sm" />}
            onClick={() => {
              setRetrying(true);
              window.setTimeout(() => setRetrying(false), 900);
            }}
          >
            Try again
          </Button>
        }
      >
        Your search and filters are kept. Records shown are from 10 minutes ago.
      </Notice>
      <Notice tone="warning" title="You're offline" icon={<Icon icon={WifiOff} size="sm" />}>
        You can still read saved proofs. New checks will run when you're back online.
      </Notice>
      <RecordCard
        product="land"
        state="disputed"
        kind="Cipher Land record"
        title="Disputed. A second claim was filed on 28 Nov 2026."
        recordId="UPI 1/02/05/03/3419"
        fields={[{ label: "Next step", value: "Hearing at Gasabo land office, 9 Jan 2027" }]}
        action={<Button size="sm">See the claim</Button>}
      />
    </div>
  );
}

/* ---------- Notifications ---------- */

export function NotificationPatterns() {
  const [shown, setShown] = useState(true);
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-2">
        <Button variant="verify" onClick={() => toast.seal("verified", "Title verified", { description: "UPI 1/02/05/03/3417" })}>
          Verification toast
        </Button>
        <Button onClick={() => toast.seal("pending", "Sent for review", { description: "Usually within 2 days" })}>Pending toast</Button>
        <Button onClick={() => toast("Proof link copied", { action: { label: "Undo", onClick: () => toast("Link removed") } })}>Toast with undo</Button>
      </div>
      {shown ? (
        <Notice tone="info" title="New: share proof with a bank in one step" onDismiss={() => setShown(false)} action={<Button size="sm">Try it</Button>}>
          Banks see the record and its chain of custody, nothing else.
        </Notice>
      ) : (
        <div>
          <Button size="sm" variant="ghost" onClick={() => setShown(true)}>
            Show the notice again
          </Button>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-4 text-body-s text-fg-secondary">
        <Badge tone="accent" live dot>
          Live
        </Badge>
        <span>
          Record <SealBadge state="verified" /> updated a moment ago
        </span>
      </div>
      <Toaster />
    </div>
  );
}
