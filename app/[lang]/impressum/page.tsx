import type { Metadata } from "next";
import { impressum as content, type ImpressumSection } from "@/content/impressum";
import { PlaceholderText } from "@/components/PlaceholderText";
import { pageMetadata, resolveLang, type Locale } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/impressum", content[lang].seoTitle, content[lang].description);
}

function Column({ sections, lang }: { sections: readonly ImpressumSection[]; lang: Locale }) {
  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <section key={section.title} className="space-y-2">
          <h2 className="text-xl">{section.title}</h2>
          {section.lines.map((line, index) => (
            <p key={`${section.title}-${index}`} className={line ? "text-ink/85" : "h-2"}>
              {line ? <PlaceholderText value={line} lang={lang} /> : " "}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
}

/** Mockup tile 14: no hero image, title + subtitle, two information columns. */
export default async function ImpressumPage({ params }: Props) {
  const lang = await resolveLang(params);
  const impressum = content[lang];
  return (
    <div className="container-page section">
      <article className="mx-auto max-w-5xl">
        <h1>{impressum.title}</h1>
        <p className="mt-2 font-heading text-xl font-bold text-navy sm:text-2xl">{impressum.subtitle}</p>
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <Column sections={impressum.left} lang={lang} />
          <Column sections={impressum.right} lang={lang} />
        </div>
        {impressum.note ? <p className="mt-12 text-sm text-muted">{impressum.note}</p> : null}
      </article>
    </div>
  );
}
