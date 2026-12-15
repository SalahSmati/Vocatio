import { Briefcase, UserRound, Workflow } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
  seoTitle: "VOCATIO | Personalvermittlung, Unternehmenskommunikation & Bewerbungscoaching",
  description: "Wir verbinden Menschen, Unternehmen und Perspektiven.",
  hero: {
    title: "VOCATIO",
    subline: "Kommunikation. Karriere. Verbindung.",
    intro: "Wir verbinden Menschen, Unternehmen und Perspektiven.",
    actions: [
      { label: "Für Unternehmen", href: "/unternehmen" },
      { label: "Für Privatpersonen", href: "/privatpersonen", variant: "secondary" as const },
    ],
    imageSrc: "/images/hero-home.jpg",
    imageAlt: "Porträt von Michael Franke vor einer Pflanze – Platzhalterbild",
  },
  iconRow: {
    items: [
      { icon: Briefcase, label: "Für Unternehmen", description: "Starke Kommunikation. Passende Fachkräfte.", href: "#fuer-unternehmen" },
      { icon: UserRound, label: "Für Privatpersonen", description: "Professionelle Bewerbung. Neue Perspektiven.", href: "#fuer-privatpersonen" },
      { icon: Workflow, label: "Personalvermittlung", description: "Die richtigen Menschen für die richtigen Aufgaben.", href: "#personalvermittlung" },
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
      { title: "Wirtschaftliches Verständnis", text: "Wir verstehen betriebliche Anforderungen und wirtschaftliche Zusammenhänge." },
      { title: "Pädagogische Kompetenz", text: "Wir wissen, wie Menschen lernen, sich entwickeln und ihre Fähigkeiten entfalten." },
      { title: "Sprachliche Präzision", text: "Wir formulieren verständlich, überzeugend und zielgruppenorientiert." },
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
};

const en: typeof de = {
  seoTitle: "VOCATIO | Recruitment, Corporate Communication & Application Coaching",
  description: "We connect people, companies and perspectives.",
  hero: {
    title: "VOCATIO",
    subline: "Communication. Career. Connection.",
    intro: "We connect people, companies and perspectives.",
    actions: [
      { label: "For companies", href: "/unternehmen" },
      { label: "For individuals", href: "/privatpersonen", variant: "secondary" as const },
    ],
    imageSrc: "/images/hero-home.jpg",
    imageAlt: "Portrait of Michael Franke in front of a plant – placeholder image",
  },
  iconRow: {
    items: [
      { icon: Briefcase, label: "For companies", description: "Strong communication. The right specialists.", href: "#fuer-unternehmen" },
      { icon: UserRound, label: "For individuals", description: "Professional applications. New perspectives.", href: "#fuer-privatpersonen" },
      { icon: Workflow, label: "Recruitment", description: "The right people for the right tasks.", href: "#personalvermittlung" },
    ],
  },
  intro: {
    title: "VOCATIO – Communication. Career. Connection.",
    paragraphs: [
      "We connect people, companies and perspectives.",
      "VOCATIO supports companies with professional recruitment and corporate communication. At the same time, we accompany individuals in their professional development, with convincing application documents and individual career coaching.",
      "We combine economic understanding, educational expertise and linguistic precision – for lasting professional connections.",
    ],
  },
  services: {
    title: "Three areas of expertise. One shared goal.",
    items: [
      {
        id: "fuer-unternehmen",
        title: "1. For companies",
        text: "Strong communication. The right specialists. We support companies in creating effective job advertisements, professional corporate communication and employer branding content. In addition, we place suitable specialists and support the filling of open positions.",
        buttonLabel: "Our services for companies",
        href: "/unternehmen",
      },
      {
        id: "fuer-privatpersonen",
        title: "2. For individuals",
        text: "Professional applications. New perspectives. We develop individual application documents, optimise CVs and cover letters and accompany people through career changes. With our application coaching, we bring personal strengths convincingly to the fore.",
        buttonLabel: "Our offers for applicants",
        href: "/privatpersonen",
      },
      {
        id: "personalvermittlung",
        title: "3. Recruitment",
        text: "The right people for the right tasks. A successful staffing decision begins with an understanding of people and companies. We bring together requirements, qualifications and personal perspectives.",
        buttonLabel: "More about recruitment",
        href: "/personalvermittlung",
      },
    ],
  },
  special: {
    title: "What makes VOCATIO special",
    items: [
      { title: "Economic understanding", text: "We understand operational requirements and economic interrelationships." },
      { title: "Educational expertise", text: "We know how people learn, develop and unfold their abilities." },
      { title: "Linguistic precision", text: "We write in a clear, convincing and target-group-oriented way." },
    ],
  },
  promise: {
    title: "Our aspiration",
    claims: [
      "Three competencies. One goal. Connecting people and companies successfully.",
      "VOCATIO – The right people. For your success.",
    ],
    paragraph:
      "We believe that professional success arises where professional requirements, personal strengths and mutual expectations fit together.",
  },
};

export const home: Record<Locale, typeof de> = { de, en };
