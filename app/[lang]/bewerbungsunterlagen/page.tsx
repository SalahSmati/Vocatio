import type { Metadata } from "next";
import { bewerbungsunterlagen as content } from "@/content/bewerbungsunterlagen";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { CheckList } from "@/components/CheckList";
import { CtaButton } from "@/components/CtaButton";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/bewerbungsunterlagen", content[lang].seoTitle, content[lang].description);
}

export default async function BewerbungsunterlagenPage({ params }: Props) {
  const bewerbungsunterlagen = content[await resolveLang(params)];
  return (
    <>
      <Hero {...bewerbungsunterlagen.hero} priority />
      <IconRow heading={bewerbungsunterlagen.iconRow.heading} items={bewerbungsunterlagen.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{bewerbungsunterlagen.intro.title}</h2>
          {bewerbungsunterlagen.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="angebot" surface>
        <h2>{bewerbungsunterlagen.offer.title}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {[bewerbungsunterlagen.lebenslauf, bewerbungsunterlagen.anschreiben].map((block) => (
            <div key={block.id} id={block.id} className="scroll-mt-28">
              <h3>{block.title}</h3>
              <p className="mt-4 text-muted">{block.paragraph}</p>
              <p className="mt-4 text-muted">{block.intro}</p>
              <div className="mt-4"><CheckList items={[...block.items]} /></div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{bewerbungsunterlagen.situations.title}</h2>
          <p className="text-muted">{bewerbungsunterlagen.situations.paragraph}</p>
        </div>
      </Section>

      <Section id={bewerbungsunterlagen.individual.id} surface className="scroll-mt-28">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{bewerbungsunterlagen.individual.title}</h2>
          <p className="text-muted">{bewerbungsunterlagen.individual.paragraph}</p>
          <CtaButton label={bewerbungsunterlagen.individual.buttonLabel} />
        </div>
      </Section>
    </>
  );
}
