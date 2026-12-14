import type { Metadata } from "next";
import { ablauf } from "@/content/ablauf";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { CheckList } from "@/components/CheckList";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: ablauf.seoTitle,
  description: ablauf.description,
};

export default function AblaufPage() {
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
        <div className="grid gap-12">
          <div id={ablauf.tracks.unternehmen.id} className="scroll-mt-28">
            <h2>{ablauf.tracks.unternehmen.title}</h2>
            <div className="mt-8">
              <Steps steps={ablauf.tracks.unternehmen.steps} />
            </div>
          </div>
          <div id={ablauf.tracks.privatpersonen.id} className="scroll-mt-28">
            <h2>{ablauf.tracks.privatpersonen.title}</h2>
            <div className="mt-8">
              <Steps steps={ablauf.tracks.privatpersonen.steps} />
            </div>
          </div>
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
