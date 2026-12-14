import type { Metadata } from "next";
import { home } from "@/content/home";
import { Hero } from "@/components/Hero";
import { IconRow } from "@/components/IconRow";
import { Section } from "@/components/Section";
import { ServiceCard } from "@/components/ServiceCard";
import { ClaimBox } from "@/components/ClaimBox";

export const metadata: Metadata = {
  title: home.seoTitle,
  description: home.hero.intro,
};

export default function HomePage() {
  return (
    <>
      <Hero
        title={home.hero.title}
        subline={home.hero.subline}
        intro={home.hero.intro}
        actions={home.hero.actions}
        imageSrc={home.hero.imageSrc}
        imageAlt={home.hero.imageAlt}
        priority
      />

      <IconRow heading="VOCATIO – Für wen wir da sind" items={home.iconRow.items} />

      <Section>
        <div className="mx-auto max-w-3xl">
          <h2>{home.intro.title}</h2>
          {home.intro.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section surface>
        <h2 className="text-center">{home.services.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {home.services.items.map((item) => (
            <div key={item.id} id={item.id} className="scroll-mt-28">
              <ServiceCard title={item.title} text={item.text} href={item.href} buttonLabel={item.buttonLabel} />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <h2>{home.special.title}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {home.special.items.map(([heading, text]) => (
            <div key={heading} className="card">
              <h3>{heading}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section surface>
        <div className="mx-auto max-w-3xl space-y-6">
          <h2>{home.promise.title}</h2>
          <ClaimBox>{home.promise.claims[0]}</ClaimBox>
          <p className="text-muted">{home.promise.paragraph}</p>
          <ClaimBox>{home.promise.claims[1]}</ClaimBox>
        </div>
      </Section>
    </>
  );
}
