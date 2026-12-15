import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Section } from "@/components/docs/Doc";

export const metadata: Metadata = { title: "Screens" };

const SCREENS = [
  {
    href: "/screens/land-record",
    product: "Cipher Land · desktop",
    title: "Land record detail",
    body: "The record card answers the question first, then the parcel, the documents with a tamper check, the audit log, and the chain of custody beside it.",
    uses: "AppShell, RecordCard, ParcelMap, DocumentViewer, ActivityFeed (audit), ProofPanel, CommandPalette, Menu, toast.seal",
  },
  {
    href: "/screens/verify",
    product: "Cipher Land · phone",
    title: "Verify by QR",
    body: "Point the camera at a certificate; the result sheet rises with the seal. Typing the record ID works the same way, from a drawer.",
    uses: "VerifyByQr, Drawer, Field, Input",
  },
  {
    href: "/screens/capital",
    product: "Cipher Capital · desktop",
    title: "Portfolio dashboard",
    body: "Four stat tiles with sparklines, a virtualised loan table with a collateral seal column and loan-to-value, and collateral activity.",
    uses: "AppShell, StatTile, DataTable, SealBadge, HashChip, Progress, ActivityFeed, SegmentedControl",
  },
  {
    href: "/screens/permit",
    product: "Cipher Permit · desktop and phone",
    title: "Permit application",
    body: "Four steps with validation where it helps, a site plan whose hash is recorded, and an honest ending: the application is pending, so the seal does not lock in.",
    uses: "VerificationFlow (outcome pending), Field, Input, Select, RadioGroup, Checkbox, EmptyState, Notice, RecordCard",
  },
];

export default function ScreensIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="Screens"
        lede="Four full screens built only from the kit. Open one to use it: every control works, Ctrl+K searches, and the theme and density toggles sit in the top bar."
      />
      <Section id="screens" title="Full screens" intro="Each opens as its own app, outside the docs.">
        <ul className="grid gap-6 xl:grid-cols-2">
          {SCREENS.map((s) => (
            <li key={s.href} className="flex flex-col overflow-hidden rounded-lg border border-line bg-base">
              <Link href={s.href} className="group block border-b border-line bg-inset" tabIndex={-1} aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element -- static screenshots, sized by the card */}
                <img
                  src={`${s.href}.png`}
                  alt=""
                  width={1440}
                  height={900}
                  loading="lazy"
                  className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-base ease-standard group-hover:scale-[1.01]"
                />
              </Link>
              <div className="grid flex-1 content-start gap-2 p-5">
                <p className="text-overline uppercase text-fg-tertiary">{s.product}</p>
                <h3 className="text-h4 text-fg">
                  <Link href={s.href} className="rounded-sm hover:underline">
                    {s.title}
                  </Link>
                </h3>
                <p className="text-body-s text-fg-secondary">{s.body}</p>
                <p className="mt-2 text-caption text-fg-tertiary">Built from {s.uses}.</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
