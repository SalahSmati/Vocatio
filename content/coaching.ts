import { Compass, MessageCircle, Target } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const coaching = {
  seoTitle: "Individuelles Bewerbungscoaching und Karrierecoaching | VOCATIO",
  description:
    "Nicht immer ist klar, welcher berufliche Weg der richtige ist. Manchmal fehlt die passende Bewerbungsstrategie.",
  hero: {
    title: "Bewerbungs- und Karrierecoaching",
    subline: "Klarheit gewinnen. Chancen nutzen.",
    intro: "Wir begleiten Sie bei Ihrer beruflichen Entwicklung – individuell und persönlich.",
    actions: [{ label: "Jetzt Coaching anfragen", href: "#bewerbungscoaching" }],
    imageSrc: "/images/hero-coaching.jpg",
    imageAlt: "Figuren, die Stufen aus Holzklötzen erklimmen",
  },
  iconRow: {
    heading: "Unsere Schwerpunkte",
    items: [
      { icon: Target, label: "Bewerbungsstrategie", href: "#bewerbungscoaching" },
      { icon: MessageCircle, label: "Vorstellungsgespräch", href: "#bewerbungscoaching" },
      { icon: Compass, label: "Karriereplanung", href: "#karrierecoaching" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Klarheit gewinnen. Potenziale erkennen. Chancen nutzen.",
    paragraphs: [
      "Nicht immer ist klar, welcher berufliche Weg der richtige ist. Manchmal fehlt die passende Bewerbungsstrategie. Manchmal bestehen Unsicherheiten bei der eigenen beruflichen Ausrichtung oder beim Auftreten im Bewerbungsprozess.",
      "VOCATIO bietet Ihnen eine individuelle Begleitung.",
    ],
  },
  bewerbung: {
    id: "bewerbungscoaching",
    title: "Bewerbungscoaching",
    intro: "Wir beschäftigen uns gemeinsam mit:",
    items: [
      "Ihrer persönlichen Bewerbungsstrategie",
      "Der Auswahl geeigneter Stellenangebote",
      "Der Darstellung Ihrer beruflichen Kompetenzen",
      "Der Vorbereitung auf Vorstellungsgespräche",
      "Typischen Fragen im Bewerbungsprozess",
      "Ihrem professionellen Auftreten",
    ],
  },
  karriere: {
    id: "karrierecoaching",
    title: "Karrierecoaching",
    intro: "Sie möchten sich beruflich neu orientieren? Gemeinsam betrachten wir:",
    items: [
      "Ihre bisherigen beruflichen Erfahrungen",
      "Ihre Interessen und Fähigkeiten",
      "Ihre persönlichen Vorstellungen",
      "Mögliche berufliche Entwicklungswege",
      "Ihre nächsten konkreten Schritte",
    ],
  },
  paedagogik: {
    title: "Pädagogische Kompetenz als Grundlage",
    paragraph:
      "Durch mein Studium der Wirtschaftspädagogik und meine praktische Unterrichtserfahrung bringe ich ein besonderes Verständnis für Lern- und Entwicklungsprozesse mit. Mein Anspruch ist es, Inhalte verständlich zu vermitteln, individuelle Voraussetzungen zu berücksichtigen und Menschen bei ihrer Weiterentwicklung zu begleiten.",
  },
  cooperation: {
    title: "Unsere Zusammenarbeit",
    paragraph:
      "Im Mittelpunkt stehen Sie und Ihre berufliche Situation. Wir entwickeln keine pauschalen Lösungen, sondern orientieren uns an Ihren persönlichen Zielen.",
    buttonLabel: "Coachinggespräch anfragen",
  },
} as const;
