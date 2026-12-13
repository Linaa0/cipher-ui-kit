import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, Section, Specimen, Rules, Rule, Code, ScrollX } from "@/components/docs/Doc";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Demo } from "@/components/docs/demos/Demo";
import { StatusBadge } from "@/components/docs/StatusBadge";
import { REGISTRY, bySlug, statusNote } from "@/components/docs/registry";
import { Kbd } from "@/components/ui/Display";

export function generateStaticParams() {
  return REGISTRY.map((e) => ({ slug: e.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = bySlug((await params).slug);
  return { title: e ? e.name : "Component" };
}

const th = "border-b border-line py-2.5 pe-4 text-start text-overline eyebrow font-medium text-fg-tertiary";
const td = "border-b border-line py-3 pe-4 align-top";

export default async function ComponentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = bySlug(slug);
  if (!e) notFound();
  const i = REGISTRY.indexOf(e);
  const prev = REGISTRY[i - 1];
  const next = REGISTRY[i + 1];

  return (
    <>
      <PageHeader
        eyebrow={`Components · ${e.group}`}
        title={e.name}
        lede={e.summary}
        aside={
          <div className="grid gap-3 rounded-lg border border-line p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-label">Status</span>
              <StatusBadge status={e.status} />
            </div>
            <p className="text-caption text-fg-secondary">{statusNote(e.status)}</p>
            <code className="block whitespace-pre-wrap break-words rounded-sm bg-inset px-2 py-1.5 font-mono text-mono-s text-fg">{e.imports}</code>
          </div>
        }
      />

      <Section id="preview" title="Preview" intro="Live. Try it with the keyboard, in both themes and both densities from the top bar.">
        <Specimen label="Live">
          <Demo group={e.demo} slug={e.slug} />
        </Specimen>
      </Section>

      {e.states && (
        <Section id="states" title="Variants and states" intro="Every variant, size and state, so changes are easy to review.">
          <Specimen label="States">
            <Demo group={e.demo} slug={e.slug} part="states" />
          </Specimen>
        </Section>
      )}

      <Section id="props" title="Props" intro={<>Every component also forwards its native props, merges <Code>className</Code> last and accepts a <Code>ref</Code>.</>}>
        <ScrollX label="Props table">
          <table className="w-full min-w-[560px] border-collapse text-body-s">
            <thead>
              <tr>
                <th className={th}>Prop</th>
                <th className={th}>Type</th>
                <th className={th}>Default</th>
                <th className={th}>Description</th>
              </tr>
            </thead>
            <tbody>
              {e.props.map((p) => (
                <tr key={p.name}>
                  <td className={`${td} whitespace-nowrap font-mono text-mono-s text-fg`}>{p.name}</td>
                  <td className={`${td} font-mono text-mono-s text-fg-secondary`}>{p.type}</td>
                  <td className={`${td} font-mono text-mono-s text-fg-tertiary`}>{p.default ?? "—"}</td>
                  <td className={`${td} text-fg-secondary`}>{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollX>
      </Section>

      <Section id="keyboard" title="Keyboard">
        {e.keyboard.length ? (
          <table className="w-full border-collapse text-body-s">
            <thead>
              <tr>
                <th className={th}>Keys</th>
                <th className={th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {e.keyboard.map(([k, a]) => (
                <tr key={k}>
                  <td className={`${td} whitespace-nowrap`}>
                    <span className="flex flex-wrap gap-1">
                      {k.split(" / ").map((key) => (
                        <Kbd key={key}>{key}</Kbd>
                      ))}
                    </span>
                  </td>
                  <td className={`${td} text-fg-secondary`}>{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-body-s text-fg-secondary">Not interactive. It is skipped by Tab.</p>
        )}
      </Section>

      <Section id="motion" title="Motion" intro="Product register: transform and opacity only, tokens for every duration and curve.">
        <dl className="border-t border-line">
          {e.motion.map(([what, spec]) => (
            <div key={what} className="grid gap-1 border-b border-line py-3 md:grid-cols-[160px_1fr] md:gap-6">
              <dt className="text-label">{what}</dt>
              <dd className="text-body-s text-fg-secondary">{spec}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="rules" title="Rules">
        <Rules>
          {e.dos.map((r) => (
            <Rule key={r} kind="do">
              {r}
            </Rule>
          ))}
          {e.donts.map((r) => (
            <Rule key={r} kind="dont">
              {r}
            </Rule>
          ))}
        </Rules>
      </Section>

      <Section id="code" title="Code">
        <div className="grid gap-4">
          <CodeBlock label="Import" code={e.imports} />
          <CodeBlock label="Usage" code={e.code} />
        </div>
      </Section>

      <nav aria-label="More components" className="mx-auto flex max-w-[1200px] justify-between gap-4 px-4 py-10 md:px-8 lg:px-12">
        {prev ? (
          <Link href={`/components/${prev.slug}`} className="grid gap-1 rounded-md text-body-s">
            <span className="text-caption text-fg-tertiary">Previous</span>
            <span className="text-fg">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/components/${next.slug}`} className="grid gap-1 rounded-md text-end text-body-s">
            <span className="text-caption text-fg-tertiary">Next</span>
            <span className="text-fg">{next.name}</span>
          </Link>
        )}
      </nav>
    </>
  );
}
