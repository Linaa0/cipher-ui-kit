import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Lockup } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icon/Icon";
import { Hero, BlockSection, BentoGrid, BentoCell, TrustStrip, Testimonial, Footer } from "./Marketing";
import { ScrollStory, Pricing, Faq } from "./Interactive";
import { BentoCapital, BentoFingerprints, BentoParcel, BentoRecord, BentoStates, StoryVisual } from "./LandingVisuals";

/* The landing page, composed only from blocks. All copy is sample copy for a fictional launch. */

export function LandingPage() {
  return (
    <div className="min-h-dvh bg-base text-fg">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-overlay focus:px-4 focus:py-3 focus:text-label">
        Skip to content
      </a>
      <header className="cx-glass sticky top-0 z-30 border-b border-line">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 md:px-8 lg:px-12">
          <Link href="/landing" aria-label="Cipher, home" className="inline-flex min-h-tap items-center rounded-sm">
            <Lockup height={14} />
          </Link>
          <nav aria-label="Main" className="hidden flex-1 gap-1 md:flex">
            {[
              ["How it works", "#how"],
              ["Products", "#products"],
              ["Pricing", "#pricing"],
              ["Questions", "#faq"],
            ].map(([l, h]) => (
              <a key={h} href={h} className="inline-flex min-h-10 items-center rounded-md px-3 text-body-s text-fg-secondary hover:bg-hover hover:text-fg">
                {l}
              </a>
            ))}
          </nav>
          <div className="ms-auto flex gap-2">
            <Button variant="ghost" asChild className="hidden md:inline-flex">
              <Link href="/screens/verify">Verify a certificate</Link>
            </Button>
            <Button variant="primary" asChild>
              <Link href="/screens/land-record">Open Cipher</Link>
            </Button>
          </div>
        </div>
      </header>

      <main id="main">
        <Hero
          eyebrow="Cipher Land · Cipher Capital · Cipher Permit"
          title="Proof you can hold up."
          lede="Cipher checks land titles, collateral and permits against the registries that issue them, and gives every record a seal anyone can verify in seconds."
          actions={
            <>
              <Button variant="primary" size="lg" asChild>
                <Link href="/screens/verify">
                  Verify a certificate <Icon icon={ArrowRight} size="sm" className="rtl:-scale-x-100" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#how">See how it works</a>
              </Button>
            </>
          }
          meta={
            <>
              <span>Free for landowners</span>
              <span>Checks in about 12 seconds</span>
            </>
          }
        />

        <TrustStrip
          label="Sample figures"
          items={[
            { value: "4.8M", label: "parcels checkable" },
            { value: "30", label: "districts connected" },
            { value: "12 s", label: "median check" },
            { value: "0", label: "records changed after sealing" },
          ]}
        />

        <BlockSection id="products" eyebrow="What you get" title="One seal, three products, every record readable at a glance.">
          <BentoGrid>
            <BentoCell span={4} rows={2} visual={<BentoRecord />} title="A record that answers first" body="“Verified. Owned by … since …”, then the evidence, then the proof. Nobody has to read a hash to trust it." />
            <BentoCell span={2} visual={<BentoStates />} title="Six states, one meaning each" body="Only Verified is green. Everything else says what it is." />
            <BentoCell span={2} visual={<BentoFingerprints />} title="Hashes people can compare" body="Each record has its own Imigongo fingerprint." />
            <BentoCell span={3} visual={<BentoParcel />} title="Cipher Land" body="Title, survey and transfers, with the plot you can see." />
            <BentoCell span={3} visual={<BentoCapital />} title="Cipher Capital" body="Collateral that stays verified for the life of the loan." />
          </BentoGrid>
        </BlockSection>

        <BlockSection id="how" eyebrow="How it works" title="From a claim to a seal in four steps.">
          <ScrollStory
            steps={[
              { id: "claim", title: "Start with a claim", body: "Someone says they own a plot, a loan is secured on it, or a permit was granted. Until it is checked, it is just a claim.", visual: <StoryVisual step={0} /> },
              { id: "check", title: "Cipher checks the sources", body: "The registry, the survey and every transfer are compared. If anything disagrees, the record says so.", visual: <StoryVisual step={1} /> },
              { id: "attest", title: "People attest, and it's logged", body: "Land officers and surveyors sign what they saw, when and how. Each attestation is hashed into the chain of custody.", visual: <StoryVisual step={2} /> },
              { id: "seal", title: "The record is sealed", body: "Anyone with the QR code or the record ID can see the seal, who verified it and when, without an account.", visual: <StoryVisual step={3} /> },
            ]}
          />
        </BlockSection>

        <BlockSection id="voices" title="Built with the people who use it.">
          <Testimonial
            quote="A buyer used to wait three weeks for a search. Now they scan the certificate in my office and see the seal before they sit down."
            name="Claudine Uwera (sample)"
            role="Land officer, fictional district office"
            proof="2,140 records sealed"
          />
        </BlockSection>

        <BlockSection id="pricing" eyebrow="Pricing" title="Free to verify. Pay to issue." lede="Checking a seal is always free. Institutions pay for issuing and monitoring records. Sample prices.">
          <Pricing
            periodLabel="Billing period"
            monthlyLabel="Monthly"
            yearlyLabel="Yearly, 2 months free"
            featuredLabel="Most offices choose this"
            plans={[
              { id: "people", name: "Landowners", blurb: "Check and share your own records.", price: { monthly: "0", yearly: "0" }, unit: "RWF", features: ["Verify any certificate", "Share proof with a bank", "Alerts on your parcels"], cta: <Button className="w-full">Get started</Button> },
              { id: "office", name: "Offices", blurb: "Land offices, SACCOs and notaries.", price: { monthly: "180,000", yearly: "150,000" }, unit: "RWF a month", features: ["Issue and seal records", "Audit log and exports", "10 staff seats"], cta: <Button variant="primary" className="w-full">Talk to us</Button>, featured: true },
              { id: "bank", name: "Banks", blurb: "Collateral across a portfolio.", price: { monthly: "1,450,000", yearly: "1,200,000" }, unit: "RWF a month", features: ["Portfolio monitoring", "API and webhooks", "Dispute alerts"], cta: <Button className="w-full">Talk to us</Button> },
            ]}
          />
        </BlockSection>

        <BlockSection id="faq" eyebrow="Questions" title="What people ask first.">
          <Faq
            items={[
              { q: "Do I need an account to check a seal?", a: "No. Scan the QR code or type the record ID. You'll see the seal, who verified the record and when." },
              { q: "What does Verified actually mean?", a: "The record matches the registry that issues it, every attestation in its chain of custody is signed, and nothing has changed since it was sealed." },
              { q: "What if a record is disputed?", a: "The seal shows Disputed and the record says why and what happens next. Disputed is an honest answer, not an error." },
              { q: "Can a sealed record be changed?", a: "No. A change makes a new version with its own seal. The old one stays in the chain of custody." },
            ]}
          />
        </BlockSection>

        <section className="border-b border-line">
          <div className="mx-auto grid max-w-7xl justify-items-start gap-6 px-4 py-20 md:px-8 lg:px-12">
            <h2 className="max-w-[20ch] text-h2 text-balance">Check a certificate now. It takes about 12 seconds.</h2>
            <Button variant="primary" size="lg" asChild>
              <Link href="/screens/verify">Verify a certificate</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer
        note="Proof, not promises. A fictional company used to demonstrate the Cipher design system."
        columns={[
          { title: "Products", links: [{ label: "Cipher Land", href: "/screens/land-record" }, { label: "Cipher Capital", href: "/screens/capital" }, { label: "Cipher Permit", href: "/screens/permit" }] },
          { title: "Verify", links: [{ label: "Scan a QR code", href: "/screens/verify" }, { label: "How seals work", href: "/foundations/seal" }] },
          { title: "Design system", links: [{ label: "Overview", href: "/" }, { label: "Components", href: "/components" }, { label: "Blocks", href: "/blocks" }] },
        ]}
        legal={
          <>
            <span>© 2026 Cipher (sample)</span>
            <span className="font-mono">v0.7</span>
          </>
        }
      />
    </div>
  );
}
