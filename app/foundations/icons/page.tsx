import type { Metadata } from "next";
import {
  ArrowRight, Check, ChevronDown, Clock, Copy, Download, ExternalLink, FileCheck2, FileText, Filter, Fingerprint,
  History, Info, KeyRound, Landmark, LogOut, MapPin, QrCode, Search, Settings, ShieldCheck, Signature, TriangleAlert,
  Upload, User, Users, Wallet, X, Ban, Bot, Scale, Sun,
  type LucideIcon,
} from "lucide-react";
import { PageHeader, Section, Rules, Rule, Code } from "@/components/docs/Doc";
import { Icon } from "@/components/icon/Icon";

export const metadata: Metadata = { title: "Icons" };

const SET: [LucideIcon, string][] = [
  [Search, "search"], [QrCode, "qr-code"], [MapPin, "map-pin"], [Landmark, "landmark"], [FileText, "file-text"],
  [FileCheck2, "file-check-2"], [Signature, "signature"], [KeyRound, "key-round"], [Fingerprint, "fingerprint"], [ShieldCheck, "shield-check"],
  [History, "history"], [Clock, "clock"], [Scale, "scale"], [Wallet, "wallet"], [Bot, "bot"],
  [User, "user"], [Users, "users"], [Copy, "copy"], [ExternalLink, "external-link"], [Download, "download"],
  [Upload, "upload"], [Filter, "filter"], [Settings, "settings"], [Info, "info"], [TriangleAlert, "triangle-alert"],
  [Ban, "ban"], [Check, "check"], [X, "x"], [ChevronDown, "chevron-down"], [ArrowRight, "arrow-right"],
  [LogOut, "log-out"], [Sun, "sun"],
];

export default function IconsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Foundations"
        title="Icons"
        lede={<>Lucide, and only Lucide. One stroke weight of 1.5px at every size, so a 16px icon and a 24px icon look like the same family. Use the <Code>Icon</Code> wrapper so size and stroke never drift.</>}
      />
      <Section id="sizes" title="Sizes" intro="16 inline with small text and in dense tables. 20 in buttons and inputs. 24 in navigation and on mobile.">
        <div className="flex flex-wrap items-end gap-10">
          {(["sm", "md", "lg"] as const).map((s, i) => (
            <div key={s} className="flex flex-col items-start gap-3">
              <div className="flex gap-3 text-fg">
                <Icon icon={ShieldCheck} size={s} />
                <Icon icon={Landmark} size={s} />
                <Icon icon={Signature} size={s} />
              </div>
              <span className="font-mono text-mono-s text-fg-tertiary">
                {s} · {[16, 20, 24][i]}px · 1.5
              </span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="set" title="Core set" intro="The icons Cipher products reach for most. Names match Lucide exactly.">
        <ul className="grid grid-cols-3 border-l border-t border-line md:grid-cols-6 lg:grid-cols-8">
          {SET.map(([g, name]) => (
            <li key={name} className="flex aspect-square flex-col items-center justify-center gap-3 border-b border-r border-line p-2 text-fg">
              <Icon icon={g} size="lg" />
              <span className="max-w-full truncate font-mono text-[11px] leading-4 text-fg-tertiary">{name}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="rules" title="Rules">
        <Rules>
          <Rule kind="do">Pair an icon with a text label. Icon-only buttons need an accessible name and a tooltip.</Rule>
          <Rule kind="do">Use the Cipher Seal, not a shield or check icon, to mean a record is verified.</Rule>
          <Rule kind="dont">Use rockets, chain links, coins, sparkles or lightning bolts. They signal hype, not proof.</Rule>
          <Rule kind="dont">Mix icon sets, fill outline icons, or change the stroke width per size.</Rule>
        </Rules>
      </Section>
    </>
  );
}
