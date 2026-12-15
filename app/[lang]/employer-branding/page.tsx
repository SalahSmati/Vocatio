import type { Metadata } from "next";
import { employerBranding as content } from "@/content/employer-branding";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { CheckList } from "@/components/CheckList";
import { CtaButton } from "@/components/CtaButton";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/employer-branding", content[lang].seoTitle, content[lang].description);
}

export default async function EmployerBrandingPage({ params }: Props) {
  const employerBranding = content[await resolveLang(params)];
  return (
    <>
      <Hero {...employerBranding.hero} priority />
      <IconRow heading={employerBranding.iconRow.heading} items={employerBranding.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{employerBranding.intro.title}</h2>
          {employerBranding.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section surface>
        <div className="grid gap-8 md:grid-cols-2">
          <h2>{employerBranding.checklist.title}</h2>
          <div>
            <CheckList items={[...employerBranding.checklist.items]} />
            <p className="mt-6 text-muted">{employerBranding.checklist.paragraph}</p>
          </div>
        </div>
      </Section>

      <Section id="unterstuetzung">
        <h2>{employerBranding.support.title}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {employerBranding.support.items.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-28">
              <ServiceCard title={item.title} text={item.text} />
            </div>
          ))}
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{employerBranding.understanding.title}</h2>
          <p className="text-muted">{employerBranding.understanding.paragraph}</p>
          <CtaButton label={employerBranding.understanding.buttonLabel} />
        </div>
      </Section>
    </>
  );
}
