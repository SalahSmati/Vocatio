import type { Metadata } from "next";
import { personalvermittlung as content } from "@/content/personalvermittlung";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { ClaimBox } from "@/components/ClaimBox";
import { CtaButton } from "@/components/CtaButton";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/personalvermittlung", content[lang].seoTitle, content[lang].description);
}

export default async function PersonalvermittlungPage({ params }: Props) {
  const personalvermittlung = content[await resolveLang(params)];
  const steps = personalvermittlung.process.steps.map((step, index) => ({
    id: `schritt-${index + 1}`,
    title: step.title,
    description: step.text,
  }));

  return (
    <>
      <Hero {...personalvermittlung.hero} priority />
      <IconRow heading={personalvermittlung.iconRow.heading} items={personalvermittlung.iconRow.items} numbered />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{personalvermittlung.intro.title}</h2>
          {personalvermittlung.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="prozess" surface>
        <h2>{personalvermittlung.process.title}</h2>
        <div className="mt-10">
          <Steps steps={steps} orientation="horizontal" />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{personalvermittlung.distinction.title}</h2>
          {personalvermittlung.distinction.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{personalvermittlung.companies.title}</h2>
          <p className="text-muted">{personalvermittlung.companies.paragraph}</p>
          <ClaimBox>{personalvermittlung.companies.claim}</ClaimBox>
          <CtaButton label={personalvermittlung.companies.buttonLabel} />
        </div>
      </Section>
    </>
  );
}
