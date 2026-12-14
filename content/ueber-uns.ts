import { BookOpen, GraduationCap, PenLine } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const ueberUns = {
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
      {
        id: "wirtschaft",
        title: "Wirtschaftliches Verständnis",
        text: "Unternehmen müssen wirtschaftlich handeln, ihre Ziele erreichen und geeignete Mitarbeiter finden. Wir berücksichtigen betriebliche Anforderungen und wirtschaftliche Zusammenhänge.",
      },
      {
        id: "paedagogik",
        title: "Pädagogische Kompetenz",
        text: "Berufliche Entwicklung bedeutet Lernen, Veränderung und Weiterentwicklung. Wir legen Wert auf eine verständliche, individuelle und zielorientierte Begleitung.",
      },
      {
        id: "sprache",
        title: "Sprachliche Präzision",
        text: "Ob Stellenanzeige, Bewerbungsanschreiben oder Unternehmensprofil: Sprache vermittelt Informationen, schafft Orientierung und beeinflusst den ersten Eindruck.",
      },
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
} as const;
