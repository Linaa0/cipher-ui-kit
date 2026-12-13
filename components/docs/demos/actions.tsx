"use client";

import { useState } from "react";
import { Copy, Download, MoreHorizontal, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { Kbd } from "@/components/ui/Display";
import { Icon } from "@/components/icon/Icon";
import type { Demo } from "./types";

function ButtonPreview() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="primary"
        keyAction
        loading={loading}
        loadingLabel="Checking the record"
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1800);
        }}
      >
        Verify title
      </Button>
      <Button variant="verify">Check this record</Button>
      <Button icon={<Icon icon={Download} size="sm" />}>Download proof</Button>
      <Button variant="ghost">Cancel</Button>
    </div>
  );
}

function ButtonStates() {
  const variants = ["primary", "secondary", "ghost", "danger", "verify"] as const;
  return (
    <div className="grid gap-6">
      {variants.map((v) => (
        <div key={v} className="grid gap-2">
          <span className="font-mono text-mono-s text-fg-tertiary">{v}</span>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant={v} size="sm">
              Small
            </Button>
            <Button variant={v}>Medium</Button>
            <Button variant={v} size="lg">
              Large
            </Button>
            <Button variant={v} loading loadingLabel="Working">
              Loading
            </Button>
            <Button variant={v} disabled>
              Disabled
            </Button>
          </div>
        </div>
      ))}
      <div className="grid gap-2">
        <span className="font-mono text-mono-s text-fg-tertiary">long label (wraps, 30% longer)</span>
        <div className="max-w-56">
          <Button variant="primary">Kugenzura icyangombwa cy’ubutaka</Button>
        </div>
      </div>
    </div>
  );
}

function IconButtonPreview() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <IconButton label="Copy hash" icon={<Icon icon={Copy} size="sm" />} />
      <IconButton label="Search records" shortcut={["Ctrl", "K"]} icon={<Icon icon={Search} size="sm" />} variant="secondary" />
      <IconButton label="More actions" icon={<Icon icon={MoreHorizontal} size="sm" />} />
      <IconButton label="Delete draft" icon={<Icon icon={Trash2} size="sm" />} variant="danger" />
    </div>
  );
}

function IconButtonStates() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {(["sm", "md", "lg"] as const).map((s) => (
        <IconButton key={s} size={s} variant="secondary" label={`Copy (${s})`} icon={<Icon icon={Copy} size={s === "lg" ? "md" : "sm"} />} />
      ))}
      <IconButton label="Copy (disabled)" disabled icon={<Icon icon={Copy} size="sm" />} variant="secondary" />
    </div>
  );
}

function KbdPreview() {
  return (
    <p className="flex flex-wrap items-center gap-2 text-body-s text-fg-secondary">
      Search records <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
      <span className="mx-2 text-fg-tertiary">·</span>
      Next result <Kbd>↓</Kbd>
      <span className="mx-2 text-fg-tertiary">·</span>
      Close <Kbd>Esc</Kbd>
    </p>
  );
}

export const DEMOS: Record<string, Demo> = {
  button: { preview: ButtonPreview, states: ButtonStates },
  "icon-button": { preview: IconButtonPreview, states: IconButtonStates },
  kbd: { preview: KbdPreview },
};

/** Renders one demo by slug. Server pages render this, so only the needed group loads. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
