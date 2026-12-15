import type { Metadata } from "next";
import { kontakt as content } from "@/content/kontakt";
import { ui } from "@/content/ui";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { Placeholder } from "@/components/Placeholder";
import { ClaimBox } from "@/components/ClaimBox";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/kontakt", content[lang].seoTitle, content[lang].description);
}

export default async function KontaktPage({ params }: Props) {
  const lang = await resolveLang(params);
  const kontakt = content[lang];
  const placeholderTitle = ui[lang].placeholderTitle;
  const directRows = [
    [kontakt.direct.emailLabel, kontakt.direct.email],
    [kontakt.direct.phoneLabel, kontakt.direct.phone],
    [kontakt.direct.addressLabel, kontakt.direct.address],
  ];

  return (
    <>
      <Hero {...kontakt.hero} priority />
      <IconRow heading={kontakt.iconRow.heading} items={kontakt.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{kontakt.intro.title}</h2>
          {kontakt.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="card">
            <h3>{kontakt.audiences.title}</h3>
            <p className="mt-3 text-muted">{kontakt.audiences.companies}</p>
          </div>
          <div className="card">
            <h3>{kontakt.audiences.privateTitle}</h3>
            <p className="mt-3 text-muted">{kontakt.audiences.private}</p>
          </div>
        </div>
      </Section>

      <Section id="kontaktformular" surface className="scroll-mt-20">
        <div className="mx-auto max-w-3xl">
          <h2>{kontakt.form.title}</h2>
          <div className="mt-8">
            <ContactForm lang={lang} submitLabel={kontakt.form.buttonLabel} />
          </div>
        </div>
      </Section>

      <Section id="direkt" className="scroll-mt-20">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="card">
            <h2>{kontakt.direct.title}</h2>
            <p className="mt-4 font-heading font-semibold text-navy">
              {kontakt.direct.lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </p>
            <div className="mt-4 space-y-2">
              {directRows.map(([label, value]) => (
                <p key={label} className="text-muted">
                  {label}: <Placeholder value={value} title={placeholderTitle} />
                </p>
              ))}
            </div>
          </div>
          <div className="flex items-center">
            <ClaimBox>{kontakt.direct.claim}</ClaimBox>
          </div>
        </div>
      </Section>
    </>
  );
}
