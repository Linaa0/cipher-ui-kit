"use client";

import { useState } from "react";
import { Copy, Download, ExternalLink, MoreHorizontal, Share2, SlidersHorizontal, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContextMenu, Dialog, Menu, Popover, Sheet } from "@/components/ui/Overlays";
import { Drawer } from "@/components/ui/Drawer";
import { Field } from "@/components/ui/Field";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { RadioGroup, Switch } from "@/components/ui/Choice";
import { Tooltip } from "@/components/ui/Tooltip";
import { toast, Toaster } from "@/components/ui/Toast";
import { Seal } from "@/components/seal/Seal";
import { Icon } from "@/components/icon/Icon";
import type { Demo } from "./types";

function TooltipPreview() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Tooltip content="Copy hash">
        <Button icon={<Icon icon={Copy} size="sm" />}>Hover or focus me</Button>
      </Tooltip>
      <Tooltip content="Open in a new tab" side="right">
        <IconButton noTooltip label="Open in a new tab" variant="secondary" icon={<Icon icon={ExternalLink} size="sm" />} />
      </Tooltip>
      <Tooltip content="Always open" defaultOpen side="bottom" shortcut={["Ctrl", "C"]}>
        <span tabIndex={0} className="rounded-sm text-body-s text-fg-secondary underline decoration-dotted underline-offset-4">
          Open by default
        </span>
      </Tooltip>
    </div>
  );
}

function PopoverPreview() {
  return (
    <div className="flex flex-wrap gap-3">
      <Popover>
        <Popover.Trigger asChild>
          <Button icon={<Icon icon={SlidersHorizontal} size="sm" />}>Filters</Button>
        </Popover.Trigger>
        <Popover.Content align="start" className="w-72">
          <div className="grid gap-4">
            <p className="text-label">Filter records</p>
            <Field label="Owner name">
              <Input placeholder="Any" />
            </Field>
            <Switch label="Verified only" defaultChecked />
          </div>
        </Popover.Content>
      </Popover>
      <Popover>
        <Popover.Trigger className="inline-flex items-center gap-2 rounded-md text-body-s text-fg-secondary hover:text-fg">
          <Seal state="verified" size={16} decorative /> What does verified mean?
        </Popover.Trigger>
        <Popover.Content side="top" className="w-64 text-fg-secondary">
          The record matches the registry and its proof was checked on the public ledger at the time shown.
        </Popover.Content>
      </Popover>
    </div>
  );
}

function MenuPreview() {
  const [hash, setHash] = useState(true);
  return (
    <div className="flex items-center gap-3">
      <span className="text-body-s text-fg-secondary">Record actions</span>
      <Menu>
        <Menu.Trigger asChild>
          <IconButton label="More actions" variant="secondary" icon={<Icon icon={MoreHorizontal} size="sm" />} />
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Label>Record</Menu.Label>
          <Menu.Item icon={<Icon icon={Copy} size="sm" />} shortcut="Ctrl C">
            Copy UPI
          </Menu.Item>
          <Menu.Item icon={<Icon icon={Download} size="sm" />}>Download proof</Menu.Item>
          <Menu.Item icon={<Icon icon={Share2} size="sm" />}>Share link</Menu.Item>
          <Menu.Separator />
          <Menu.CheckboxItem checked={hash} onCheckedChange={setHash}>
            Show hash
          </Menu.CheckboxItem>
          <Menu.Separator />
          <Menu.Item variant="danger" icon={<Icon icon={Trash2} size="sm" />}>
            Revoke access
          </Menu.Item>
        </Menu.Content>
      </Menu>
    </div>
  );
}

function ContextMenuPreview() {
  return (
    <ContextMenu>
      <ContextMenu.Trigger className="flex h-32 items-center justify-center rounded-lg border border-dashed border-line-strong text-body-s text-fg-secondary">
        Right-click or long-press here
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Label>1/02/05/03/3417</ContextMenu.Label>
        <ContextMenu.Item icon={<Icon icon={ExternalLink} size="sm" />}>Open record</ContextMenu.Item>
        <ContextMenu.Item icon={<Icon icon={Copy} size="sm" />} shortcut="Ctrl C">
          Copy UPI
        </ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item variant="danger" icon={<Icon icon={Trash2} size="sm" />}>
          Remove from list
        </ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  );
}

function DialogPreview() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="danger">Revoke access</Button>
      </Dialog.Trigger>
      <Dialog.Content
        title="Revoke Eric's access?"
        description="Eric Habimana will no longer see this record. Proof links he already shared keep working until they expire."
        size="sm"
        footer={
          <>
            <Dialog.Close asChild>
              <Button variant="ghost">Keep access</Button>
            </Dialog.Close>
            <Button variant="danger" onClick={() => setOpen(false)}>
              Revoke access
            </Button>
          </>
        }
      />
    </Dialog>
  );
}

function SheetPreview() {
  return (
    <Sheet>
      <Sheet.Trigger asChild>
        <Button>Open record</Button>
      </Sheet.Trigger>
      <Sheet.Content
        title={<span className="font-mono">1/02/05/03/3417</span>}
        description="Kimironko, Gasabo"
        footer={
          <>
            <Sheet.Close asChild>
              <Button variant="ghost">Close</Button>
            </Sheet.Close>
            <Button variant="primary">Download proof</Button>
          </>
        }
      >
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-body-s">
          <dt className="text-fg-secondary">Owner</dt>
          <dd>Jean Mukamana</dd>
          <dt className="text-fg-secondary">Area</dt>
          <dd className="tabular">612 m²</dd>
          <dt className="text-fg-secondary">Last transfer</dt>
          <dd className="tabular">RWF 18,500,000</dd>
        </dl>
      </Sheet.Content>
    </Sheet>
  );
}

function DrawerPreview() {
  return (
    <Drawer>
      <Drawer.Trigger asChild>
        <Button icon={<Icon icon={Share2} size="sm" />}>Share proof</Button>
      </Drawer.Trigger>
      <Drawer.Content
        title="Share proof"
        description="Anyone with the link can check this record. They can't change it."
        footer={
          <>
            <Button variant="primary">Copy link</Button>
            <Drawer.Close asChild>
              <Button variant="ghost">Cancel</Button>
            </Drawer.Close>
          </>
        }
      >
        <RadioGroup
          label="Link expires"
          defaultValue="7d"
          options={[
            { value: "24h", label: "In 24 hours" },
            { value: "7d", label: "In 7 days" },
            { value: "never", label: "Never" },
          ]}
        />
      </Drawer.Content>
    </Drawer>
  );
}

function ToastPreview() {
  return (
    <div className="flex flex-wrap gap-3">
      <Toaster />
      <Button variant="verify" onClick={() => toast.seal("verified", "Title verified", { description: "UPI 1/02/05/03/3417 · just now" })}>
        Verified toast
      </Button>
      <Button onClick={() => toast.seal("pending", "Verification started", { description: "Usually under a minute." })}>Pending toast</Button>
      <Button onClick={() => toast("Proof downloaded", { action: { label: "Open", onClick: () => undefined } })}>Neutral toast</Button>
      <Button variant="ghost" onClick={() => toast.seal("revoked", "Access revoked", { description: "Eric Habimana" })}>
        Revoked toast
      </Button>
    </div>
  );
}

export const DEMOS: Record<string, Demo> = {
  tooltip: { preview: TooltipPreview },
  popover: { preview: PopoverPreview },
  "dropdown-menu": { preview: MenuPreview },
  "context-menu": { preview: ContextMenuPreview },
  dialog: { preview: DialogPreview },
  sheet: { preview: SheetPreview },
  drawer: { preview: DrawerPreview },
  toast: { preview: ToastPreview },
};

/** Renders one demo by slug. Server pages render this, so only the needed group loads. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
