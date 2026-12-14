import { Briefcase, Building2, PenLine, UsersRound } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const unternehmen = {
  seoTitle: "Personalgewinnung & Unternehmenskommunikation für Unternehmen | VOCATIO",
  description:
    "Der Erfolg eines Unternehmens hängt wesentlich von seinen Mitarbeitern und seiner Kommunikation ab.",
  hero: {
    title: "Für Unternehmen",
    subline: "Starke Kommunikation. Passende Fachkräfte.",
    intro: "Wir unterstützen Sie bei der Personalgewinnung, Employer Branding und Unternehmenskommunikation.",
    actions: [{ label: "Unsere Leistungen", href: "#leistungen" }],
    imageSrc: "/images/hero-unternehmen.jpg",
    imageAlt: "Zwei Kollegen im Gespräch an einem Büroarbeitsplatz",
  },
  iconRow: {
    heading: "Unsere Leistungen für Unternehmen",
    items: [
      { icon: PenLine, label: "Stellenanzeigen", href: "/stellenanzeigen" },
      { icon: Building2, label: "Employer Branding", href: "/employer-branding" },
      { icon: UsersRound, label: "Personalvermittlung", href: "/personalvermittlung" },
      { icon: Briefcase, label: "Unternehmenskommunikation", href: "/stellenanzeigen" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Starke Kommunikation. Passende Fachkräfte.",
    paragraphs: [
      "Der Erfolg eines Unternehmens hängt wesentlich von seinen Mitarbeitern und seiner Kommunikation ab.",
      "Doch geeignete Fachkräfte zu finden, offene Stellen überzeugend zu präsentieren und die eigene Arbeitgebermarke zu stärken, stellt viele Unternehmen vor Herausforderungen.",
      "VOCATIO unterstützt Sie dabei, Ihre Arbeitgeberkommunikation professionell auszurichten und passende Mitarbeiter zu gewinnen.",
    ],
  },
  services: {
    title: "Unsere Leistungen für Unternehmen",
    items: [
      {
        title: "Stellenanzeigen und Stellenkommunikation",
        text: "Wir erstellen professionelle und zielgruppenorientierte Stellenanzeigen, die Aufgaben, Anforderungen und Arbeitgeber überzeugend darstellen.",
      },
      {
        title: "Employer Branding",
        text: "Wir unterstützen Sie dabei, Ihre Arbeitgeberidentität sprachlich und kommunikativ herauszuarbeiten. So können Sie Ihre Stärken als Arbeitgeber sichtbar machen.",
      },
      {
        title: "Personalvermittlung",
        text: "Wir unterstützen Sie bei der Suche nach geeigneten Fachkräften und bringen Unternehmensanforderungen und Bewerberprofile zusammen.",
      },
      {
        title: "Unternehmenskommunikation",
        text: "Wir erstellen und optimieren Texte für Ihre externe und interne Kommunikation – professionell, verständlich und adressatengerecht.",
      },
    ],
  },
  why: {
    title: "Warum VOCATIO?",
    paragraphs: [
      "Wir betrachten Personalgewinnung nicht isoliert.",
      "Eine gute Stellenanzeige ist mehr als eine Auflistung von Anforderungen. Sie muss die richtige Zielgruppe ansprechen und gleichzeitig ein realistisches Bild des Unternehmens vermitteln.",
      "Eine erfolgreiche Personalvermittlung beginnt nicht erst beim Vorstellungsgespräch. Sie beginnt mit dem Verständnis für die tatsächlichen Anforderungen einer Position.",
      "Durch meine Verbindung aus Wirtschaftswissenschaften, Personalmanagement und Wirtschaftspädagogik bringe ich unterschiedliche Perspektiven in diese Arbeit ein.",
    ],
  },
  goal: {
    title: "Unser Ziel",
    paragraph:
      "Wir möchten Sie dabei unterstützen, Ihre Arbeitgeberkommunikation zu verbessern, geeignete Bewerber anzusprechen und langfristig erfolgreiche Personalentscheidungen zu treffen.",
    claim: "Sie suchen Unterstützung bei der Personalgewinnung oder Unternehmenskommunikation?",
    buttonLabel: "Jetzt unverbindlich Kontakt aufnehmen",
  },
} as const;
