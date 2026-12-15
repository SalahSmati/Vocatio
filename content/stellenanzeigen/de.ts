import { Building2, FileText, PenLine, UsersRound } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const de = {
  seoTitle: "Professionelle Stellenanzeigen und Unternehmenstexte | VOCATIO",
  description:
    "Professionelle Kommunikation beginnt mit Verständnis. Eine Stellenanzeige entscheidet häufig darüber, ob sich geeignete Kandidaten angesprochen fühlen oder weiterklicken.",
  hero: {
    title: "Stellenanzeigen und Unternehmenskommunikation",
    subline: "Die richtigen Worte für die richtigen Menschen.",
    intro: "Wir erstellen professionelle Stellenanzeigen und Unternehmenstexte – zielgruppenorientiert, überzeugend und authentisch.",
    actions: [{ label: "Mehr erfahren", href: "#leistungen" }],
    imageSrc: "/images/hero-stellenanzeigen.jpg",
    imageAlt: "Laptop mit der Aufschrift JOB auf einem Schreibtisch mit Pflanze",
  },
  iconRow: {
    heading: "Unsere Leistungen im Überblick",
    items: [
      { icon: FileText, label: "Stellenanzeigen", href: "#erstellung" },
      { icon: Building2, label: "Employer Branding", href: "/employer-branding" },
      { icon: UsersRound, label: "Personalvermittlung", href: "/personalvermittlung" },
      { icon: PenLine, label: "Textoptimierung", href: "#optimierung" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Die richtigen Worte für die richtigen Menschen.",
    paragraphs: [
      "Professionelle Kommunikation beginnt mit Verständnis. Eine Stellenanzeige entscheidet häufig darüber, ob sich geeignete Kandidaten angesprochen fühlen oder weiterklicken.",
      "Wir unterstützen Sie dabei, Ihre offenen Positionen verständlich, professionell und zielgruppenorientiert zu präsentieren.",
    ],
  },
  servicesTitle: "Unsere Leistungen",
  creation: {
    id: "erstellung",
    title: "Erstellung von Stellenanzeigen",
    items: [
      "Formulierung aussagekräftiger Stellenbeschreibungen",
      "Verständliche Darstellung von Aufgaben und Verantwortlichkeiten",
      "Präzise Formulierung fachlicher und persönlicher Anforderungen",
      "Zielgruppenorientierte Ansprache potenzieller Bewerber",
      "Professionelle und ansprechende Textgestaltung",
    ],
  },
  optimization: {
    id: "optimierung",
    title: "Optimierung bestehender Stellenanzeigen",
    paragraph:
      "Ihre Stellenanzeigen sind bereits vorhanden, erreichen aber nicht die gewünschten Bewerber? Wir überprüfen Aufbau, Verständlichkeit, Sprache und Zielgruppenansprache und erarbeiten Verbesserungsvorschläge.",
  },
  communications: {
    title: "Unternehmenskommunikation",
    intro: "Darüber hinaus unterstützen wir Sie bei:",
    items: [
      "Unternehmensbeschreibungen",
      "Firmen- und Leistungsprofilen",
      "Geschäftlichen Anschreiben",
      "Informations- und Kommunikationstexten",
      "Texten für Ihre Internetpräsenz",
    ],
  },
  employerBranding: {
    title: "Employer Branding – als Arbeitgeber überzeugen",
    paragraphs: [
      "Warum sollten sich qualifizierte Menschen gerade für Ihr Unternehmen entscheiden? Gemeinsam arbeiten wir Ihre Arbeitgeberstärken heraus und bringen diese sprachlich auf den Punkt.",
      "Dabei geht es nicht um austauschbare Werbeversprechen, sondern um eine glaubwürdige Darstellung Ihrer Unternehmenskultur, Werte und beruflichen Möglichkeiten.",
    ],
    claim: "Gute Kommunikation schafft Aufmerksamkeit. Glaubwürdige Kommunikation schafft Vertrauen.",
    buttonLabel: "Stellenanzeige oder Textprojekt anfragen",
  },
};
