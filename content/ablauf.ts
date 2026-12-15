import { CheckCircle, MessageCircle, PenLine, Sparkles } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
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
};

const en: typeof de = {
  seoTitle: "How VOCATIO Works – Personal, Structured and Goal-Oriented",
  description:
    "Whether company or individual: every collaboration begins with an understanding of the respective starting situation.",
  hero: {
    title: "How we work",
    subline: "Structured. Personal. Goal-oriented.",
    intro: "From the first consultation to success – with a clear process.",
    actions: [{ label: "Our process", href: "#ablauf" }],
    imageSrc: "/images/hero-ablauf.jpg",
    imageAlt: "Hands writing in a notebook on a desk",
  },
  iconRow: {
    heading: "The process at a glance",
    items: [
      { icon: MessageCircle, label: "Consultation", href: "#unternehmen" },
      { icon: PenLine, label: "Concept", href: "#unternehmen" },
      { icon: Sparkles, label: "Implementation", href: "#unternehmen" },
      { icon: CheckCircle, label: "Success", href: "#unternehmen" },
    ],
  },
  intro: {
    title: "Good results begin with a good conversation.",
    paragraphs: [
      "Whether company or individual: every collaboration begins with an understanding of the respective starting situation.",
    ],
  },
  tracks: {
    unternehmen: {
      id: "unternehmen",
      title: "For companies",
      steps: [
        { title: "1. Personal initial consultation", text: "We get to know your company and discuss your requirements." },
        { title: "2. Needs and objectives", text: "Together we define what support is needed – for example with a job advertisement, employer communication or recruitment." },
        { title: "3. Individual implementation", text: "We develop a suitable solution based on your requirements." },
        { title: "4. Coordination", text: "We discuss the results and take your feedback into account." },
        { title: "5. Completion and further cooperation", text: "If required, we remain your contact for further projects." },
      ],
    },
    privatpersonen: {
      id: "privatpersonen",
      title: "For individuals",
      steps: [
        { title: "1. Getting to know each other", text: "We talk about your professional situation and your goals." },
        { title: "2. Analysis", text: "We look at your previous experience, qualifications and individual challenges." },
        { title: "3. Individual support", text: "We work on your application documents or your professional orientation." },
        { title: "4. Optimisation", text: "We agree on the results together and make any necessary adjustments." },
        { title: "5. Next steps", text: "You receive a clear basis for your further career path." },
      ],
    },
  },
  principles: {
    title: "Our principles",
    items: [
      "Personal communication",
      "Individual solutions",
      "Reliable coordination",
      "Clear advice",
      "Professional implementation",
    ],
    claim: "VOCATIO – Creating perspectives together.",
  },
};

export const ablauf: Record<Locale, typeof de> = { de, en };
