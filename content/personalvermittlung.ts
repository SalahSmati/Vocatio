import { UserCheck, UserRoundSearch, Users, BadgeCheck, Handshake } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const personalvermittlung = {
  seoTitle: "Personalvermittlung für Fachkräfte und Unternehmen | VOCATIO",
  description:
    "Die Besetzung einer offenen Position ist eine wichtige unternehmerische Entscheidung.",
  hero: {
    title: "Personalvermittlung",
    subline: "Die richtigen Menschen für die richtigen Aufgaben.",
    intro: "Wir bringen Unternehmen und qualifizierte Fachkräfte zusammen.",
    actions: [{ label: "Mehr erfahren", href: "#prozess" }],
    imageSrc: "/images/hero-personalvermittlung.jpg",
    imageAlt: "Nahaufnahme eines Händedrucks",
  },
  iconRow: {
    heading: "Unser Vermittlungsprozess",
    items: [
      { icon: UserRoundSearch, label: "Bedarf verstehen", href: "#schritt-1" },
      { icon: Users, label: "Kandidaten finden", href: "#schritt-2" },
      { icon: BadgeCheck, label: "Qualifikation prüfen", href: "#schritt-3" },
      { icon: UserCheck, label: "Vermitteln", href: "#schritt-4" },
      { icon: Handshake, label: "Erfolgreich besetzen", href: "#schritt-5" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Die richtigen Menschen für die richtigen Aufgaben.",
    paragraphs: [
      "Die Besetzung einer offenen Position ist eine wichtige unternehmerische Entscheidung.",
      "Neben fachlichen Qualifikationen spielen Berufserfahrung, Motivation, persönliche Vorstellungen und die Anforderungen des Unternehmens eine entscheidende Rolle.",
      "VOCATIO unterstützt Unternehmen dabei, geeignete Kandidaten zu finden und berufliche Perspektiven mit betrieblichen Anforderungen zusammenzuführen.",
    ],
  },
  process: {
    title: "Unser Vermittlungsprozess",
    steps: [
      { title: "1. Bedarf verstehen", text: "Wir besprechen Ihre offene Position, Ihre Erwartungen und die fachlichen sowie persönlichen Anforderungen." },
      { title: "2. Kandidaten identifizieren", text: "Auf Basis des Anforderungsprofils unterstützen wir die Suche nach geeigneten Bewerbern." },
      { title: "3. Qualifikationen und Passung betrachten", text: "Wir betrachten die beruflichen Erfahrungen, Kompetenzen und Vorstellungen der Kandidaten im Verhältnis zur ausgeschriebenen Position." },
      { title: "4. Zusammenführen", text: "Wir bringen Unternehmen und geeignete Bewerber miteinander in Kontakt und begleiten den weiteren Auswahlprozess." },
      { title: "5. Erfolgreich besetzen", text: "Unser Ziel ist eine Personalentscheidung, die sowohl für das Unternehmen als auch für den Bewerber eine passende Perspektive bietet." },
    ],
  },
  distinction: {
    title: "Was uns auszeichnet",
    paragraphs: [
      "Ich kenne die Personaldienstleistung aus praktischer Verantwortung. Von August 2016 bis Februar 2019 war ich als Abteilungsleiter bei der Kuhn GmbH Personalmanagement tätig. Zu meinen Aufgaben gehörten unter anderem Kundenakquise, Kundenbetreuung, Mitarbeiterbewerbung und -auswahl, Personalführung, Personaleinsatzplanung und Organisation.",
      "Diese Erfahrungen bilden eine wichtige Grundlage für das Verständnis betrieblicher Personalentscheidungen.",
    ],
  },
  companies: {
    title: "Für welche Unternehmen?",
    paragraph:
      "Wir richten uns an Unternehmen, die qualifizierte Mitarbeiter suchen und Wert auf eine persönliche, strukturierte Zusammenarbeit legen.",
    claim: "Sie möchten eine Position besetzen?",
    buttonLabel: "Personalbedarf besprechen",
  },
} as const;
