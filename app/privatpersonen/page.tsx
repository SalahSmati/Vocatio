import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { privatpersonen } from "@/content/privatpersonen";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { CheckList } from "@/components/CheckList";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: privatpersonen.seoTitle,
  description: privatpersonen.description,
};

export default function PrivatpersonenPage() {
  return (
    <>
      <Hero {...privatpersonen.hero} priority />

      <IconRow heading={privatpersonen.iconRow.heading} items={privatpersonen.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{privatpersonen.intro.title}</h2>
          {privatpersonen.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section id="angebote" surface>
        <h2>{privatpersonen.services.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {privatpersonen.services.items.map((item) => (
            <ServiceCard key={item.title} title={item.title} text={item.text} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <h2>{privatpersonen.target.title}</h2>
          <CheckList items={[...privatpersonen.target.items]} />
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{privatpersonen.philosophy.title}</h2>
          <p className="text-muted">{privatpersonen.philosophy.paragraph}</p>
          <ClaimBox>{privatpersonen.philosophy.claim}</ClaimBox>
          <Link href="/kontakt" className="btn-primary">
            {privatpersonen.philosophy.buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
