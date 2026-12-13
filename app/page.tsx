import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Seal } from "@/components/seal/Seal";
import { Wordmark } from "@/components/brand/Wordmark";
import { Pattern } from "@/components/brand/Pattern";
import { Icon } from "@/components/icon/Icon";
import { NAV } from "@/components/docs/nav";

const PRINCIPLES = [
  ["Proof first", "Lead with what is verified and by whom. Technical detail is one tap away, never in the way."],
  ["One signal", "Malachite means verified, primary action or live. If everything is green, nothing is."],
  ["Calm under load", "Dense data stays quiet: hairlines, surface steps and type do the work, not color or shadow."],
  ["Built for every hand", "A 360px Android on 3G and a fund manager on two monitors use the same system."],
] as const;

export default function Overview() {
  const foundations = NAV.filter((g) => g.title === "Foundations" || g.title === "Brand").flatMap((g) => g.items);
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <Pattern variant="lattice" fade="left" className="hidden md:block [mask-position:right]" />
        <div className="relative mx-auto grid max-w-[1200px] grid-cols-12 gap-x-6 px-4 pb-14 pt-14 md:px-8 lg:px-12 lg:pb-20 lg:pt-24">
          <div className="col-span-12 lg:col-span-8">
            <Wordmark height={28} className="mb-10 text-fg" />
            <h1 className="text-h1 md:text-display-xl">Proof, not promises.</h1>
            <p className="mt-6 max-w-[56ch] text-body-l text-fg-secondary">
              The design system behind Cipher Land, Cipher Capital and Cipher Permit. One set of tokens, one seal and one
              accent, so a landowner in Musanze and an auditor in Kigali both know they are looking at a Cipher record.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-mono-s text-fg-tertiary">
              <span>Version 0.3 · Foundations upgrade</span>
              <span>Updated 13 Dec 2026</span>
            </div>
          </div>
          <div className="col-span-12 mt-12 flex items-end lg:col-span-4 lg:mt-0 lg:justify-end">
            <Seal state="verified" size={176} animate label="Cipher Seal, verified" />
          </div>
        </div>
      </section>

      <section aria-labelledby="principles" className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-8 lg:px-12 lg:py-16">
          <h2 id="principles" className="eyebrow mb-6 text-overline text-fg-tertiary">
            Principles
          </h2>
          <ol className="grid border-l border-t border-line md:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map(([title, body], i) => (
              <li key={title} className="border-b border-r border-line p-6">
                <span className="font-mono text-mono-s text-fg-tertiary">0{i + 1}</span>
                <h3 className="mt-6 text-h4">{title}</h3>
                <p className="mt-2 text-body-s text-fg-secondary">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="foundations" className="border-b border-line">
        <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-8 lg:px-12 lg:py-16">
          <h2 id="foundations" className="eyebrow mb-6 text-overline text-fg-tertiary">
            Foundations and brand
          </h2>
          <ul className="grid border-t border-line md:grid-cols-3">
            {foundations.map((f, i) => (
              <li key={f.href} className="border-b border-line md:[&:not(:nth-child(3n))]:border-r">
                <Link
                  href={f.href}
                  className="group flex min-h-16 items-center gap-4 px-4 py-4 transition-colors duration-fast ease-standard hover:bg-hover"
                >
                  <span className="w-6 font-mono text-mono-s text-fg-tertiary">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-body-m">{f.label}</span>
                  <Icon icon={ArrowRight} size="sm" className="ml-auto text-fg-tertiary transition-transform duration-fast ease-standard group-hover:translate-x-0.5 group-hover:text-fg" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
