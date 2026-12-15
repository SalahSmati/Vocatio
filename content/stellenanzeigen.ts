import { Building2, FileText, PenLine, UsersRound } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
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

const en: typeof de = {
  seoTitle: "Professional Job Advertisements and Corporate Texts | VOCATIO",
  description:
    "Professional communication begins with understanding. A job advertisement often decides whether suitable candidates feel addressed or click away.",
  hero: {
    title: "Job advertisements and corporate communication",
    subline: "The right words for the right people.",
    intro: "We create professional job advertisements and corporate texts – target-group-oriented, convincing and authentic.",
    actions: [{ label: "Learn more", href: "#leistungen" }],
    imageSrc: "/images/hero-stellenanzeigen.jpg",
    imageAlt: "Laptop showing the word JOB on a desk with a plant",
  },
  iconRow: {
    heading: "Our services at a glance",
    items: [
      { icon: FileText, label: "Job advertisements", href: "#erstellung" },
      { icon: Building2, label: "Employer branding", href: "/employer-branding" },
      { icon: UsersRound, label: "Recruitment", href: "/personalvermittlung" },
      { icon: PenLine, label: "Text optimisation", href: "#optimierung" },
    ],
  },
  intro: {
    title: "The right words for the right people.",
    paragraphs: [
      "Professional communication begins with understanding. A job advertisement often decides whether suitable candidates feel addressed or click away.",
      "We help you present your open positions in a clear, professional and target-group-oriented way.",
    ],
  },
  servicesTitle: "Our services",
  creation: {
    id: "erstellung",
    title: "Creating job advertisements",
    items: [
      "Writing meaningful job descriptions",
      "Clear presentation of tasks and responsibilities",
      "Precise wording of professional and personal requirements",
      "Target-group-oriented approach to potential applicants",
      "Professional and appealing text design",
    ],
  },
  optimization: {
    id: "optimierung",
    title: "Optimising existing job advertisements",
    paragraph:
      "Your job advertisements already exist but do not reach the applicants you want? We review structure, clarity, language and target-group approach and develop suggestions for improvement.",
  },
  communications: {
    title: "Corporate communication",
    intro: "In addition, we support you with:",
    items: [
      "Company descriptions",
      "Company and service profiles",
      "Business letters",
      "Information and communication texts",
      "Texts for your website",
    ],
  },
  employerBranding: {
    title: "Employer branding – convincing as an employer",
    paragraphs: [
      "Why should qualified people choose your company in particular? Together we work out your strengths as an employer and put them into words.",
      "This is not about interchangeable advertising promises, but about a credible presentation of your corporate culture, values and career opportunities.",
    ],
    claim: "Good communication creates attention. Credible communication creates trust.",
    buttonLabel: "Request a job advertisement or text project",
  },
};

export const stellenanzeigen: Record<Locale, typeof de> = { de, en };
