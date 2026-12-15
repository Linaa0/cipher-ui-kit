// Data for every component docs page. The page template reads this; demos live in components/docs/demos.

export type Status = "alpha" | "beta" | "stable";
export type Group = "Actions" | "Inputs" | "Navigation" | "Overlays" | "Display" | "Signature" | "Flows" | "Data" | "Shell";
export type DemoGroup = "actions" | "inputs" | "navigation" | "overlays" | "display" | "identity" | "flows" | "data" | "shell";

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface Entry {
  slug: string;
  name: string;
  group: Group;
  demo: DemoGroup;
  status: Status;
  summary: string;
  /** What the import line looks like. */
  imports: string;
  props: PropRow[];
  keyboard: [string, string][];
  motion: [string, string][];
  dos: string[];
  donts: string[];
  code: string;
  /** The demo file also has a states view (every variant laid out). */
  states?: boolean;
}

const STATUS_NOTE: Record<Status, string> = {
  alpha: "API may change. Fine for prototypes, check the changelog before shipping.",
  beta: "API settled. Behaviour and visuals may still be polished.",
  stable: "Safe to build on. Breaking changes only in a major version.",
};
export const statusNote = (s: Status) => STATUS_NOTE[s];

const classNameRow: PropRow = { name: "className", type: "string", description: "Merged last, so your classes win over the defaults." };
const fieldNote = "Inside a Field it reads id, aria-describedby, required and invalid from the Field.";

import { CIPHER_ENTRIES } from "./registry-cipher";

const PRIMITIVES: Entry[] = [
  /* -------------------------------------------------- Actions */
  {
    slug: "button",
    states: true,
    name: "Button",
    group: "Actions",
    demo: "actions",
    status: "beta",
    summary: "Starts an action. Five variants, three sizes. Loading swaps the label for the seal loader without changing the width.",
    imports: `import { Button } from "@/components/ui/Button";`,
    props: [
      { name: "variant", type: `"primary" | "secondary" | "ghost" | "danger" | "verify"`, default: `"secondary"`, description: "Primary is the one main action on a screen. Verify starts a verification and carries the seal." },
      { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "md follows the density control height. Touch targets stay 44px on touch screens." },
      { name: "loading", type: "boolean", default: "false", description: "Disables the button, keeps its width and shows the seal loader." },
      { name: "loadingLabel", type: "string", description: "Announced while loading, e.g. “Checking the record”." },
      { name: "icon", type: "ReactNode", description: "Leading icon. Use <Icon size=\"sm\"> inside sm and md buttons." },
      { name: "keyAction", type: "boolean", default: "false", description: "Adds the diamond focus ticks. For the single key action on a screen." },
      { name: "asChild", type: "boolean", default: "false", description: "Renders the child (a Link) with button styles." },
      classNameRow,
    ],
    keyboard: [["Enter / Space", "Activates the button"], ["Tab", "Moves focus to the next control"]],
    motion: [
      ["Press", `scale(0.98) on :active, fast (140ms), standard curve. From the token component.button.press-scale.`],
      ["Hover", "Background color only, fast (140ms)."],
      ["Loading", "Label fades to invisible in place (no width change); seal loader traces its outline at 1.4s per loop."],
      ["Reduced motion", "No press scale. The loader becomes a static ring."],
    ],
    dos: [
      "Use one primary button per screen. Everything else is secondary or ghost.",
      "Write the label as the verb and the object: “Verify title”, “Download proof”.",
      "Use the verify variant only for the action that starts a verification.",
    ],
    donts: [
      "Don't color a button by meaning other than danger. Accent is never a decoration.",
      "Don't disable a button without saying why nearby.",
      "Don't use the loading state for more than a few seconds; show progress instead.",
    ],
    code: `<Button variant="primary">Verify title</Button>
<Button variant="verify">Check this record</Button>
<Button variant="secondary" icon={<Icon icon={Download} size="sm" />}>Download proof</Button>
<Button variant="primary" loading loadingLabel="Checking the record">Verify title</Button>
<Button asChild variant="ghost"><Link href="/records">All records</Link></Button>`,
  },
  {
    slug: "icon-button",
    states: true,
    name: "Icon button",
    group: "Actions",
    demo: "actions",
    status: "beta",
    summary: "An icon-only button. It always has a name, and that name is also its tooltip.",
    imports: `import { IconButton } from "@/components/ui/IconButton";`,
    props: [
      { name: "label", type: "string", description: "Required. Accessible name and tooltip text." },
      { name: "icon", type: "ReactNode", description: "The icon. Decorative: the label carries the meaning." },
      { name: "variant", type: `"primary" | "secondary" | "ghost" | "danger"`, default: `"ghost"`, description: "Same colors as Button." },
      { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "Square. md follows the density control height." },
      { name: "shortcut", type: "string[]", description: "Keys shown in the tooltip, e.g. [\"Ctrl\", \"K\"]." },
      { name: "noTooltip", type: "boolean", default: "false", description: "Only when a visible text label sits right next to it." },
      classNameRow,
    ],
    keyboard: [["Enter / Space", "Activates"], ["Focus", "Shows the tooltip after the tooltip delay"], ["Escape", "Hides the tooltip"]],
    motion: [["Tooltip", "Grows from the button, 8px away, base (220ms) in and 70% of that out."], ["Press", "Same as Button."]],
    dos: ["Use for frequent, well-known actions: copy, close, more.", "Keep labels short and specific: “Copy hash”, not “Copy”."],
    donts: ["Don't use an icon button for the main action of a screen.", "Don't rely on the icon alone for meaning."],
    code: `<IconButton label="Copy hash" icon={<Icon icon={Copy} size="sm" />} />
<IconButton label="Search records" shortcut={["Ctrl", "K"]} icon={<Icon icon={Search} size="sm" />} />`,
  },
  {
    slug: "kbd",
    name: "Kbd",
    group: "Actions",
    demo: "actions",
    status: "beta",
    summary: "A key on the keyboard, in menus, tooltips and help text.",
    imports: `import { Kbd } from "@/components/ui/Display";`,
    props: [{ name: "children", type: "ReactNode", description: "One key per Kbd." }, classNameRow],
    keyboard: [],
    motion: [["None", "Static."]],
    dos: ["One Kbd per key, with a plain space or “then” between steps."],
    donts: ["Don't write the platform symbol on its own: write Ctrl on Windows and ⌘ on Mac."],
    code: `<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>`,
  },

  /* -------------------------------------------------- Inputs */
  {
    slug: "input",
    states: true,
    name: "Input and Field",
    group: "Inputs",
    demo: "inputs",
    status: "beta",
    summary: "Text input wrapped in a Field that wires the label, hint and error. The error grows in and is announced.",
    imports: `import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";`,
    props: [
      { name: "Field label", type: "ReactNode", description: "Visible label. Required, even when hidden visually with hideLabel." },
      { name: "Field hint", type: "ReactNode", description: "Help under the control. Stays visible when an error shows." },
      { name: "Field error", type: "ReactNode", description: "Marks the control invalid and animates the message in." },
      { name: "Field required / optional", type: "boolean", description: "Required is announced; optional shows a visible “(optional)”." },
      { name: "Input leading / trailing", type: "ReactNode", description: "Icon, unit or action inside the border." },
      { name: "Input mono", type: "boolean", default: "false", description: "Geist Mono for IDs, UPIs and hashes." },
      { name: "Input invalid", type: "boolean", description: fieldNote },
      classNameRow,
    ],
    keyboard: [["Tab", "Moves into and out of the input"]],
    motion: [
      ["Error message", "Height 0 → auto with opacity, fast (140ms) on the enter curve; exit 70% on the exit curve. The form below slides instead of jumping."],
      ["Focus", "Border and ring color change, instant (80ms)."],
    ],
    dos: ["Say what is wrong and how to fix it: “UPI has 5 parts, like 1/02/05/03/3417”.", "Validate on blur or submit, not on every key."],
    donts: ["Don't use placeholder text as the label.", "Don't show an error before the person has finished typing."],
    code: `<Field label="Parcel UPI" hint="Five parts, separated by slashes" error={error}>
  <Input mono placeholder="1/02/05/03/3417" />
</Field>`,
  },
  {
    slug: "textarea",
    name: "Textarea",
    group: "Inputs",
    demo: "inputs",
    status: "beta",
    summary: "Multi-line text that grows with its content where the browser supports it.",
    imports: `import { Field } from "@/components/ui/Field";
import { Textarea } from "@/components/ui/Input";`,
    props: [{ name: "rows", type: "number", default: "3", description: "Starting height." }, { name: "invalid", type: "boolean", description: fieldNote }, classNameRow],
    keyboard: [["Tab", "Leaves the textarea"], ["Enter", "New line"]],
    motion: [["Focus", "Same as Input."]],
    dos: ["Use for notes and reasons, like why a permit was refused."],
    donts: ["Don't use for structured data that has its own control."],
    code: `<Field label="Reason for refusal"><Textarea rows={4} /></Field>`,
  },
  {
    slug: "select",
    name: "Select",
    group: "Inputs",
    demo: "inputs",
    status: "beta",
    summary: "Pick one from a short list. The menu grows from the trigger and supports typeahead.",
    imports: `import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";`,
    props: [
      { name: "options", type: "SelectOption[]", description: "{ value, label, textValue?, disabled? }" },
      { name: "value / defaultValue", type: "string", description: "Controlled or uncontrolled." },
      { name: "onValueChange", type: "(v: string) => void", description: "Called with the new value." },
      { name: "placeholder", type: "string", description: "Defaults to the translated “Select”." },
      classNameRow,
    ],
    keyboard: [["Space / Enter / ↓", "Opens the list"], ["↑ ↓", "Moves through options"], ["Type a letter", "Jumps to the matching option"], ["Escape", "Closes without changing"]],
    motion: [["Open", "Grows from the trigger (origin-aware), base (220ms) on the enter curve, 8px offset."], ["Close", "70% of the open duration, exit curve."]],
    dos: ["Use for up to about 12 options."],
    donts: ["Don't use for two options: use a segmented control or radios."],
    code: `<Field label="Province">
  <Select options={[{ value: "kgl", label: "Kigali" }, { value: "east", label: "Eastern" }]} />
</Field>`,
  },
  {
    slug: "combobox",
    name: "Combobox",
    group: "Inputs",
    demo: "inputs",
    status: "alpha",
    summary: "Searchable single choice for long lists: districts, issuers, record IDs.",
    imports: `import { Field } from "@/components/ui/Field";
import { Combobox } from "@/components/ui/Select";`,
    props: [
      { name: "options", type: "ComboboxOption[]", description: "{ value, label, textValue, meta? }. Search matches textValue and meta." },
      { name: "value / defaultValue", type: "string | null", description: "Controlled or uncontrolled. Choosing the current option clears it." },
      { name: "onValueChange", type: "(v: string | null) => void", description: "Called with the new value." },
      { name: "searchPlaceholder / emptyText", type: "string / ReactNode", description: "Defaults come from the strings provider." },
      classNameRow,
    ],
    keyboard: [["Enter / ↓", "Opens"], ["Type", "Filters"], ["↑ ↓", "Moves through results (wraps)"], ["Enter", "Chooses"], ["Escape", "Closes"]],
    motion: [["Open", "Same as Select."]],
    dos: ["Show a secondary value (code, district) in meta when names repeat."],
    donts: ["Don't use for fewer than about 12 options."],
    code: `<Combobox options={districts} placeholder="Choose a district" />`,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    group: "Inputs",
    demo: "inputs",
    status: "beta",
    summary: "On or off for a choice that is saved later. Supports an indeterminate state.",
    imports: `import { Checkbox } from "@/components/ui/Choice";`,
    props: [
      { name: "label", type: "ReactNode", description: "Clicking it toggles the box." },
      { name: "hint", type: "ReactNode", description: "Linked as the description." },
      { name: "checked / defaultChecked", type: `boolean | "indeterminate"`, description: "Controlled or uncontrolled." },
      { name: "onCheckedChange", type: "(c) => void", description: "Called with the new state." },
    ],
    keyboard: [["Space", "Toggles"]],
    motion: [["Tick", "Draws along its path, fast (140ms) on the enter curve."]],
    dos: ["Write labels as positive statements: “Email me when a record changes”."],
    donts: ["Don't use a checkbox for something that applies instantly: use a Switch."],
    code: `<Checkbox label="I confirm the seller is present" defaultChecked />`,
  },
  {
    slug: "radio",
    name: "Radio group",
    group: "Inputs",
    demo: "inputs",
    status: "beta",
    summary: "One choice from a small set, all visible at once.",
    imports: `import { RadioGroup } from "@/components/ui/Choice";`,
    props: [
      { name: "options", type: "RadioOption[]", description: "{ value, label, hint?, disabled? }" },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "value / defaultValue / onValueChange", type: "string", description: "Controlled or uncontrolled." },
    ],
    keyboard: [["Tab", "Moves into the group (to the checked option)"], ["↑ ↓ ← →", "Moves and selects"]],
    motion: [["Dot", "Scales in, fast (140ms) on the enter curve."]],
    dos: ["Order options from most to least common."],
    donts: ["Don't use for more than about 5 options."],
    code: `<RadioGroup label="Proof format" defaultValue="pdf" options={[{ value: "pdf", label: "PDF" }, { value: "json", label: "JSON" }]} />`,
  },
  {
    slug: "switch",
    name: "Switch",
    group: "Inputs",
    demo: "inputs",
    status: "beta",
    summary: "A setting that takes effect immediately.",
    imports: `import { Switch } from "@/components/ui/Choice";`,
    props: [
      { name: "label", type: "ReactNode", description: "Clicking it toggles the switch." },
      { name: "hint", type: "ReactNode", description: "Linked as the description." },
      { name: "labelFirst", type: "boolean", default: "false", description: "Label before the switch, for settings lists." },
      { name: "checked / defaultChecked / onCheckedChange", type: "boolean", description: "Controlled or uncontrolled." },
    ],
    keyboard: [["Space / Enter", "Toggles"]],
    motion: [["Thumb", "Layout spring, snappy (stiffness 520, damping 42). Reduced motion: instant."]],
    dos: ["Use for preferences that apply right away."],
    donts: ["Don't use inside a form that has a Save button."],
    code: `<Switch label="Notify me when this record changes" defaultChecked />`,
  },
  {
    slug: "otp",
    name: "Code input (OTP)",
    group: "Inputs",
    demo: "inputs",
    status: "alpha",
    summary: "Six cells for a one-time code or PIN. Paste anywhere fills them; SMS autofill works.",
    imports: `import { OtpInput } from "@/components/ui/OtpInput";`,
    props: [
      { name: "length", type: "number", default: "6", description: "Number of cells." },
      { name: "value / defaultValue / onChange", type: "string", description: "Controlled or uncontrolled." },
      { name: "onComplete", type: "(code: string) => void", description: "Called once when every cell is filled." },
      { name: "state", type: `"idle" | "success" | "error"`, default: `"idle"`, description: "Success flashes the accent ring once." },
      { name: "mode", type: `"numeric" | "alphanumeric"`, default: `"numeric"`, description: "Alphanumeric for permit codes." },
      classNameRow,
    ],
    keyboard: [["0–9", "Fills the next cell"], ["Backspace", "Clears the last cell"], ["Ctrl V", "Pastes the whole code"]],
    motion: [["Caret", "Blinks in the active cell (steps, no fade)."], ["Success", "Accent ring once, slow (360ms). Accent because the code is verified."], ["Reduced motion", "Caret is steady."]],
    dos: ["Submit automatically on complete, and keep a visible button as a fallback."],
    donts: ["Don't clear the code on error: let the person fix one digit."],
    code: `<Field label="Code from SMS"><OtpInput onComplete={check} state={state} /></Field>`,
  },

  /* -------------------------------------------------- Navigation */
  {
    slug: "segmented-control",
    name: "Segmented control",
    group: "Navigation",
    demo: "navigation",
    status: "beta",
    summary: "Switches a view or mode in place. The indicator slides between segments.",
    imports: `import { SegmentedControl } from "@/components/ui/Tabs";`,
    props: [
      { name: "options", type: "SegmentOption[]", description: "{ value, label, icon?, disabled? }" },
      { name: "label", type: "string", description: "Accessible name of the group." },
      { name: "value / defaultValue / onValueChange", type: "string", description: "Always has a value; it cannot be cleared." },
      { name: "size", type: `"sm" | "md"`, default: `"md"`, description: "" },
      { name: "fill", type: "boolean", default: "false", description: "Stretch to full width on phones." },
    ],
    keyboard: [["Tab", "Moves into the group"], ["← →", "Moves between segments"], ["Space / Enter", "Selects"]],
    motion: [["Indicator", "Shared layout (layoutId), snappy spring. Reduced motion: jumps."]],
    dos: ["Use for 2 to 4 short options of equal weight: Map / List."],
    donts: ["Don't use for navigation between pages: use Tabs or links."],
    code: `<SegmentedControl label="View" options={[{ value: "map", label: "Map" }, { value: "list", label: "List" }]} />`,
  },
  {
    slug: "tabs",
    name: "Tabs",
    group: "Navigation",
    demo: "navigation",
    status: "beta",
    summary: "Views of the same object, such as a record's summary, history and documents.",
    imports: `import { Tabs } from "@/components/ui/Tabs";`,
    props: [
      { name: "Tabs value / defaultValue / onValueChange", type: "string", description: "Controlled or uncontrolled." },
      { name: "Tabs.Trigger value", type: "string", description: "Matches a Tabs.Panel value." },
      { name: "activationMode", type: `"automatic" | "manual"`, default: `"automatic"`, description: "Manual when panels are slow to render." },
    ],
    keyboard: [["Tab", "Into the tab list, then into the panel"], ["← →", "Between tabs"], ["Home / End", "First / last tab"]],
    motion: [["Underline", "Shared layout (layoutId), snappy spring."], ["Panel", "No transition: content swaps instantly so data never looks stale."]],
    dos: ["Keep labels to one or two words."],
    donts: ["Don't nest tabs inside tabs."],
    code: `<Tabs defaultValue="summary">
  <Tabs.List aria-label="Record">
    <Tabs.Trigger value="summary">Summary</Tabs.Trigger>
    <Tabs.Trigger value="history">History</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Panel value="summary">…</Tabs.Panel>
  <Tabs.Panel value="history">…</Tabs.Panel>
</Tabs>`,
  },
  {
    slug: "breadcrumbs",
    name: "Breadcrumbs",
    group: "Navigation",
    demo: "navigation",
    status: "beta",
    summary: "Where you are. The middle collapses on phones.",
    imports: `import { Breadcrumbs } from "@/components/ui/Navigation";`,
    props: [
      { name: "items", type: "Crumb[]", description: "{ label, href? }. The last item is the current page." },
      { name: "renderLink", type: "(href, children, className) => ReactNode", description: "Use your router's Link." },
      classNameRow,
    ],
    keyboard: [["Tab", "Through the links"]],
    motion: [["None", "Static."]],
    dos: ["Start at the product, not at “Home”, when the product is the home."],
    donts: ["Don't make the current page a link."],
    code: `<Breadcrumbs items={[{ label: "Land", href: "/land" }, { label: "Gasabo", href: "/land/gasabo" }, { label: "1/02/05/03/3417" }]} />`,
  },
  {
    slug: "pagination",
    name: "Pagination",
    group: "Navigation",
    demo: "navigation",
    status: "beta",
    summary: "Pages through long lists. Phones show “Page 3 of 12” with previous and next.",
    imports: `import { Pagination } from "@/components/ui/Navigation";`,
    props: [
      { name: "page", type: "number", description: "Current page, from 1." },
      { name: "total", type: "number", description: "Number of pages." },
      { name: "onPageChange", type: "(p: number) => void", description: "" },
      { name: "siblings", type: "number", default: "1", description: "Pages shown either side of the current one." },
    ],
    keyboard: [["Tab", "Through the buttons"], ["Enter / Space", "Goes to the page"]],
    motion: [["None", "Numbers are tabular so the row never shifts."]],
    dos: ["Keep the page in the URL so it survives a refresh."],
    donts: ["Don't paginate fewer than 50 rows: just show them."],
    code: `<Pagination page={page} total={24} onPageChange={setPage} />`,
  },
  {
    slug: "accordion",
    name: "Accordion",
    group: "Navigation",
    demo: "navigation",
    status: "beta",
    summary: "Sections that open in place. Height animates from Radix's measured size.",
    imports: `import { Accordion } from "@/components/ui/Navigation";`,
    props: [
      { name: "type", type: `"single" | "multiple"`, description: "One open at a time, or many." },
      { name: "collapsible", type: "boolean", description: "With single: allow closing the open item." },
      { name: "value / defaultValue / onValueChange", type: "string | string[]", description: "Controlled or uncontrolled." },
    ],
    keyboard: [["Enter / Space", "Opens or closes"], ["↑ ↓", "Between headers"], ["Home / End", "First / last header"]],
    motion: [["Height", "0 ↔ measured, base (220ms) enter curve; close at 70% on the exit curve."], ["Chevron", "Rotates 180°, base (220ms)."], ["Reduced motion", "Instant."]],
    dos: ["Use for secondary detail, like the technical proof under a record."],
    donts: ["Don't hide information people need to make the decision."],
    code: `<Accordion type="single" collapsible>
  <Accordion.Item value="proof">
    <Accordion.Trigger>Technical proof</Accordion.Trigger>
    <Accordion.Panel>…</Accordion.Panel>
  </Accordion.Item>
</Accordion>`,
  },

  /* -------------------------------------------------- Overlays */
  {
    slug: "tooltip",
    name: "Tooltip",
    group: "Overlays",
    demo: "overlays",
    status: "beta",
    summary: "A few words on hover and focus. Grows from its trigger.",
    imports: `import { Tooltip, TooltipProvider } from "@/components/ui/Tooltip";`,
    props: [
      { name: "content", type: "ReactNode", description: "A few words." },
      { name: "side / align", type: "string", default: `"top" / "center"`, description: "Flips when there is no room." },
      { name: "shortcut", type: "string[]", description: "Keys shown after the text." },
      { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "Controlled or uncontrolled." },
    ],
    keyboard: [["Focus", "Opens after the delay"], ["Escape", "Closes"]],
    motion: [["Open", "Origin-aware grow, base (220ms) on the enter curve, 8px offset. Delay 400ms; next tooltip within 300ms opens at once."], ["Close", "70% of the open duration."]],
    dos: ["Wrap toolbars in TooltipProvider so neighbouring tooltips open at once after the first."],
    donts: ["Don't put the only copy of important text in a tooltip: touch screens can't hover."],
    code: `<Tooltip content="Copy hash"><button>…</button></Tooltip>`,
  },
  {
    slug: "popover",
    name: "Popover",
    group: "Overlays",
    demo: "overlays",
    status: "beta",
    summary: "Rich content anchored to a control: a filter form, a seal explanation.",
    imports: `import { Popover } from "@/components/ui/Overlays";`,
    props: [
      { name: "Popover.Content side / align", type: "string", default: `"bottom" / "center"`, description: "Flips and shifts to stay on screen." },
      { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "Controlled or uncontrolled." },
      { name: "modal", type: "boolean", default: "false", description: "Trap focus inside." },
    ],
    keyboard: [["Enter / Space", "Opens from the trigger"], ["Tab", "Moves inside"], ["Escape", "Closes and returns focus"]],
    motion: [["Open", "Origin-aware grow from the trigger, base (220ms), 8px offset."], ["Close", "70%, exit curve."]],
    dos: ["Keep it to one task."],
    donts: ["Don't open a popover from a popover."],
    code: `<Popover>
  <Popover.Trigger asChild><Button>Filters</Button></Popover.Trigger>
  <Popover.Content>…</Popover.Content>
</Popover>`,
  },
  {
    slug: "dropdown-menu",
    name: "Dropdown menu",
    group: "Overlays",
    demo: "overlays",
    status: "beta",
    summary: "A list of actions from a button. Typeahead, arrow keys and checkable items.",
    imports: `import { Menu } from "@/components/ui/Overlays";`,
    props: [
      { name: "Menu.Item icon / shortcut / variant", type: `ReactNode / string / "default" | "danger"`, description: "Shortcut is display only." },
      { name: "Menu.Item onSelect", type: "(e) => void", description: "Runs the action; the menu closes." },
      { name: "Menu.CheckboxItem checked / onCheckedChange", type: "boolean", description: "For view options." },
      { name: "Menu.Content side / align", type: "string", default: `"bottom" / "center"`, description: "" },
      { name: "modal", type: "boolean", default: "false", description: "Non-modal so the page stays readable to screen readers; focus still moves into the menu." },
    ],
    keyboard: [["Enter / Space / ↓", "Opens"], ["↑ ↓", "Moves"], ["Type a letter", "Jumps to the item"], ["Enter", "Runs"], ["Escape", "Closes and returns focus"]],
    motion: [["Open", "Origin-aware grow, base (220ms), 8px offset."], ["Close", "70%, exit curve."]],
    dos: ["Put the destructive action last, after a separator."],
    donts: ["Don't hide the primary action in a menu."],
    code: `<Menu>
  <Menu.Trigger asChild><IconButton label="More actions" icon={…} /></Menu.Trigger>
  <Menu.Content align="end">
    <Menu.Item shortcut="Ctrl C">Copy UPI</Menu.Item>
    <Menu.Separator />
    <Menu.Item variant="danger">Revoke access</Menu.Item>
  </Menu.Content>
</Menu>`,
  },
  {
    slug: "context-menu",
    name: "Context menu",
    group: "Overlays",
    demo: "overlays",
    status: "alpha",
    summary: "Right-click or long-press menu. Opens where the pointer is.",
    imports: `import { ContextMenu } from "@/components/ui/Overlays";`,
    props: [
      { name: "ContextMenu.Trigger", type: "element", description: "The area that listens for right-click and long-press." },
      { name: "ContextMenu.Item icon / shortcut / variant", type: "", description: "Same as Menu.Item." },
    ],
    keyboard: [["Shift F10 / Menu key", "Opens on the focused trigger"], ["↑ ↓", "Moves"], ["Enter", "Runs"], ["Escape", "Closes"]],
    motion: [["Open", "Grows from the pointer, base (220ms)."]],
    dos: ["Duplicate every action somewhere visible."],
    donts: ["Don't make the context menu the only way to do something."],
    code: `<ContextMenu>
  <ContextMenu.Trigger>…row…</ContextMenu.Trigger>
  <ContextMenu.Content><ContextMenu.Item>Open record</ContextMenu.Item></ContextMenu.Content>
</ContextMenu>`,
  },
  {
    slug: "dialog",
    name: "Dialog",
    group: "Overlays",
    demo: "overlays",
    status: "beta",
    summary: "Interrupts to ask for a decision. Focus is trapped and returns to the trigger.",
    imports: `import { Dialog } from "@/components/ui/Overlays";`,
    props: [
      { name: "Dialog.Content title", type: "ReactNode", description: "Required. Read when the dialog opens." },
      { name: "description", type: "ReactNode", description: "One sentence on the consequence." },
      { name: "footer", type: "ReactNode", description: "Actions, end-aligned, primary last." },
      { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "" },
      { name: "hideClose", type: "boolean", default: "false", description: "Escape still closes." },
    ],
    keyboard: [["Escape", "Closes"], ["Tab", "Cycles inside the dialog"]],
    motion: [["Open", "Fade and rise 8px with 0.98 scale, base (220ms), enter curve. Scrim fades with it."], ["Close", "70%, exit curve."], ["Reduced motion", "Fade only."]],
    dos: ["Title with the question: “Revoke Jean's access?”.", "Label buttons with the outcome, not “OK”."],
    donts: ["Don't open a dialog on page load."],
    code: `<Dialog>
  <Dialog.Trigger asChild><Button variant="danger">Revoke</Button></Dialog.Trigger>
  <Dialog.Content title="Revoke access?" description="Jean will no longer see this record." footer={…} />
</Dialog>`,
  },
  {
    slug: "sheet",
    name: "Sheet",
    group: "Overlays",
    demo: "overlays",
    status: "beta",
    summary: "A side panel for detail and edit flows on larger screens.",
    imports: `import { Sheet } from "@/components/ui/Overlays";`,
    props: [
      { name: "Sheet.Content side", type: `"end" | "start"`, default: `"end"`, description: "Logical: end is the right in left-to-right languages." },
      { name: "title / description / footer", type: "ReactNode", description: "Same as Dialog." },
    ],
    keyboard: [["Escape", "Closes"], ["Tab", "Cycles inside"]],
    motion: [["Open", "Slides from the edge, slow (360ms), enter curve."], ["Close", "70%, exit curve."], ["Reduced motion", "Fade only."]],
    dos: ["Keep the list behind it visible so people keep their place."],
    donts: ["Don't use on phones: use Drawer."],
    code: `<Sheet>
  <Sheet.Trigger asChild><Button>Open record</Button></Sheet.Trigger>
  <Sheet.Content title="1/02/05/03/3417">…</Sheet.Content>
</Sheet>`,
  },
  {
    slug: "drawer",
    name: "Mobile drawer",
    group: "Overlays",
    demo: "overlays",
    status: "alpha",
    summary: "Bottom sheet for phones. Drag down to dismiss; a flick closes it even after a short drag.",
    imports: `import { Drawer } from "@/components/ui/Drawer";`,
    props: [
      { name: "Drawer.Content title / description / footer", type: "ReactNode", description: "Footer respects the home-indicator safe area." },
      { name: "open / onOpenChange", type: "boolean", description: "Controlled or uncontrolled." },
      { name: "snapPoints", type: "(number | string)[]", description: "Optional heights to rest at." },
    ],
    keyboard: [["Escape", "Closes"], ["Tab", "Cycles inside"]],
    motion: [["Open", "Slides up, slow (360ms), enter curve."], ["Drag", "Follows the finger 1:1; release with velocity closes, otherwise springs back."], ["Close", "70%, exit curve."]],
    dos: ["Keep actions in the footer, within thumb reach."],
    donts: ["Don't put a scrolling map inside: the drag will fight it."],
    code: `<Drawer>
  <Drawer.Trigger asChild><Button>Share proof</Button></Drawer.Trigger>
  <Drawer.Content title="Share proof">…</Drawer.Content>
</Drawer>`,
  },
  {
    slug: "toast",
    name: "Toast",
    group: "Overlays",
    demo: "overlays",
    status: "beta",
    summary: "Brief news after an action. Stacks, expands on hover, swipes away. Verification events carry the seal.",
    imports: `import { Toaster, toast } from "@/components/ui/Toast";`,
    props: [
      { name: "toast(title, opts)", type: "function", description: "Neutral message." },
      { name: "toast.seal(state, title, opts)", type: "function", description: "Verification event with the seal for that state." },
      { name: "toast.success / error / warning / info", type: "function", description: "Status messages." },
      { name: "opts.description / action / duration", type: "", description: "Duration defaults to 5s; hover or focus pauses it." },
    ],
    keyboard: [["Alt T", "Moves focus to the toasts"], ["Tab", "Through toast actions"], ["Escape", "Dismisses the focused toast"]],
    motion: [["Enter", "Rises from the bottom, slow (360ms)."], ["Stack", "Older toasts scale back; hover expands."], ["Swipe", "Follows the finger; release past the threshold dismisses."]],
    dos: ["Say what happened: “Proof downloaded”."],
    donts: ["Don't put errors that need action in a toast: use inline errors."],
    code: `toast.seal("verified", "Title verified", { description: "UPI 1/02/05/03/3417" });`,
  },

  /* -------------------------------------------------- Display */
  {
    slug: "badge",
    name: "Badge",
    group: "Display",
    demo: "display",
    status: "beta",
    summary: "A status label. Accent means verified or live, nothing else.",
    imports: `import { Badge } from "@/components/ui/Display";`,
    props: [
      { name: "tone", type: `"neutral" | "accent" | "success" | "warning" | "danger" | "info"`, default: `"neutral"`, description: "" },
      { name: "dot", type: "boolean", description: "Leading dot." },
      { name: "live", type: "boolean", description: "Pulsing dot, for live states only." },
      classNameRow,
    ],
    keyboard: [],
    motion: [["Live", "Ring pulses every 1.8s. The only decorative loop allowed. Reduced motion: still dot."]],
    dos: ["Write the state in words, so color is never the only signal."],
    donts: ["Don't use accent for “new” or “featured”."],
    code: `<Badge tone="accent" dot>Verified</Badge>
<Badge tone="warning">Pending review</Badge>`,
  },
  {
    slug: "tag",
    name: "Tag",
    group: "Display",
    demo: "display",
    status: "beta",
    summary: "A neutral, user-made label: a filter, a district, a category. Optionally removable.",
    imports: `import { Tag } from "@/components/ui/Display";`,
    props: [
      { name: "onRemove", type: "() => void", description: "Shows the remove button." },
      { name: "removeLabel", type: "string", description: "Accessible name for remove, e.g. “Remove Gasabo”." },
      { name: "icon", type: "ReactNode", description: "" },
    ],
    keyboard: [["Tab", "To the remove button"], ["Enter / Space", "Removes"]],
    motion: [["None", "Static. Lists of tags may animate removal with layout."]],
    dos: ["Use for things people choose."],
    donts: ["Don't color tags by meaning: that is what badges are for."],
    code: `<Tag onRemove={() => …} removeLabel="Remove Gasabo">Gasabo</Tag>`,
  },
  {
    slug: "avatar",
    name: "Avatar and stack",
    group: "Display",
    demo: "display",
    status: "beta",
    summary: "A person (round) or organisation (square). Stacks show signers with an announced overflow.",
    imports: `import { Avatar, AvatarStack } from "@/components/ui/Avatar";`,
    props: [
      { name: "name", type: "string", description: "Initials and accessible name." },
      { name: "src", type: "string", description: "Image. Falls back to initials." },
      { name: "kind", type: `"person" | "org"`, default: `"person"`, description: "" },
      { name: "size", type: `"sm" | "md" | "lg"`, default: `"md"`, description: "24, 32, 48px." },
      { name: "AvatarStack people / max", type: "{ name, src? }[] / number", default: "4", description: "" },
    ],
    keyboard: [],
    motion: [["Fallback", "Initials show after 300ms if the image is slow."]],
    dos: ["Use square avatars for banks, ministries and notaries."],
    donts: ["Don't use avatars as the only way to say who signed."],
    code: `<AvatarStack people={[{ name: "Jean Mukamana" }, { name: "Eric Habimana" }]} />`,
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    group: "Display",
    demo: "display",
    status: "beta",
    summary: "Placeholder in the shape of content, with the lattice texture and a slow sheen.",
    imports: `import { Skeleton } from "@/components/ui/Display";`,
    props: [{ name: "shape", type: `"line" | "block" | "circle"`, default: `"line"`, description: "" }, classNameRow],
    keyboard: [],
    motion: [["Sheen", "Moves across in 1.4s loops. Reduced motion: static."]],
    dos: ["Wrap skeletons in one element with role=\"status\" and a label."],
    donts: ["Don't show a skeleton for less than 300ms: it flickers."],
    code: `<div role="status" aria-label="Loading record"><Skeleton className="w-40" /><Skeleton shape="block" className="h-24" /></div>`,
  },
  {
    slug: "progress",
    name: "Progress",
    group: "Display",
    demo: "display",
    status: "beta",
    summary: "Linear progress. Neutral by default, accent only while a verification runs.",
    imports: `import { Progress } from "@/components/ui/Avatar";`,
    props: [
      { name: "value", type: "number", description: "0–100. Undefined is indeterminate." },
      { name: "label", type: "string", description: "Accessible name." },
      { name: "showValue", type: "boolean", description: "Percent after the bar, tabular." },
      { name: "tone", type: `"neutral" | "accent"`, default: `"neutral"`, description: "" },
      { name: "size", type: `"sm" | "md"`, default: `"md"`, description: "" },
    ],
    keyboard: [],
    motion: [["Fill", "scaleX transform, slow (360ms). Never animates width."], ["Indeterminate", "A segment sweeps; reduced motion shows a still half bar."]],
    dos: ["Use when a task takes more than about 2 seconds."],
    donts: ["Don't fake progress."],
    code: `<Progress label="Uploading deed" value={64} showValue />`,
  },
  {
    slug: "divider",
    name: "Divider",
    group: "Display",
    demo: "display",
    status: "beta",
    summary: "A hairline. Chevron variant for section breaks on brand and docs pages.",
    imports: `import { Divider } from "@/components/ui/Display";`,
    props: [
      { name: "orientation", type: `"horizontal" | "vertical"`, default: `"horizontal"`, description: "" },
      { name: "variant", type: `"line" | "chevron"`, default: `"line"`, description: "Chevron is never used in product." },
      { name: "label", type: "ReactNode", description: "Centered text, e.g. “or”." },
    ],
    keyboard: [],
    motion: [["None", "Static."]],
    dos: ["Prefer space and surface steps; use a divider when they aren't enough."],
    donts: ["Don't stack dividers and borders on the same edge."],
    code: `<Divider />
<Divider label="or" />`,
  },
];

export const REGISTRY: Entry[] = [...PRIMITIVES, ...CIPHER_ENTRIES];

import { COMPONENT_LIST } from "./component-list";
if (process.env.NODE_ENV !== "production" && COMPONENT_LIST.map(([s]) => s).join() !== REGISTRY.map((e) => e.slug).join()) {
  throw new Error("components/docs/component-list.ts is out of step with registry.ts");
}

export const GROUPS: Group[] = ["Actions", "Inputs", "Navigation", "Overlays", "Display", "Signature", "Flows", "Data", "Shell"];
export const CIPHER_GROUPS: Group[] = ["Signature", "Flows", "Data", "Shell"];
export const bySlug = (s: string) => REGISTRY.find((e) => e.slug === s);
