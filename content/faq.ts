import { Building2, CircleHelp, UserRound, UsersRound } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const faq = {
  seoTitle: "Häufige Fragen zu Personalvermittlung und Bewerbungscoaching | VOCATIO",
  description: "Hier finden Sie Antworten auf die wichtigsten Fragen zu unseren Leistungen.",
  hero: {
    title: "Häufige Fragen",
    subline: "Ihre Fragen – unsere Antworten.",
    intro: "Hier finden Sie Antworten auf die wichtigsten Fragen zu unseren Leistungen.",
    actions: [{ label: "Zu den FAQs", href: "#faqs" }],
    imageSrc: "/images/hero-faq.jpg",
    imageAlt: "Holzklötze mit Fragezeichen",
  },
  iconRow: {
    heading: "Themenbereiche",
    items: [
      { icon: Building2, label: "Unternehmen", href: "#fragen-unternehmen" },
      { icon: UserRound, label: "Bewerber", href: "#fragen-privatpersonen" },
      { icon: UsersRound, label: "Personalvermittlung", href: "#fragen-unternehmen" },
      { icon: CircleHelp, label: "Allgemein", href: "#fragen-privatpersonen" },
    ] satisfies IconRowItem[],
  },
  intro: { title: "Was möchten Sie über VOCATIO wissen?" },
  groups: [
    {
      title: "Fragen von Unternehmen",
      items: [
        {
          question: "Welche Unternehmen können die Leistungen von VOCATIO nutzen?",
          answer:
            "VOCATIO richtet sich an Unternehmen unterschiedlicher Branchen und Größen, die Unterstützung bei Personalgewinnung, Stellenkommunikation oder Employer Branding suchen.",
        },
        {
          question: "Unterstützt VOCATIO auch bei einzelnen Stellenanzeigen?",
          answer:
            "Ja. Sie können auch einzelne Stellenanzeigen erstellen oder bestehende Texte professionell überarbeiten lassen.",
        },
        {
          question: "Was umfasst die Personalvermittlung?",
          answer:
            "Wir unterstützen bei der Definition des Personalbedarfs, der Suche nach geeigneten Kandidaten und der Zusammenführung von Unternehmen und Bewerbern.",
        },
        {
          question: "Wie läuft eine Zusammenarbeit ab?",
          answer:
            "Im ersten Gespräch klären wir Ihren Bedarf. Anschließend stimmen wir die Leistungen und das weitere Vorgehen individuell mit Ihnen ab.",
        },
        {
          question: "Was kostet eine Zusammenarbeit?",
          answer:
            "Die Kosten richten sich nach dem jeweiligen Leistungsumfang. Sie erhalten ein individuelles Angebot.",
        },
      ],
    },
    {
      title: "Fragen von Privatpersonen",
      items: [
        {
          question: "Kann ich meinen vorhandenen Lebenslauf optimieren lassen?",
          answer:
            "Ja. Wir können bestehende Lebensläufe überprüfen, sprachlich verbessern und professionell strukturieren.",
        },
        {
          question: "Erstellt VOCATIO auch komplette Bewerbungsunterlagen?",
          answer:
            "Ja. Je nach Bedarf unterstützen wir bei Lebenslauf, Anschreiben und der gesamten Bewerbungspräsentation.",
        },
        {
          question: "Kann ich auch ohne konkretes Stellenangebot ein Coaching buchen?",
          answer:
            "Ja. Auch bei einer allgemeinen beruflichen Neuorientierung oder der Entwicklung einer Bewerbungsstrategie können wir gemeinsam arbeiten.",
        },
        {
          question: "Ist das Coaching individuell?",
          answer:
            "Ja. Die Inhalte orientieren sich an Ihrer persönlichen Ausgangssituation und Ihren beruflichen Zielen.",
        },
        {
          question: "Wie kann ich Kontakt aufnehmen?",
          answer: "Sie können uns über das Kontaktformular oder per E-Mail kontaktieren.",
        },
      ],
    },
  ],
  cta: {
    claim: "Noch Fragen? Wir beantworten Ihr Anliegen gerne persönlich.",
    buttonLabel: "Kontakt aufnehmen",
  },
} as const;
