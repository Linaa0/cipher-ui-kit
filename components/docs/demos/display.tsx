"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Avatar, AvatarStack, Progress } from "@/components/ui/Avatar";
import { Badge, Divider, Skeleton, Tag } from "@/components/ui/Display";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icon/Icon";
import type { Demo } from "./types";

function BadgePreview() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone="accent" dot>
        Verified
      </Badge>
      <Badge tone="accent" live>
        Live
      </Badge>
      <Badge tone="success">Transfer complete</Badge>
      <Badge tone="warning">Pending review</Badge>
      <Badge tone="danger">Disputed</Badge>
      <Badge tone="info">Read only</Badge>
      <Badge>Draft</Badge>
    </div>
  );
}

function TagPreview() {
  const [tags, setTags] = useState(["Gasabo", "Kicukiro", "Residential", "Over 500 m²"]);
  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((t) => (
        <Tag key={t} icon={t.startsWith("G") || t.startsWith("K") ? <Icon icon={MapPin} size="sm" /> : undefined} onRemove={() => setTags((x) => x.filter((y) => y !== t))} removeLabel={`Remove ${t}`}>
          {t}
        </Tag>
      ))}
      {tags.length === 0 && (
        <Button size="sm" variant="ghost" onClick={() => setTags(["Gasabo", "Kicukiro", "Residential", "Over 500 m²"])}>
          Reset filters
        </Button>
      )}
    </div>
  );
}

function AvatarPreview() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex items-center gap-3">
        <Avatar name="Jean Mukamana" size="sm" />
        <Avatar name="Jean Mukamana" />
        <Avatar name="Jean Mukamana" size="lg" />
        <Avatar name="Bank of Kigali" kind="org" size="lg" />
      </div>
      <AvatarStack
        people={[{ name: "Jean Mukamana" }, { name: "Eric Habimana" }, { name: "Aline Uwase" }, { name: "Notary Office" }, { name: "Claude Niyonzima" }, { name: "Diane Ingabire" }]}
      />
    </div>
  );
}

function SkeletonPreview() {
  return (
    <div role="status" aria-label="Loading record" className="grid max-w-md gap-4 rounded-lg border border-line bg-raised p-5">
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" className="h-10 w-10" />
        <div className="grid flex-1 gap-2">
          <Skeleton className="w-1/2" />
          <Skeleton className="w-1/3" />
        </div>
      </div>
      <Skeleton shape="block" className="h-24" />
      <Skeleton className="w-3/4" />
    </div>
  );
}

function ProgressPreview() {
  const [v, setV] = useState(64);
  return (
    <div className="grid max-w-md gap-5">
      <Progress label="Uploading deed" value={v} showValue />
      <Progress label="Verifying record" value={40} tone="accent" size="sm" />
      <Progress label="Preparing proof" />
      <div className="flex gap-2">
        <Button size="sm" onClick={() => setV((x) => Math.max(0, x - 20))}>
          −20
        </Button>
        <Button size="sm" onClick={() => setV((x) => Math.min(100, x + 20))}>
          +20
        </Button>
      </div>
    </div>
  );
}

function DividerPreview() {
  return (
    <div className="grid max-w-md gap-6">
      <Divider />
      <Divider label="or" />
      <div className="flex h-8 items-center gap-4 text-body-s text-fg-secondary">
        Land <Divider orientation="vertical" /> Capital <Divider orientation="vertical" /> Permit
      </div>
      <Divider variant="chevron" />
    </div>
  );
}

export const DEMOS: Record<string, Demo> = {
  badge: { preview: BadgePreview },
  tag: { preview: TagPreview },
  avatar: { preview: AvatarPreview },
  skeleton: { preview: SkeletonPreview },
  progress: { preview: ProgressPreview },
  divider: { preview: DividerPreview },
};

/** Renders one demo by slug. Server pages render this, so only the needed group loads. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
