import { BookOpen, GraduationCap, PenLine } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
  seoTitle: "Über VOCATIO – Kompetenz, Erfahrung und Persönlichkeit",
  description:
    "VOCATIO verbindet drei Bereiche, die im beruflichen Alltag eng miteinander zusammenhängen: Wirtschaft, Personal und Kommunikation.",
  hero: {
    title: "Über VOCATIO",
    subline: "Kompetenz. Erfahrung. Leidenschaft.",
    intro: "VOCATIO verbindet Wirtschaft, Personal und Kommunikation.",
    actions: [{ label: "Mehr über uns", href: "#kompetenzen" }],
    imageSrc: "/images/hero-ueber-uns.jpg",
    imageAlt: "Stapel Bücher zu Leadership, Talentstrategie und Executive Search mit einer Pflanze",
  },
  iconRow: {
    heading: "Unsere drei Kompetenzbereiche",
    items: [
      { icon: BookOpen, label: "Wirtschaftliches Verständnis", href: "#wirtschaft" },
      { icon: GraduationCap, label: "Pädagogische Kompetenz", href: "#paedagogik" },
      { icon: PenLine, label: "Sprachliche Präzision", href: "#sprache" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Kompetenz. Erfahrung. Leidenschaft.",
    paragraphs: [
      "VOCATIO verbindet drei Bereiche, die im beruflichen Alltag eng miteinander zusammenhängen: Wirtschaft, Personal und Kommunikation.",
      "Unsere Überzeugung ist, dass erfolgreiche berufliche Verbindungen entstehen, wenn Menschen und Unternehmen wirklich zueinander passen.",
    ],
  },
  competencies: {
    title: "Unsere drei Kompetenzbereiche",
    items: [
      { id: "wirtschaft", title: "Wirtschaftliches Verständnis", text: "Unternehmen müssen wirtschaftlich handeln, ihre Ziele erreichen und geeignete Mitarbeiter finden. Wir berücksichtigen betriebliche Anforderungen und wirtschaftliche Zusammenhänge." },
      { id: "paedagogik", title: "Pädagogische Kompetenz", text: "Berufliche Entwicklung bedeutet Lernen, Veränderung und Weiterentwicklung. Wir legen Wert auf eine verständliche, individuelle und zielorientierte Begleitung." },
      { id: "sprache", title: "Sprachliche Präzision", text: "Ob Stellenanzeige, Bewerbungsanschreiben oder Unternehmensprofil: Sprache vermittelt Informationen, schafft Orientierung und beeinflusst den ersten Eindruck." },
    ],
  },
  philosophy: {
    title: "Unsere Philosophie",
    paragraphs: [
      "Wir glauben an eine professionelle Zusammenarbeit auf Augenhöhe. Unternehmen benötigen Menschen, die zu ihren Anforderungen passen. Bewerber benötigen Unterstützung, um ihre Fähigkeiten überzeugend darzustellen.",
      "VOCATIO möchte beide Seiten zusammenbringen.",
    ],
    claim: "Vertrauen. Dialog. Erfolg.",
  },
};

const en: typeof de = {
  seoTitle: "About VOCATIO – Competence, Experience and Personality",
  description:
    "VOCATIO combines three areas that are closely interlinked in everyday working life: business, people and communication.",
  hero: {
    title: "About VOCATIO",
    subline: "Competence. Experience. Passion.",
    intro: "VOCATIO combines business, people and communication.",
    actions: [{ label: "More about us", href: "#kompetenzen" }],
    imageSrc: "/images/hero-ueber-uns.jpg",
    imageAlt: "Stack of books on leadership, talent strategy and executive search with a plant",
  },
  iconRow: {
    heading: "Our three areas of expertise",
    items: [
      { icon: BookOpen, label: "Economic understanding", href: "#wirtschaft" },
      { icon: GraduationCap, label: "Educational expertise", href: "#paedagogik" },
      { icon: PenLine, label: "Linguistic precision", href: "#sprache" },
    ],
  },
  intro: {
    title: "Competence. Experience. Passion.",
    paragraphs: [
      "VOCATIO combines three areas that are closely interlinked in everyday working life: business, people and communication.",
      "We are convinced that successful professional connections arise when people and companies truly fit together.",
    ],
  },
  competencies: {
    title: "Our three areas of expertise",
    items: [
      { id: "wirtschaft", title: "Economic understanding", text: "Companies have to act economically, achieve their goals and find suitable employees. We take operational requirements and economic interrelationships into account." },
      { id: "paedagogik", title: "Educational expertise", text: "Professional development means learning, change and further development. We place value on clear, individual and goal-oriented support." },
      { id: "sprache", title: "Linguistic precision", text: "Whether job advertisement, cover letter or company profile: language conveys information, provides orientation and shapes the first impression." },
    ],
  },
  philosophy: {
    title: "Our philosophy",
    paragraphs: [
      "We believe in professional cooperation on an equal footing. Companies need people who match their requirements. Applicants need support to present their abilities convincingly.",
      "VOCATIO wants to bring both sides together.",
    ],
    claim: "Trust. Dialogue. Success.",
  },
};

export const ueberUns: Record<Locale, typeof de> = { de, en };
