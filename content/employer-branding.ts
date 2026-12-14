import { Building2, FileText, PenLine, Sparkles } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const employerBranding = {
  seoTitle: "Employer Branding und Arbeitgeberpositionierung | VOCATIO",
  description:
    "Mit einer Kommunikation, die überzeugt. Der Wettbewerb um qualifizierte Mitarbeiter beginnt lange vor dem eigentlichen Bewerbungsprozess.",
  hero: {
    title: "Employer Branding",
    subline: "Als Arbeitgeber überzeugen.",
    intro: "Zeigen Sie, was Ihr Unternehmen besonders macht – mit einer starken Arbeitgebermarke.",
    actions: [{ label: "Jetzt beraten lassen", href: "#unterstuetzung" }],
    imageSrc: "/images/hero-employer-branding.jpg",
    imageAlt: "Drei Personen vor einer Glasfront eines Büros",
  },
  iconRow: {
    heading: "Unsere Ansätze",
    items: [
      { icon: Sparkles, label: "Arbeitgeberprofil", href: "#arbeitgeberprofil" },
      { icon: PenLine, label: "Kommunikationskonzept", href: "#kommunikation" },
      { icon: FileText, label: "Stellenanzeigen", href: "#stellenanzeigen" },
      { icon: Building2, label: "Unternehmenskultur", href: "#kultur" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Als Arbeitgeber sichtbar werden.",
    paragraphs: [
      "Mit einer Kommunikation, die überzeugt. Der Wettbewerb um qualifizierte Mitarbeiter beginnt lange vor dem eigentlichen Bewerbungsprozess.",
      "Unternehmen müssen zeigen, wofür sie stehen, was sie auszeichnet und welche beruflichen Perspektiven sie bieten. Genau hier setzt Employer Branding an.",
    ],
  },
  checklist: {
    title: "Was macht Ihr Unternehmen als Arbeitgeber besonders?",
    items: [
      "Ihre Werte und Unternehmenskultur",
      "Ihre besonderen Stärken als Arbeitgeber",
      "Ihre beruflichen Entwicklungsmöglichkeiten",
      "Ihre Arbeitsbedingungen und Angebote",
      "Ihre Zielgruppen auf dem Arbeitsmarkt",
    ],
    paragraph: "Auf dieser Grundlage unterstützen wir Sie bei der Entwicklung einer überzeugenden Arbeitgeberkommunikation.",
  },
  support: {
    title: "Unsere Unterstützung",
    items: [
      {
        id: "arbeitgeberprofil",
        title: "Arbeitgeberprofil",
        text: "Wir formulieren, was Ihr Unternehmen als Arbeitgeber auszeichnet.",
      },
      {
        id: "kommunikation",
        title: "Kommunikationskonzepte",
        text: "Wir helfen Ihnen, Ihre Arbeitgeberbotschaften klar und einheitlich zu vermitteln.",
      },
      {
        id: "stellenanzeigen",
        title: "Stellenanzeigen",
        text: "Wir übertragen Ihre Arbeitgeberidentität in zielgruppenorientierte Stellenanzeigen.",
      },
      {
        id: "kultur",
        title: "Unternehmenstexte",
        text: "Wir unterstützen bei der sprachlichen Darstellung Ihrer Leistungen, Werte und beruflichen Perspektiven.",
      },
    ],
  },
  understanding: {
    title: "Unser Verständnis von Employer Branding",
    paragraph:
      "Eine starke Arbeitgebermarke entsteht nicht durch große Versprechen, sondern durch eine glaubwürdige Kommunikation. VOCATIO unterstützt Sie dabei, Ihre tatsächlichen Stärken sichtbar zu machen.",
    buttonLabel: "Arbeitgeberkommunikation verbessern",
  },
} as const;
