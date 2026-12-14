import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faq } from "@/content/faq";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Accordion } from "@/components/Accordion";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: faq.seoTitle,
  description: faq.description,
};

export default function FaqPage() {
  return (
    <>
      <Hero {...faq.hero} priority />
      <IconRow heading={faq.iconRow.heading} items={faq.iconRow.items} />

      <Section id="faqs">
        <div className="mx-auto max-w-3xl">
          <h2>{faq.intro.title}</h2>
          <div className="mt-10 space-y-12">
            {faq.groups.map((group, index) => (
              <div key={group.title} id={index === 0 ? "fragen-unternehmen" : "fragen-privatpersonen"} className="scroll-mt-28">
                <Accordion groups={[group]} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <ClaimBox>{faq.cta.claim}</ClaimBox>
          <Link href="/kontakt" className="btn-primary">
            {faq.cta.buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
