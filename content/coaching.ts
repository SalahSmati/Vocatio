import { Compass, MessageCircle, Target } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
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
};

const en: typeof de = {
  seoTitle: "Individual Application Coaching and Career Coaching | VOCATIO",
  description:
    "It is not always clear which career path is the right one. Sometimes the right application strategy is missing.",
  hero: {
    title: "Application and career coaching",
    subline: "Gain clarity. Seize opportunities.",
    intro: "We accompany you in your professional development – individually and personally.",
    actions: [{ label: "Request coaching now", href: "#bewerbungscoaching" }],
    imageSrc: "/images/hero-coaching.jpg",
    imageAlt: "Figures climbing steps made of wooden blocks",
  },
  iconRow: {
    heading: "Our focus areas",
    items: [
      { icon: Target, label: "Application strategy", href: "#bewerbungscoaching" },
      { icon: MessageCircle, label: "Job interview", href: "#bewerbungscoaching" },
      { icon: Compass, label: "Career planning", href: "#karrierecoaching" },
    ],
  },
  intro: {
    title: "Gain clarity. Recognise potential. Seize opportunities.",
    paragraphs: [
      "It is not always clear which career path is the right one. Sometimes the right application strategy is missing. Sometimes there is uncertainty about one's own professional direction or about how to come across in the application process.",
      "VOCATIO offers you individual support.",
    ],
  },
  bewerbung: {
    id: "bewerbungscoaching",
    title: "Application coaching",
    intro: "Together we work on:",
    items: [
      "Your personal application strategy",
      "Selecting suitable job offers",
      "Presenting your professional skills",
      "Preparing for job interviews",
      "Typical questions in the application process",
      "Your professional appearance",
    ],
  },
  karriere: {
    id: "karrierecoaching",
    title: "Career coaching",
    intro: "Would you like to reorient yourself professionally? Together we look at:",
    items: [
      "Your previous professional experience",
      "Your interests and abilities",
      "Your personal expectations",
      "Possible career development paths",
      "Your next concrete steps",
    ],
  },
  paedagogik: {
    title: "Educational expertise as a foundation",
    paragraph:
      "Through my studies in business education and my practical teaching experience, I bring a particular understanding of learning and development processes. My aim is to convey content clearly, to take individual circumstances into account and to accompany people in their further development.",
  },
  cooperation: {
    title: "Our cooperation",
    paragraph:
      "The focus is on you and your professional situation. We do not develop one-size-fits-all solutions, but are guided by your personal goals.",
    buttonLabel: "Request a coaching session",
  },
};

export const coaching: Record<Locale, typeof de> = { de, en };
