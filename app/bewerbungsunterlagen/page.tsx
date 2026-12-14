import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bewerbungsunterlagen } from "@/content/bewerbungsunterlagen";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { CheckList } from "@/components/CheckList";

export const metadata: Metadata = {
  title: bewerbungsunterlagen.seoTitle,
  description: bewerbungsunterlagen.description,
};

export default function BewerbungsunterlagenPage() {
  return (
    <>
      <Hero {...bewerbungsunterlagen.hero} priority />
      <IconRow heading={bewerbungsunterlagen.iconRow.heading} items={bewerbungsunterlagen.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{bewerbungsunterlagen.intro.title}</h2>
          {bewerbungsunterlagen.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="angebot" surface>
        <h2>{bewerbungsunterlagen.offer.title}</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div id={bewerbungsunterlagen.lebenslauf.id} className="scroll-mt-28">
            <h3>{bewerbungsunterlagen.lebenslauf.title}</h3>
            <p className="mt-4 text-muted">{bewerbungsunterlagen.lebenslauf.paragraph}</p>
            <p className="mt-4 text-muted">{bewerbungsunterlagen.lebenslauf.intro}</p>
            <div className="mt-4"><CheckList items={[...bewerbungsunterlagen.lebenslauf.items]} /></div>
          </div>
          <div id={bewerbungsunterlagen.anschreiben.id} className="scroll-mt-28">
            <h3>{bewerbungsunterlagen.anschreiben.title}</h3>
            <p className="mt-4 text-muted">{bewerbungsunterlagen.anschreiben.paragraph}</p>
            <p className="mt-4 text-muted">{bewerbungsunterlagen.anschreiben.intro}</p>
            <div className="mt-4"><CheckList items={[...bewerbungsunterlagen.anschreiben.items]} /></div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{bewerbungsunterlagen.situations.title}</h2>
          <p className="text-muted">{bewerbungsunterlagen.situations.paragraph}</p>
        </div>
      </Section>

      <Section id={bewerbungsunterlagen.individual.id} surface>
        <div className="mx-auto max-w-3xl space-y-6 scroll-mt-28">
          <h2>{bewerbungsunterlagen.individual.title}</h2>
          <p className="text-muted">{bewerbungsunterlagen.individual.paragraph}</p>
          <Link href="/kontakt" className="btn-primary">
            {bewerbungsunterlagen.individual.buttonLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>
    </>
  );
}
