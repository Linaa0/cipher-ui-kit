"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Checkbox, RadioGroup, Switch } from "@/components/ui/Choice";
import { Combobox, Select } from "@/components/ui/Select";
import { Field } from "@/components/ui/Field";
import { Input, Textarea } from "@/components/ui/Input";
import { OtpInput } from "@/components/ui/OtpInput";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icon/Icon";
import type { Demo } from "./types";

const UPI = /^\d+\/\d+\/\d+\/\d+\/\d+$/;

function InputPreview() {
  const [v, setV] = useState("1/02/05/3417");
  const [touched, setTouched] = useState(true);
  const error = touched && !UPI.test(v) ? "A UPI has five parts, like 1/02/05/03/3417." : undefined;
  return (
    <div className="grid max-w-sm gap-5">
      <Field label="Parcel UPI" hint="Printed on the title, top right." error={error} required>
        <Input mono value={v} onChange={(e) => setV(e.target.value)} onBlur={() => setTouched(true)} placeholder="1/02/05/03/3417" />
      </Field>
      <Field label="Search records" hideLabel>
        <Input type="search" leading={<Icon icon={Search} size="sm" />} placeholder="Search by owner, UPI or district" />
      </Field>
    </div>
  );
}

function InputStates() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Field label="Default">
        <Input placeholder="Jean Mukamana" />
      </Field>
      <Field label="With unit" hint="Last transfer price.">
        <Input inputMode="numeric" defaultValue="18,500,000" leading={<span className="text-caption">RWF</span>} />
      </Field>
      <Field label="Error" error="Enter the national ID as 16 digits.">
        <Input mono defaultValue="1199080012" />
      </Field>
      <Field label="Disabled" disabled hint="Set by the registry.">
        <Input defaultValue="Gasabo" />
      </Field>
      <Field label="Optional" optional>
        <Input />
      </Field>
      <Field label="Long label: Izina ry’umuntu wanditswe nka nyir’ubutaka">
        <Input />
      </Field>
    </div>
  );
}

function TextareaPreview() {
  return (
    <div className="grid max-w-md gap-5">
      <Field label="Reason for refusal" hint="Shared with the applicant.">
        <Textarea rows={3} placeholder="The site plan does not match the parcel boundary." />
      </Field>
    </div>
  );
}

const PROVINCES = [
  { value: "kigali", label: "Kigali City" },
  { value: "north", label: "Northern" },
  { value: "south", label: "Southern" },
  { value: "east", label: "Eastern" },
  { value: "west", label: "Western" },
];

function SelectPreview() {
  return (
    <div className="grid max-w-xs gap-5">
      <Field label="Province">
        <Select options={PROVINCES} defaultValue="kigali" />
      </Field>
      <Field label="Province (error)" error="Choose a province.">
        <Select options={PROVINCES} />
      </Field>
    </div>
  );
}

const DISTRICTS = [
  ["gasabo", "Gasabo", "Kigali"], ["kicukiro", "Kicukiro", "Kigali"], ["nyarugenge", "Nyarugenge", "Kigali"],
  ["bugesera", "Bugesera", "Eastern"], ["gatsibo", "Gatsibo", "Eastern"], ["kayonza", "Kayonza", "Eastern"],
  ["kirehe", "Kirehe", "Eastern"], ["ngoma", "Ngoma", "Eastern"], ["nyagatare", "Nyagatare", "Eastern"],
  ["rwamagana", "Rwamagana", "Eastern"], ["burera", "Burera", "Northern"], ["gakenke", "Gakenke", "Northern"],
  ["gicumbi", "Gicumbi", "Northern"], ["musanze", "Musanze", "Northern"], ["rulindo", "Rulindo", "Northern"],
  ["huye", "Huye", "Southern"], ["muhanga", "Muhanga", "Southern"], ["nyanza", "Nyanza", "Southern"],
  ["karongi", "Karongi", "Western"], ["rubavu", "Rubavu", "Western"], ["rusizi", "Rusizi", "Western"],
].map(([value, label, meta]) => ({ value, label, textValue: label, meta }));

function ComboboxPreview() {
  const [v, setV] = useState<string | null>("gasabo");
  return (
    <div className="grid max-w-xs gap-3">
      <Field label="District">
        <Combobox options={DISTRICTS} value={v} onValueChange={setV} placeholder="Choose a district" searchPlaceholder="Search districts" />
      </Field>
      <p className="font-mono text-mono-s text-fg-tertiary">value: {v ?? "null"}</p>
    </div>
  );
}

function CheckboxPreview() {
  return (
    <div className="grid gap-1">
      <Checkbox label="I confirm the seller is present" defaultChecked />
      <Checkbox label="Email me when this record changes" hint="At most one email a day." />
      <Checkbox label="Select all parcels" checked="indeterminate" />
      <Checkbox label="Disabled" disabled />
    </div>
  );
}

function RadioPreview() {
  return (
    <RadioGroup
      label="Proof format"
      defaultValue="pdf"
      options={[
        { value: "pdf", label: "PDF certificate", hint: "Printable, with a QR code." },
        { value: "json", label: "Signed JSON", hint: "For systems that check proofs automatically." },
        { value: "link", label: "Link only", disabled: true },
      ]}
    />
  );
}

function SwitchPreview() {
  return (
    <div className="grid max-w-md gap-1">
      <Switch label="Notify me when this record changes" defaultChecked />
      <Switch label="Show technical proof by default" hint="Hash, block and timestamp under every record." labelFirst />
      <Switch label="Disabled" disabled />
    </div>
  );
}

function OtpPreview() {
  const [state, setState] = useState<"idle" | "success" | "error">("idle");
  const [code, setCode] = useState("");
  return (
    <div className="grid gap-4">
      <Field label="Code from SMS" hint="Try 482913 for success; any other code shows an error." error={state === "error" ? "That code didn't match. Check the SMS and try again." : undefined}>
        <OtpInput
          value={code}
          onChange={(c) => {
            setCode(c);
            if (state !== "idle") setState("idle");
          }}
          onComplete={(c) => setState(c === "482913" ? "success" : "error")}
          state={state}
        />
      </Field>
      <div>
        <Button size="sm" variant="ghost" onClick={() => { setCode(""); setState("idle"); }}>
          Reset
        </Button>
      </div>
    </div>
  );
}

export const DEMOS: Record<string, Demo> = {
  input: { preview: InputPreview, states: InputStates },
  textarea: { preview: TextareaPreview },
  select: { preview: SelectPreview },
  combobox: { preview: ComboboxPreview },
  checkbox: { preview: CheckboxPreview },
  radio: { preview: RadioPreview },
  switch: { preview: SwitchPreview },
  otp: { preview: OtpPreview },
};

/** Renders one demo by slug. Server pages render this, so only the needed group loads. */
export function View({ slug, part = "preview" }: { slug: string; part?: "preview" | "states" }) {
  const d = DEMOS[slug];
  const C = part === "states" ? d?.states : d?.preview;
  return C ? <C /> : null;
}
