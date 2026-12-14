import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { employerBranding } from "@/content/employer-branding";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { CheckList } from "@/components/CheckList";

export const metadata: Metadata = {
  title: employerBranding.seoTitle,
  description: employerBranding.description,
};

export default function EmployerBrandingPage() {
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
          <Link href="/kontakt" className="btn-primary">
            {employerBranding.understanding.buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
