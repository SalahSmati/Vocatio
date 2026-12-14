import { Briefcase, UserRound, Workflow } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const home = {
  seoTitle:
    "VOCATIO | Personalvermittlung, Unternehmenskommunikation & Bewerbungscoaching",
  hero: {
    title: "VOCATIO",
    subline: "Kommunikation. Karriere. Verbindung.",
    intro: "Wir verbinden Menschen, Unternehmen und Perspektiven.",
    actions: [
      { label: "Für Unternehmen", href: "/unternehmen" },
      { label: "Für Privatpersonen", href: "/privatpersonen" },
    ],
    imageSrc: "/images/hero-home.jpg",
    imageAlt: "Porträt von Michael Franke vor einer Pflanze – Platzhalterbild",
  },
  iconRow: {
    heading: "Für Unternehmen, Für Privatpersonen, Personalvermittlung",
    items: [
      {
        icon: Briefcase,
        label: "Für Unternehmen",
        description: "Starke Kommunikation. Passende Fachkräfte.",
        href: "#fuer-unternehmen",
      },
      {
        icon: UserRound,
        label: "Für Privatpersonen",
        description: "Professionelle Bewerbung. Neue Perspektiven.",
        href: "#fuer-privatpersonen",
      },
      {
        icon: Workflow,
        label: "Personalvermittlung",
        description: "Die richtigen Menschen für die richtigen Aufgaben.",
        href: "#personalvermittlung",
      },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "VOCATIO – Kommunikation. Karriere. Verbindung.",
    paragraphs: [
      "Wir verbinden Menschen, Unternehmen und Perspektiven.",
      "VOCATIO unterstützt Unternehmen bei der professionellen Personalgewinnung und Unternehmenskommunikation. Gleichzeitig begleiten wir Privatpersonen bei ihrer beruflichen Entwicklung, mit überzeugenden Bewerbungsunterlagen und individuellem Karrierecoaching.",
      "Wir verbinden wirtschaftliches Verständnis, pädagogische Kompetenz und sprachliche Präzision – für nachhaltige berufliche Verbindungen.",
    ],
  },
  services: {
    title: "Drei Kompetenzbereiche. Ein gemeinsames Ziel.",
    items: [
      {
        id: "fuer-unternehmen",
        title: "1. Für Unternehmen",
        text: "Starke Kommunikation. Passende Fachkräfte. Wir unterstützen Unternehmen bei der Erstellung wirkungsvoller Stellenanzeigen, professioneller Unternehmenskommunikation und Employer-Branding-Inhalten. Darüber hinaus vermitteln wir geeignete Fachkräfte und unterstützen bei der Besetzung offener Positionen.",
        buttonLabel: "Unsere Unternehmensleistungen",
        href: "/unternehmen",
      },
      {
        id: "fuer-privatpersonen",
        title: "2. Für Privatpersonen",
        text: "Professionelle Bewerbung. Neue Perspektiven. Wir entwickeln individuelle Bewerbungsunterlagen, optimieren Lebensläufe und Anschreiben und begleiten Menschen bei beruflichen Veränderungen. Mit unserem Bewerbungscoaching bringen wir persönliche Stärken überzeugend zur Geltung.",
        buttonLabel: "Unsere Angebote für Bewerber",
        href: "/privatpersonen",
      },
      {
        id: "personalvermittlung",
        title: "3. Personalvermittlung",
        text: "Die richtigen Menschen für die richtigen Aufgaben. Eine erfolgreiche Personalentscheidung beginnt mit dem Verständnis für Menschen und Unternehmen. Wir bringen Anforderungen, Qualifikationen und persönliche Perspektiven zusammen.",
        buttonLabel: "Mehr über Personalvermittlung",
        href: "/personalvermittlung",
      },
    ],
  },
  special: {
    title: "Was VOCATIO besonders macht",
    items: [
      ["Wirtschaftliches Verständnis", "Wir verstehen betriebliche Anforderungen und wirtschaftliche Zusammenhänge."],
      ["Pädagogische Kompetenz", "Wir wissen, wie Menschen lernen, sich entwickeln und ihre Fähigkeiten entfalten."],
      ["Sprachliche Präzision", "Wir formulieren verständlich, überzeugend und zielgruppenorientiert."],
    ],
  },
  promise: {
    title: "Unser Anspruch",
    claims: [
      "Drei Kompetenzen. Ein Ziel. Menschen und Unternehmen erfolgreich verbinden.",
      "VOCATIO – Die richtigen Menschen. Für Ihren Erfolg.",
    ],
    paragraph:
      "Wir glauben, dass beruflicher Erfolg dort entsteht, wo fachliche Anforderungen, persönliche Stärken und gegenseitige Erwartungen zusammenpassen.",
  },
} as const;
