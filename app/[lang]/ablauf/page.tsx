import type { Metadata } from "next";
import { ablauf as content } from "@/content/ablauf";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { CheckList } from "@/components/CheckList";
import { ClaimBox } from "@/components/ClaimBox";
import { pageMetadata, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await resolveLang(params);
  return pageMetadata(lang, "/ablauf", content[lang].seoTitle, content[lang].description);
}

export default async function AblaufPage({ params }: Props) {
  const ablauf = content[await resolveLang(params)];
  return (
    <>
      <Hero {...ablauf.hero} priority />
      <IconRow heading={ablauf.iconRow.heading} items={ablauf.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{ablauf.intro.title}</h2>
          {ablauf.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section id="ablauf" surface>
        <div className="grid gap-12 lg:grid-cols-2">
          {[ablauf.tracks.unternehmen, ablauf.tracks.privatpersonen].map((track) => (
            <div key={track.id} id={track.id} className="scroll-mt-28">
              <h2>{track.title}</h2>
              <div className="mt-8">
                <Steps steps={track.steps.map((step) => ({ title: step.title, description: step.text }))} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <h2>{ablauf.principles.title}</h2>
          <CheckList items={[...ablauf.principles.items]} />
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl">
          <ClaimBox>{ablauf.principles.claim}</ClaimBox>
        </div>
      </Section>
    </>
  );
}
