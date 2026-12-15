import type { Metadata } from "next";
import { datenschutz as content } from "@/content/datenschutz";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { PlaceholderText } from "@/components/PlaceholderText";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/datenschutz", content[lang].seoTitle, content[lang].description);
}

export default async function DatenschutzPage({ params }: Props) {
  const lang = await resolveLang(params);
  const datenschutz = content[lang];
  return (
    <>
      <Hero {...datenschutz.hero} priority />
      <Section id="datenschutzerklaerung" className="scroll-mt-20">
        <article className="mx-auto max-w-[70ch] space-y-10">
          <p className="text-muted">{datenschutz.intro}</p>
          {datenschutz.sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-muted">
                  <PlaceholderText value={paragraph} lang={lang} />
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
                  <PlaceholderText value={line} lang={lang} />
                </p>
              ))}
              {section.placeholder ? (
                <p>
                  <PlaceholderText value={section.placeholder} lang={lang} />
                </p>
              ) : null}
            </section>
          ))}
          {datenschutz.note ? <p className="text-sm text-muted">{datenschutz.note}</p> : null}
        </article>
      </Section>
    </>
  );
}
