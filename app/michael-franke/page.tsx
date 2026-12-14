import type { Metadata } from "next";
import { michaelFranke } from "@/content/michael-franke";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Timeline } from "@/components/Timeline";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: michaelFranke.seoTitle,
  description: michaelFranke.description,
};

const timelineItems = michaelFranke.career.items.map((item) => ({
  id: item.id,
  title: item.title,
  paragraphs: [...(item.paragraphs ?? []), ...(item.afterItems ?? [])],
  items: item.items,
}));

export default function MichaelFrankePage() {
  return (
    <>
      <Hero {...michaelFranke.hero} priority />

      <IconRow heading={michaelFranke.iconRow.heading} items={michaelFranke.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{michaelFranke.intro.title}</h2>
          {michaelFranke.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section id="werdegang" surface>
        <h2>Mein Werdegang</h2>
        <div className="mt-10">
          <Timeline items={timelineItems} />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6">
          <ClaimBox>{michaelFranke.signature.claim}</ClaimBox>
          <p className="whitespace-pre-line font-heading font-semibold text-navy">
            {michaelFranke.signature.lines.join("\n")}
          </p>
        </div>
      </Section>
    </>
  );
}
