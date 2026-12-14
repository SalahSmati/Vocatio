import { CheckCircle, MessageCircle, PenLine, Sparkles } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const ablauf = {
  seoTitle: "So arbeitet VOCATIO – Persönlich, strukturiert und zielorientiert",
  description:
    "Ob Unternehmen oder Privatperson: Jede Zusammenarbeit beginnt mit dem Verständnis für die jeweilige Ausgangssituation.",
  hero: {
    title: "So arbeiten wir",
    subline: "Strukturiert. Persönlich. Zielorientiert.",
    intro: "Von der ersten Beratung bis zum Erfolg – mit einem klaren Prozess.",
    actions: [{ label: "Unser Ablauf", href: "#ablauf" }],
    imageSrc: "/images/hero-ablauf.jpg",
    imageAlt: "Hände, die in ein Notizbuch auf einem Schreibtisch schreiben",
  },
  iconRow: {
    heading: "Der Ablauf im Überblick",
    items: [
      { icon: MessageCircle, label: "Beratung", href: "#unternehmen" },
      { icon: PenLine, label: "Konzept", href: "#unternehmen" },
      { icon: Sparkles, label: "Umsetzung", href: "#unternehmen" },
      { icon: CheckCircle, label: "Erfolg", href: "#unternehmen" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Gute Ergebnisse beginnen mit einem guten Gespräch.",
    paragraphs: [
      "Ob Unternehmen oder Privatperson: Jede Zusammenarbeit beginnt mit dem Verständnis für die jeweilige Ausgangssituation.",
    ],
  },
  tracks: {
    unternehmen: {
      id: "unternehmen",
      title: "Für Unternehmen",
      steps: [
        { title: "1. Persönliches Erstgespräch", text: "Wir lernen Ihr Unternehmen kennen und besprechen Ihre Anforderungen." },
        { title: "2. Bedarf und Zielsetzung", text: "Wir definieren gemeinsam, welche Unterstützung benötigt wird – beispielsweise bei einer Stellenanzeige, der Arbeitgeberkommunikation oder der Personalvermittlung." },
        { title: "3. Individuelle Umsetzung", text: "Wir entwickeln eine passende Lösung auf Grundlage Ihrer Anforderungen." },
        { title: "4. Abstimmung", text: "Wir besprechen die Ergebnisse und berücksichtigen Ihr Feedback." },
        { title: "5. Abschluss und weitere Zusammenarbeit", text: "Bei Bedarf bleiben wir Ihr Ansprechpartner für weitere Projekte." },
      ],
    },
    privatpersonen: {
      id: "privatpersonen",
      title: "Für Privatpersonen",
      steps: [
        { title: "1. Kennenlernen", text: "Wir sprechen über Ihre berufliche Situation und Ihre Ziele." },
        { title: "2. Analyse", text: "Wir betrachten Ihre bisherigen Erfahrungen, Qualifikationen und individuellen Herausforderungen." },
        { title: "3. Individuelle Unterstützung", text: "Wir arbeiten an Ihren Bewerbungsunterlagen oder Ihrer beruflichen Orientierung." },
        { title: "4. Optimierung", text: "Wir stimmen die Ergebnisse gemeinsam ab und nehmen erforderliche Anpassungen vor." },
        { title: "5. Nächste Schritte", text: "Sie erhalten eine klare Grundlage für Ihren weiteren beruflichen Weg." },
      ],
    },
  },
  principles: {
    title: "Unsere Grundsätze",
    items: [
      "Persönliche Kommunikation",
      "Individuelle Lösungen",
      "Verlässliche Abstimmung",
      "Verständliche Beratung",
      "Professionelle Umsetzung",
    ],
    claim: "VOCATIO – Gemeinsam Perspektiven schaffen.",
  },
} as const;
