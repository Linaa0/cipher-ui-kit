"use client";

import { useState } from "react";
import Link from "next/link";
import { List, Map } from "lucide-react";
import { Accordion, Breadcrumbs, Pagination } from "@/components/ui/Navigation";
import { SegmentedControl, Tabs } from "@/components/ui/Tabs";
import { Icon } from "@/components/icon/Icon";
import type { Demo } from "./types";

function SegmentedPreview() {
  return (
    <div className="grid gap-4">
      <SegmentedControl
        label="View"
        options={[
          { value: "map", label: "Map", icon: <Icon icon={Map} size="sm" /> },
          { value: "list", label: "List", icon: <Icon icon={List} size="sm" /> },
        ]}
      />
      <SegmentedControl
        label="Period"
        size="sm"
        defaultValue="30d"
        options={[
          { value: "7d", label: "7 days" },
          { value: "30d", label: "30 days" },
          { value: "1y", label: "1 year" },
          { value: "all", label: "All", disabled: true },
        ]}
      />
    </div>
  );
}

function TabsPreview() {
  return (
    <Tabs defaultValue="summary" className="max-w-xl">
      <Tabs.List aria-label="Record">
        <Tabs.Trigger value="summary">Summary</Tabs.Trigger>
        <Tabs.Trigger value="history">History</Tabs.Trigger>
        <Tabs.Trigger value="documents">Documents</Tabs.Trigger>
        <Tabs.Trigger value="access" disabled>
          Access
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Panel value="summary" className="text-body-s text-fg-secondary">
        Owned by Jean Mukamana since March 2019. 612 m² in Kimironko, Gasabo.
      </Tabs.Panel>
      <Tabs.Panel value="history" className="text-body-s text-fg-secondary">
        <span className="tabular">3</span> transfers since registration.
      </Tabs.Panel>
      <Tabs.Panel value="documents" className="text-body-s text-fg-secondary">
        Title deed, survey plan, transfer contract.
      </Tabs.Panel>
    </Tabs>
  );
}

function BreadcrumbsPreview() {
  return (
    <Breadcrumbs
      renderLink={(href, children, className) => (
        <Link href={href} className={className}>
          {children}
        </Link>
      )}
      items={[
        { label: "Cipher Land", href: "/components/breadcrumbs" },
        { label: "Kigali", href: "/components/breadcrumbs" },
        { label: "Gasabo", href: "/components/breadcrumbs" },
        { label: <span className="font-mono">1/02/05/03/3417</span> },
      ]}
    />
  );
}

function PaginationPreview() {
  const [page, setPage] = useState(7);
  return <Pagination page={page} total={24} onPageChange={setPage} />;
}

function AccordionPreview() {
  return (
    <Accordion type="single" collapsible defaultValue="proof" className="max-w-xl">
      <Accordion.Item value="proof">
        <Accordion.Trigger>Technical proof</Accordion.Trigger>
        <Accordion.Panel>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
            <dt>Hash</dt>
            <dd className="font-mono text-mono-s text-fg">0x7f3a…e19c21</dd>
            <dt>Block</dt>
            <dd className="tabular text-fg">4,812,077</dd>
          </dl>
        </Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="who">
        <Accordion.Trigger>Who can see this record</Accordion.Trigger>
        <Accordion.Panel>The owner, the registry, and anyone the owner shares a proof link with.</Accordion.Panel>
      </Accordion.Item>
      <Accordion.Item value="dispute">
        <Accordion.Trigger>How to dispute a record</Accordion.Trigger>
        <Accordion.Panel>Visit the sector land office with your ID and the proof link. Disputes are logged on the record.</Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
}

export const DEMOS: Record<string, Demo> = {
  "segmented-control": { preview: SegmentedPreview },
  tabs: { preview: TabsPreview },
  breadcrumbs: { preview: BreadcrumbsPreview },
  pagination: { preview: PaginationPreview },
  accordion: { preview: AccordionPreview },
};

/** Renders one demo by slug. Server pages render this, so only the needed group loads. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
