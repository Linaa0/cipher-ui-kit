"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Keyboard } from "lucide-react";
import { VerifyByQr, type QrResult } from "@/components/cipher/VerifyByQr";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Icon } from "@/components/icon/Icon";

const VERIFIED: QrResult = {
  state: "verified",
  title: "Verified title",
  detail: "UPI 1/02/05/03/3417 · owned by Jean Mukamana since March 2019",
  action: (
    <Button variant="primary" asChild className="w-full">
      <Link href="/screens/land-record">Open the record</Link>
    </Button>
  ),
};

/**
 * Verify by QR, as a phone screen. Camera access stays in the app: the kit draws the frame.
 * Without a camera (or when the person prefers typing) the record ID works the same way.
 */
export function VerifyScreen() {
  const [result, setResult] = useState<QrResult | null>(null);
  const [typing, setTyping] = useState(false);
  const [id, setId] = useState("");

  // The demo "finds" a code after a moment, like a real scan.
  useEffect(() => {
    if (result) return;
    const t = window.setTimeout(() => setResult(VERIFIED), 2400);
    return () => window.clearTimeout(t);
  }, [result]);

  const lookUp = (e: FormEvent) => {
    e.preventDefault();
    setTyping(false);
    setResult(id.includes("3418") ? { state: "revoked", title: "This certificate was revoked", detail: "Revoked 2 Oct 2026 by the Gasabo land office." } : VERIFIED);
  };

  return (
    <div data-theme="dark" className="mx-auto flex min-h-dvh max-w-md flex-col bg-base text-fg">
      <header className="flex h-14 items-center gap-2 px-2">
        <Button variant="ghost" asChild className="min-w-tap px-0">
          <Link href="/screens" aria-label="Back to the design system">
            <Icon icon={ArrowLeft} size="md" />
          </Link>
        </Button>
        <h1 className="flex-1 text-label">Verify a certificate</h1>
        {result && (
          <Button variant="ghost" size="sm" onClick={() => setResult(null)}>
            Scan again
          </Button>
        )}
      </header>
      <main id="main" className="flex flex-1 flex-col">
        <VerifyByQr
          className="flex-1 rounded-none"
          feed={<div aria-hidden className="h-full w-full bg-[radial-gradient(circle_at_50%_40%,var(--cx-color-raised),var(--cx-color-base))]" />}
          result={result}
        />
        <div className="grid gap-2 px-4 pb-[max(env(safe-area-inset-bottom),var(--cx-space-4))] pt-3">
          <Drawer open={typing} onOpenChange={setTyping}>
            <Drawer.Trigger asChild>
              <Button variant="secondary" icon={<Icon icon={Keyboard} size="sm" />} className="w-full">
                Type the record ID instead
              </Button>
            </Drawer.Trigger>
            <Drawer.Content title="Type the record ID" description="It is printed under the QR code.">
              <form onSubmit={lookUp} className="grid gap-4 pb-4">
                <Field label="Record ID or UPI">
                  <Input mono value={id} onChange={(e) => setId(e.target.value)} placeholder="1/02/05/03/3417" autoComplete="off" />
                </Field>
                <Button type="submit" variant="primary" className="w-full">
                  Verify
                </Button>
              </form>
            </Drawer.Content>
          </Drawer>
        </div>
      </main>
    </div>
  );
}
