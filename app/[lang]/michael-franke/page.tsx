import type { Metadata } from "next";
import { michaelFranke as content } from "@/content/michael-franke";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Timeline } from "@/components/Timeline";
import { ClaimBox } from "@/components/ClaimBox";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/michael-franke", content[lang].seoTitle, content[lang].description);
}

export default async function MichaelFrankePage({ params }: Props) {
  const michaelFranke = content[await resolveLang(params)];
  const timelineItems = michaelFranke.career.items.map((item) => ({
    id: item.id,
    title: item.title,
    paragraphs: item.paragraphs,
    items: item.items,
    afterItems: item.afterItems,
  }));

  return (
    <>
      <Hero {...michaelFranke.hero} priority />

      <IconRow heading={michaelFranke.iconRow.heading} items={michaelFranke.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{michaelFranke.intro.title}</h2>
          {michaelFranke.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section id="werdegang" surface className="scroll-mt-20">
        <div className="mx-auto max-w-3xl">
          <Timeline items={timelineItems} />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6">
          <ClaimBox>{michaelFranke.signature.claim}</ClaimBox>
          <p className="font-heading font-semibold text-navy">
            {michaelFranke.signature.lines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </p>
        </div>
      </Section>
    </>
  );
}
