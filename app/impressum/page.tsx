import type { Metadata } from "next";
import { impressum } from "@/content/impressum";
import { placeholders } from "@/content/site";
import { PlaceholderText } from "@/components/PlaceholderText";

export const metadata: Metadata = {
  title: impressum.seoTitle,
  description: impressum.description,
};

const allPlaceholders = Object.values(placeholders);

export default function ImpressumPage() {
  return (
    <div className="container-page section">
      <article className="mx-auto max-w-[70ch] space-y-10">
        <h1>Impressum</h1>
        {impressum.sections.map((section) => (
          <section key={section.title} className="space-y-3">
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.lines?.map((line, index) => (
              <p key={`${section.title}-${index}`} className={line ? "" : "h-2"}>
                {line ? <PlaceholderText value={line} placeholders={allPlaceholders} /> : "\u00A0"}
              </p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
