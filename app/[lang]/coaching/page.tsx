import type { Metadata } from "next";
import { coaching as content } from "@/content/coaching";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { CheckList } from "@/components/CheckList";
import { CtaButton } from "@/components/CtaButton";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/coaching", content[lang].seoTitle, content[lang].description);
}

export default async function CoachingPage({ params }: Props) {
  const coaching = content[await resolveLang(params)];
  return (
    <>
      <Hero {...coaching.hero} priority />
      <IconRow heading={coaching.iconRow.heading} items={coaching.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{coaching.intro.title}</h2>
          {coaching.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section surface>
        <div className="grid gap-10 md:grid-cols-2">
          {[coaching.bewerbung, coaching.karriere].map((block) => (
            <div key={block.id} id={block.id} className="scroll-mt-28">
              <h2>{block.title}</h2>
              <p className="mt-4 text-muted">{block.intro}</p>
              <div className="mt-4"><CheckList items={[...block.items]} /></div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{coaching.paedagogik.title}</h2>
          <p className="mt-5 text-muted">{coaching.paedagogik.paragraph}</p>
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{coaching.cooperation.title}</h2>
          <p className="text-muted">{coaching.cooperation.paragraph}</p>
          <CtaButton label={coaching.cooperation.buttonLabel} />
        </div>
      </Section>
    </>
  );
}
