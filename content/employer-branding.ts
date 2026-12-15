import { Building2, FileText, PenLine, Sparkles } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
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
      { id: "arbeitgeberprofil", title: "Arbeitgeberprofil", text: "Wir formulieren, was Ihr Unternehmen als Arbeitgeber auszeichnet." },
      { id: "kommunikation", title: "Kommunikationskonzepte", text: "Wir helfen Ihnen, Ihre Arbeitgeberbotschaften klar und einheitlich zu vermitteln." },
      { id: "stellenanzeigen", title: "Stellenanzeigen", text: "Wir übertragen Ihre Arbeitgeberidentität in zielgruppenorientierte Stellenanzeigen." },
      { id: "kultur", title: "Unternehmenstexte", text: "Wir unterstützen bei der sprachlichen Darstellung Ihrer Leistungen, Werte und beruflichen Perspektiven." },
    ],
  },
  understanding: {
    title: "Unser Verständnis von Employer Branding",
    paragraph:
      "Eine starke Arbeitgebermarke entsteht nicht durch große Versprechen, sondern durch eine glaubwürdige Kommunikation. VOCATIO unterstützt Sie dabei, Ihre tatsächlichen Stärken sichtbar zu machen.",
    buttonLabel: "Arbeitgeberkommunikation verbessern",
  },
};

const en: typeof de = {
  seoTitle: "Employer Branding and Employer Positioning | VOCATIO",
  description:
    "With communication that convinces. The competition for qualified employees begins long before the actual application process.",
  hero: {
    title: "Employer branding",
    subline: "Convincing as an employer.",
    intro: "Show what makes your company special – with a strong employer brand.",
    actions: [{ label: "Get advice now", href: "#unterstuetzung" }],
    imageSrc: "/images/hero-employer-branding.jpg",
    imageAlt: "Three people in front of the glass front of an office",
  },
  iconRow: {
    heading: "Our approaches",
    items: [
      { icon: Sparkles, label: "Employer profile", href: "#arbeitgeberprofil" },
      { icon: PenLine, label: "Communication concept", href: "#kommunikation" },
      { icon: FileText, label: "Job advertisements", href: "#stellenanzeigen" },
      { icon: Building2, label: "Corporate culture", href: "#kultur" },
    ],
  },
  intro: {
    title: "Becoming visible as an employer.",
    paragraphs: [
      "With communication that convinces. The competition for qualified employees begins long before the actual application process.",
      "Companies have to show what they stand for, what sets them apart and which career prospects they offer. This is exactly where employer branding comes in.",
    ],
  },
  checklist: {
    title: "What makes your company special as an employer?",
    items: [
      "Your values and corporate culture",
      "Your particular strengths as an employer",
      "Your career development opportunities",
      "Your working conditions and benefits",
      "Your target groups on the labour market",
    ],
    paragraph: "On this basis, we support you in developing convincing employer communication.",
  },
  support: {
    title: "Our support",
    items: [
      { id: "arbeitgeberprofil", title: "Employer profile", text: "We put into words what distinguishes your company as an employer." },
      { id: "kommunikation", title: "Communication concepts", text: "We help you convey your employer messages clearly and consistently." },
      { id: "stellenanzeigen", title: "Job advertisements", text: "We translate your employer identity into target-group-oriented job advertisements." },
      { id: "kultur", title: "Corporate texts", text: "We support the written presentation of your services, values and career prospects." },
    ],
  },
  understanding: {
    title: "Our understanding of employer branding",
    paragraph:
      "A strong employer brand is not created by big promises, but by credible communication. VOCATIO helps you make your actual strengths visible.",
    buttonLabel: "Improve employer communication",
  },
};

export const employerBranding: Record<Locale, typeof de> = { de, en };
