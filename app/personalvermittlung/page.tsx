import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { personalvermittlung } from "@/content/personalvermittlung";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: personalvermittlung.seoTitle,
  description: personalvermittlung.description,
};

const steps = personalvermittlung.process.steps.map((step, index) => ({
  id: `schritt-${index + 1}`,
  title: step.title,
  description: step.text,
}));

export default function PersonalvermittlungPage() {
  return (
    <>
      <Hero {...personalvermittlung.hero} priority />
      <IconRow heading={personalvermittlung.iconRow.heading} items={personalvermittlung.iconRow.items} />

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
        <div className="mt-10 grid gap-8 md:hidden">
          <div className="space-y-8">
            {steps.map((step) => (
              <div key={step.id} id={step.id} className="scroll-mt-28">
                <h3>{step.title}</h3>
                <p className="mt-2 text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 hidden md:block">
          <Steps steps={steps.map(({ title, description }) => ({ title, description }))} orientation="horizontal" />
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
          <Link href="/kontakt" className="btn-primary">
            {personalvermittlung.companies.buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
