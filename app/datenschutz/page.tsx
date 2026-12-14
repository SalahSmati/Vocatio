import type { Metadata } from "next";
import { datenschutz } from "@/content/datenschutz";
import { placeholders } from "@/content/site";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { PlaceholderText } from "@/components/PlaceholderText";

export const metadata: Metadata = {
  title: datenschutz.seoTitle,
  description: datenschutz.description,
};

const allPlaceholders = Object.values(placeholders);

export default function DatenschutzPage() {
  return (
    <>
      <Hero {...datenschutz.hero} priority />
      <Section id="datenschutzerklaerung">
        <article className="mx-auto max-w-[70ch] space-y-10 scroll-mt-28">
          <p className="text-muted">{datenschutz.intro}</p>
          {datenschutz.sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  <PlaceholderText value={paragraph} placeholders={allPlaceholders} />
                </p>
              ))}
              {section.items ? (
                <ul className="list-disc space-y-1 pl-5 text-muted">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.afterParagraphs?.map((paragraph) => (
                <p key={paragraph} className="text-muted">{paragraph}</p>
              ))}
              {section.lines?.map((line, index) => (
                <p key={`${section.title}-${index}`} className="text-muted">
                  <PlaceholderText value={line} placeholders={allPlaceholders} />
                </p>
              ))}
              {section.placeholder ? (
                <p>
                  <PlaceholderText value={section.placeholder} placeholders={allPlaceholders} />
                </p>
              ) : null}
            </section>
          ))}
        </article>
      </Section>
    </>
  );
}
