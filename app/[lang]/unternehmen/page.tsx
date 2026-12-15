import type { Metadata } from "next";
import { unternehmen as content } from "@/content/unternehmen";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ClaimBox } from "@/components/ClaimBox";
import { CtaButton } from "@/components/CtaButton";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/unternehmen", content[lang].seoTitle, content[lang].description);
}

export default async function UnternehmenPage({ params }: Props) {
  const unternehmen = content[await resolveLang(params)];
  return (
    <>
      <Hero {...unternehmen.hero} priority />

      <IconRow heading={unternehmen.iconRow.heading} items={unternehmen.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{unternehmen.intro.title}</h2>
          {unternehmen.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section id="leistungen" surface>
        <h2>{unternehmen.services.title}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {unternehmen.services.items.map((item) => (
            <ServiceCard key={item.title} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      <Section>
        <h2>{unternehmen.why.title}</h2>
        <div className="mt-6 max-w-3xl space-y-5">
          {unternehmen.why.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{unternehmen.goal.title}</h2>
          <p className="text-muted">{unternehmen.goal.paragraph}</p>
          <ClaimBox>{unternehmen.goal.claim}</ClaimBox>
          <CtaButton label={unternehmen.goal.buttonLabel} />
        </div>
      </Section>
    </>
  );
}
