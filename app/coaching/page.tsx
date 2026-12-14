import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { coaching } from "@/content/coaching";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { CheckList } from "@/components/CheckList";

export const metadata: Metadata = {
  title: coaching.seoTitle,
  description: coaching.description,
};

export default function CoachingPage() {
  return (
    <>
      <Hero {...coaching.hero} priority />
      <IconRow heading={coaching.iconRow.heading} items={coaching.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{coaching.intro.title}</h2>
          {coaching.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section surface>
        <div className="grid gap-10 md:grid-cols-2">
          <div id={coaching.bewerbung.id} className="scroll-mt-28">
            <h2>{coaching.bewerbung.title}</h2>
            <p className="mt-4 text-muted">{coaching.bewerbung.intro}</p>
            <div className="mt-4"><CheckList items={[...coaching.bewerbung.items]} /></div>
          </div>
          <div id={coaching.karriere.id} className="scroll-mt-28">
            <h2>{coaching.karriere.title}</h2>
            <p className="mt-4 text-muted">{coaching.karriere.intro}</p>
            <div className="mt-4"><CheckList items={[...coaching.karriere.items]} /></div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{coaching.paedagogik.title}</h2>
          <p className="mt-5 text-muted">{coaching.paedagogik.paragraph}</p>
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{coaching.cooperation.title}</h2>
          <p className="text-muted">{coaching.cooperation.paragraph}</p>
          <Link href="/kontakt" className="btn-primary">
            {coaching.cooperation.buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
