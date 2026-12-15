import type { Metadata } from "next";
import { faq as content } from "@/content/faq";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Accordion } from "@/components/Accordion";
import { ClaimBox } from "@/components/ClaimBox";
import { CtaButton } from "@/components/CtaButton";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/faq", content[lang].seoTitle, content[lang].description);
}

const groupIds = ["fragen-unternehmen", "fragen-privatpersonen"];

export default async function FaqPage({ params }: Props) {
  const faq = content[await resolveLang(params)];
  return (
    <>
      <Hero {...faq.hero} priority />
      <IconRow heading={faq.iconRow.heading} items={faq.iconRow.items} />

      <Section id="faqs">
        <div className="mx-auto max-w-3xl">
          <h2>{faq.intro.title}</h2>
          <div className="mt-10 space-y-12">
            {faq.groups.map((group, index) => (
              <div key={group.title} id={groupIds[index]} className="scroll-mt-28">
                <Accordion groups={[group]} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <ClaimBox>{faq.cta.claim}</ClaimBox>
          <CtaButton label={faq.cta.buttonLabel} />
        </div>
      </Section>
    </>
  );
}
