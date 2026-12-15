import { Award, BookOpen, Briefcase, HelpCircle } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

export type CareerItem = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  afterItems?: readonly string[];
};

type MichaelFrankeContent = {
  seoTitle: string;
  description: string;
  hero: {
    title: string;
    subline: string;
    intro: string;
    actions: readonly { label: string; href: string }[];
    imageSrc: string;
    imageAlt: string;
  };
  iconRow: { heading: string; items: readonly IconRowItem[] };
  intro: { title: string; paragraphs: readonly string[] };
  career: { items: readonly CareerItem[] };
  signature: { claim: string; lines: readonly string[] };
};

const de: MichaelFrankeContent = {
  seoTitle: "Michael Franke – Gründer und Inhaber von VOCATIO",
  description:
    "Hinter VOCATIO stehe ich, Michael Franke. Mein beruflicher Werdegang verbindet wirtschaftswissenschaftliche Grundlagen, praktische Erfahrungen im Personalmanagement und eine akademische sowie berufliche Qualifikation im Bereich der Wirtschaftspädagogik.",
  hero: {
    title: "Michael Franke",
    subline: "Gründer von VOCATIO",
    intro: "Menschen verstehen. Perspektiven schaffen. Erfahren. Engagiert. Persönlich.",
    actions: [{ label: "Mehr zu meiner Person", href: "#werdegang" }],
    imageSrc: "/images/hero-michael-franke.jpg",
    imageAlt: "Porträt von Michael Franke, Gründer von VOCATIO",
  },
  iconRow: {
    heading: "Mein Werdegang in Kürze",
    items: [
      { icon: BookOpen, label: "Studium", href: "#studium" },
      { icon: Briefcase, label: "Berufserfahrung", href: "#berufserfahrung" },
      { icon: Award, label: "Qualifikationen", href: "#qualifikationen" },
      { icon: HelpCircle, label: "Warum VOCATIO?", href: "#warum-vocatio" },
    ],
  },
  intro: {
    title: "Die richtigen Menschen. Für Ihren Erfolg.",
    paragraphs: [
      "Hinter VOCATIO stehe ich, Michael Franke. Mein beruflicher Werdegang verbindet wirtschaftswissenschaftliche Grundlagen, praktische Erfahrungen im Personalmanagement und eine akademische sowie berufliche Qualifikation im Bereich der Wirtschaftspädagogik.",
      "Diese Kombination prägt meine Arbeitsweise und bildet das Fundament von VOCATIO.",
    ],
  },
  career: {
    items: [
      {
        id: "studium",
        title: "Mein akademischer Hintergrund",
        paragraphs: [
          "Mein Studium der Wirtschaftswissenschaften an der Universität Leipzig schloss ich 2016 mit dem Bachelor of Science ab. Im September 2022 folgte der Masterabschluss in Wirtschaftspädagogik an der Universität Konstanz.",
          "Im Studium beschäftigte ich mich unter anderem mit betriebs- und wirtschaftspädagogischen Fragestellungen, Didaktik, pädagogischer Psychologie, wirtschaftswissenschaftlichen Zusammenhängen und sprachlichen Kompetenzen.",
        ],
      },
      {
        id: "berufserfahrung",
        title: "Meine praktische Erfahrung im Personalmanagement",
        paragraphs: [
          "Von August 2016 bis Februar 2019 war ich als Abteilungsleiter bei der Kuhn GmbH Personalmanagement in Ulm tätig.",
          "Zu meinen Verantwortungsbereichen gehörten:",
        ],
        items: [
          "Akquise und Betreuung von Unternehmenskunden",
          "Mitarbeitergewinnung und Bewerberauswahl",
          "Einstellung und Entlassung von Mitarbeitern",
          "Personalführung und Organisation",
          "Personaleinsatzplanung und -überwachung",
          "Verwaltungsaufgaben im Personalmanagement",
        ],
        afterItems: [
          "Dabei sammelte ich praktische Erfahrungen in der Zusammenarbeit mit Unternehmen aus Industrie, Handwerk und Handel.",
        ],
      },
      {
        id: "paedagogik",
        title: "Meine pädagogische Erfahrung",
        paragraphs: [
          "Von November 2022 bis Juli 2023 war ich als Lehrkraft an den ProGenius Privaten Beruflichen Schulen tätig. Dort unterrichtete ich das Fach Deutsch in verschiedenen kaufmännischen Schularten und Bildungsgängen.",
          "Diese Tätigkeit ergänzte mein wirtschaftliches und personalbezogenes Profil um praktische Erfahrungen in der Vermittlung von Wissen und der Begleitung von Lernprozessen.",
        ],
      },
      {
        id: "qualifikationen",
        title: "Weitere Qualifikationen",
        items: [
          "IHK-Seminar „Betriebliche Bildungsarbeit mit Auszubildenden“ im Januar 2022 mit 20 Unterrichtsstunden.",
          "Nachweis der inhaltlichen Anforderungen der Ausbildereignungsverordnung durch eine staatliche Prüfung vom 30. September 2022; Befreiung von der Ausbildereignungsprüfung gemäß § 6 Absatz 3 AEVO.",
        ],
      },
      {
        id: "warum-vocatio",
        title: "Warum ich VOCATIO gegründet habe",
        paragraphs: [
          "In meinem beruflichen Werdegang habe ich unterschiedliche Perspektiven kennengelernt: die Anforderungen von Unternehmen, die Bedeutung geeigneter Mitarbeiter, die Herausforderungen beruflicher Entwicklung und die Wirkung professioneller Kommunikation.",
          "Aus diesen Erfahrungen entstand die Idee zu VOCATIO. Ich möchte meine wirtschaftlichen, personalbezogenen und pädagogischen Kompetenzen miteinander verbinden und sowohl Unternehmen als auch Privatpersonen einen konkreten Mehrwert bieten.",
          "Mein Anspruch ist es, Menschen und Unternehmen nicht nur zusammenzubringen, sondern ihre jeweiligen Anforderungen und Möglichkeiten wirklich zu verstehen.",
        ],
      },
    ],
  },
  signature: {
    claim: "Ich freue mich auf den persönlichen Austausch.",
    lines: ["Michael Franke", "Gründer von VOCATIO"],
  },
};

const en: MichaelFrankeContent = {
  seoTitle: "Michael Franke – Founder and Owner of VOCATIO",
  description:
    "I, Michael Franke, am the person behind VOCATIO. My career combines a foundation in economics, practical experience in human resource management and an academic and professional qualification in business education.",
  hero: {
    title: "Michael Franke",
    subline: "Founder of VOCATIO",
    intro: "Understanding people. Creating perspectives. Experienced. Committed. Personal.",
    actions: [{ label: "More about me", href: "#werdegang" }],
    imageSrc: "/images/hero-michael-franke.jpg",
    imageAlt: "Portrait of Michael Franke, founder of VOCATIO",
  },
  iconRow: {
    heading: "My career in brief",
    items: [
      { icon: BookOpen, label: "Studies", href: "#studium" },
      { icon: Briefcase, label: "Professional experience", href: "#berufserfahrung" },
      { icon: Award, label: "Qualifications", href: "#qualifikationen" },
      { icon: HelpCircle, label: "Why VOCATIO?", href: "#warum-vocatio" },
    ],
  },
  intro: {
    title: "The right people. For your success.",
    paragraphs: [
      "I, Michael Franke, am the person behind VOCATIO. My career combines a foundation in economics, practical experience in human resource management and an academic and professional qualification in business education.",
      "This combination shapes the way I work and forms the foundation of VOCATIO.",
    ],
  },
  career: {
    items: [
      {
        id: "studium",
        title: "My academic background",
        paragraphs: [
          "I completed my studies in economics at Leipzig University in 2016 with a Bachelor of Science. In September 2022, I followed this with a master's degree in business education at the University of Konstanz.",
          "During my studies, I dealt with, among other things, questions of vocational and business education, didactics, educational psychology, economic interrelationships and language skills.",
        ],
      },
      {
        id: "berufserfahrung",
        title: "My practical experience in human resource management",
        paragraphs: [
          "From August 2016 to February 2019, I worked as head of department at Kuhn GmbH Personalmanagement in Ulm.",
          "My areas of responsibility included:",
        ],
        items: [
          "Acquiring and supporting corporate clients",
          "Employee recruitment and applicant selection",
          "Hiring and dismissing employees",
          "Personnel management and organisation",
          "Staff deployment planning and monitoring",
          "Administrative tasks in human resource management",
        ],
        afterItems: [
          "In doing so, I gained practical experience working with companies from industry, the skilled trades and retail.",
        ],
      },
      {
        id: "paedagogik",
        title: "My educational experience",
        paragraphs: [
          "From November 2022 to July 2023, I worked as a teacher at the ProGenius Private Vocational Schools. There I taught German in various commercial school types and courses.",
          "This work added practical experience in imparting knowledge and accompanying learning processes to my economic and HR-related profile.",
        ],
      },
      {
        id: "qualifikationen",
        title: "Further qualifications",
        items: [
          "IHK seminar “Betriebliche Bildungsarbeit mit Auszubildenden” in January 2022 with 20 teaching hours.",
          "Proof of the content requirements of the Trainer Aptitude Ordinance through a state examination on 30 September 2022; exemption from the trainer aptitude examination pursuant to § 6 (3) AEVO.",
        ],
      },
      {
        id: "warum-vocatio",
        title: "Why I founded VOCATIO",
        paragraphs: [
          "In the course of my career, I have come to know different perspectives: the requirements of companies, the importance of suitable employees, the challenges of professional development and the impact of professional communication.",
          "The idea for VOCATIO grew out of these experiences. I want to combine my economic, HR-related and educational skills and offer real added value to companies and individuals alike.",
          "My aim is not only to bring people and companies together, but to truly understand their respective requirements and possibilities.",
        ],
      },
    ],
  },
  signature: {
    claim: "I look forward to talking with you personally.",
    lines: ["Michael Franke", "Founder of VOCATIO"],
  },
};

export const michaelFranke: Record<Locale, MichaelFrankeContent> = { de, en };
