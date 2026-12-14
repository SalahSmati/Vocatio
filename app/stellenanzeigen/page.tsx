import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stellenanzeigen } from "@/content/stellenanzeigen";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { CheckList } from "@/components/CheckList";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: stellenanzeigen.seoTitle,
  description: stellenanzeigen.description,
};

export default function StellenanzeigenPage() {
  return (
    <>
      <Hero {...stellenanzeigen.hero} priority />
      <IconRow heading={stellenanzeigen.iconRow.heading} items={stellenanzeigen.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{stellenanzeigen.intro.title}</h2>
          {stellenanzeigen.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="leistungen" surface>
        <h2>Unsere Leistungen</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2">
          <div id={stellenanzeigen.creation.id} className="scroll-mt-28">
            <h3>{stellenanzeigen.creation.title}</h3>
            <div className="mt-4"><CheckList items={[...stellenanzeigen.creation.items]} /></div>
          </div>
          <div id={stellenanzeigen.optimization.id} className="scroll-mt-28">
            <h3>{stellenanzeigen.optimization.title}</h3>
            <p className="mt-4 text-muted">{stellenanzeigen.optimization.paragraph}</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2>{stellenanzeigen.communications.title}</h2>
            <p className="mt-4 text-muted">{stellenanzeigen.communications.intro}</p>
          </div>
          <CheckList items={[...stellenanzeigen.communications.items]} />
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{stellenanzeigen.employerBranding.title}</h2>
          {stellenanzeigen.employerBranding.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-muted">{paragraph}</p>
          ))}
          <ClaimBox>{stellenanzeigen.employerBranding.claim}</ClaimBox>
          <Link href="/kontakt" className="btn-primary">
            {stellenanzeigen.employerBranding.buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
