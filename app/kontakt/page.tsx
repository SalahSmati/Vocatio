import type { Metadata } from "next";
import { kontakt } from "@/content/kontakt";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { Placeholder } from "@/components/Placeholder";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: kontakt.seoTitle,
  description: kontakt.description,
};

export default function KontaktPage() {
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

      <Section id="kontaktformular" surface>
        <div className="mx-auto max-w-3xl scroll-mt-28">
          <h2>{kontakt.form.title}</h2>
          <div className="mt-8">
            <ContactForm
              submitLabel={kontakt.form.buttonLabel}
              interestOptions={kontakt.form.interestOptions}
              privacyHref={kontakt.form.privacyHref}
            />
          </div>
        </div>
      </Section>

      <Section id="direkt">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="card scroll-mt-28">
            <h2>{kontakt.direct.title}</h2>
            <p className="mt-4 font-heading font-semibold text-navy">
              {kontakt.direct.lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </p>
            <p className="mt-4 text-muted">
              E-Mail: <Placeholder value={kontakt.direct.email.replace("E-Mail: ", "")} />
            </p>
            <p className="mt-2 text-muted">
              Telefon: <Placeholder value={kontakt.direct.phone.replace("Telefon: ", "")} />
            </p>
            <p className="mt-2 text-muted">
              Anschrift: <Placeholder value={kontakt.direct.address.replace("Anschrift: ", "")} />
            </p>
          </div>
          <div className="flex items-center">
            <ClaimBox>{kontakt.direct.claim}</ClaimBox>
          </div>
        </div>
      </Section>
    </>
  );
}
