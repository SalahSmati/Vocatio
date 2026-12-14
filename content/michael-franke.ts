import { Award, BookOpen, Briefcase, HelpCircle } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export type CareerItem = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  afterItems?: readonly string[];
};

export const michaelFranke: {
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
} = {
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
    ] satisfies IconRowItem[],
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
} as const;
