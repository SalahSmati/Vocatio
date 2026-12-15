import type { Metadata } from "next";
import { ueberUns as content } from "@/content/ueber-uns";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ClaimBox } from "@/components/ClaimBox";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/ueber-uns", content[lang].seoTitle, content[lang].description);
}

export default async function UeberUnsPage({ params }: Props) {
  const ueberUns = content[await resolveLang(params)];
  return (
    <>
      <Hero {...ueberUns.hero} priority />

      <IconRow heading={ueberUns.iconRow.heading} items={ueberUns.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{ueberUns.intro.title}</h2>
          {ueberUns.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section id="kompetenzen" surface>
        <h2>{ueberUns.competencies.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ueberUns.competencies.items.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-28">
              <ServiceCard title={item.title} text={item.text} />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{ueberUns.philosophy.title}</h2>
          {ueberUns.philosophy.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-muted">
              {paragraph}
            </p>
          ))}
          <ClaimBox>{ueberUns.philosophy.claim}</ClaimBox>
        </div>
      </Section>
    </>
  );
}
