import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageHeader, Section } from "@/components/docs/Doc";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { AssemblingSeal } from "@/components/blocks/AssemblingSeal";
import { BentoGrid, BentoCell, TrustStrip, Testimonial, Footer } from "@/components/blocks/Marketing";
import { Pricing, Faq, ScrollStory } from "@/components/blocks/Interactive";
import { BentoFingerprints, BentoStates, StoryVisual } from "@/components/blocks/LandingVisuals";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Brand blocks" };

function Block({ id, title, intro, code, rules, children }: { id: string; title: string; intro: string; code: string; rules: string[]; children: ReactNode }) {
  return (
    <Section id={id} title={title} intro={intro}>
      <div className="grid gap-6">
        <div className="overflow-hidden rounded-lg border border-line bg-base">{children}</div>
        <div className="grid gap-6 lg:grid-cols-2">
          <ul className="grid list-disc content-start gap-2 ps-5 text-body-s text-fg-secondary">
            {rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <CodeBlock code={code} />
        </div>
      </div>
    </Section>
  );
}

export default function BlocksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="Brand blocks"
        lede={
          <>
            Sections for marketing pages, in the brand register: slower, larger, still one accent. Every block takes its copy as props.{" "}
            <Link href="/landing" className="underline">
              See them composed into a landing page
            </Link>
            .
          </>
        }
      />
      <Block
        id="hero"
        title="Hero"
        intro="The seal assembles from the Imigongo lattice: points leave the field, travel into the rings, and the seal locks in."
        code={`<Hero eyebrow="…" title="Proof you can hold up." lede="…" actions={…} />\n// or on its own\n<AssemblingSeal size={240} />`}
        rules={["One hero per page, one seal per hero.", "The assembly plays once on load, about 1.3s, then rests. Reduced motion shows the finished seal.", "Headline under 8 words; one sentence of lede; at most two actions."]}
      >
        <div className="cx-gridlines grid place-items-center py-12">
          <AssemblingSeal size={200} />
        </div>
      </Block>
      <Block
        id="bento"
        title="Bento grid"
        intro="Live components as illustrations, on a 6-column grid."
        code={`<BentoGrid>\n  <BentoCell span={4} rows={2} title="…" body="…" visual={<RecordCard … />} />\n  <BentoCell span={2} … />\n</BentoGrid>`}
        rules={["Show the real component, never a screenshot of it.", "One idea per cell; title says the benefit.", "Cells lift 1px on hover, like record cards."]}
      >
        <div className="p-5">
          <BentoGrid>
            <BentoCell span={3} visual={<BentoStates />} title="Six states, one meaning each" body="Only Verified is green." />
            <BentoCell span={3} visual={<BentoFingerprints />} title="Hashes people can compare" body="A fingerprint per record." />
          </BentoGrid>
        </div>
      </Block>
      <Block
        id="story"
        title="Scroll story"
        intro="Steps scroll on one side; the visual for the step in the middle of the screen stays pinned on the other. On phones each visual sits under its step."
        code={`<ScrollStory steps={[{ id, title, body, visual }, …]} />`}
        rules={["Three to five steps.", "Visuals cross-fade (slow, standard); text dims when it is not the active step.", "Never scroll-jack: the page scrolls normally."]}
      >
        <div className="p-5 md:p-8">
          <ScrollStory
            steps={[
              { id: "a", title: "Start with a claim", body: "Until it is checked, it is just a claim.", visual: <StoryVisual step={0} /> },
              { id: "b", title: "Cipher checks the sources", body: "Registry, survey and transfers are compared.", visual: <StoryVisual step={1} /> },
              { id: "c", title: "The record is sealed", body: "Anyone can see who verified it and when.", visual: <StoryVisual step={3} /> },
            ]}
          />
        </div>
      </Block>
      <Block id="trust" title="Trust strip" intro="Facts people can check, not a wall of logos." code={`<TrustStrip label="…" items={[{ value: "4.8M", label: "parcels checkable" }, …]} />`} rules={["Numbers in tabular mono.", "No partner logos unless you have written permission to use them."]}>
        <TrustStrip label="Sample figures" items={[{ value: "4.8M", label: "parcels checkable" }, { value: "30", label: "districts connected" }, { value: "12 s", label: "median check" }, { value: "0", label: "records changed after sealing" }]} />
      </Block>
      <Block id="testimonial" title="Testimonial" intro="One quote, a named person and a fact that backs it up." code={`<Testimonial quote="…" name="…" role="…" proof="2,140 records sealed" />`} rules={["Real people only, with their consent. Sample copy here is fictional.", "Quote a result, not a compliment."]}>
        <div className="p-5">
          <Testimonial quote="A buyer used to wait three weeks for a search. Now they scan the certificate and see the seal before they sit down." name="Claudine Uwera (sample)" role="Land officer, fictional district office" proof="2,140 records sealed" />
        </div>
      </Block>
      <Block id="pricing" title="Pricing" intro="Plans side by side; the period toggle rolls the numbers." code={`<Pricing periodLabel="…" monthlyLabel="…" yearlyLabel="…" plans={[…]} />`} rules={["The featured plan gets an accent hairline and a label, never a filled card.", "Prices come pre-formatted for the locale."]}>
        <div className="p-5 md:p-8">
          <Pricing
            periodLabel="Billing period"
            monthlyLabel="Monthly"
            yearlyLabel="Yearly"
            featuredLabel="Most offices choose this"
            plans={[
              { id: "a", name: "Landowners", blurb: "Check and share your records.", price: { monthly: "0", yearly: "0" }, unit: "RWF", features: ["Verify any certificate", "Share proof"], cta: <Button className="w-full">Get started</Button> },
              { id: "b", name: "Offices", blurb: "Issue and seal records.", price: { monthly: "180,000", yearly: "150,000" }, unit: "RWF a month", features: ["Issue records", "Audit log"], cta: <Button variant="primary" className="w-full">Talk to us</Button>, featured: true },
              { id: "c", name: "Banks", blurb: "Collateral monitoring.", price: { monthly: "1,450,000", yearly: "1,200,000" }, unit: "RWF a month", features: ["Monitoring", "API"], cta: <Button className="w-full">Talk to us</Button> },
            ]}
          />
        </div>
      </Block>
      <Block id="faq" title="FAQ" intro="Accordion of the questions people ask first." code={`<Faq items={[{ q: "…", a: "…" }]} />`} rules={["Five to eight questions.", "Answer in the first sentence."]}>
        <div className="p-5 md:p-8">
          <Faq items={[{ q: "Do I need an account to check a seal?", a: "No. Scan the QR code or type the record ID." }, { q: "Can a sealed record be changed?", a: "No. A change makes a new version with its own seal." }]} />
        </div>
      </Block>
      <Block id="footer" title="Footer" intro="Wordmark, three link columns, legal line, the stepped Imigongo pattern fading out." code={`<Footer note="…" columns={[{ title, links }]} legal={…} />`} rules={["At most four columns.", "The pattern stays under 10% strength."]}>
        <Footer note="Proof, not promises." columns={[{ title: "Products", links: [{ label: "Cipher Land", href: "#" }, { label: "Cipher Capital", href: "#" }] }, { title: "Verify", links: [{ label: "Scan a QR code", href: "#" }] }, { title: "Company", links: [{ label: "About", href: "#" }] }]} legal={<span>© 2026 Cipher (sample)</span>} />
      </Block>
    </>
  );
}
