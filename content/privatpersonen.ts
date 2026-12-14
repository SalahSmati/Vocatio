import { FileText, GraduationCap, Sparkles } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const privatpersonen = {
  seoTitle: "Bewerbungsunterlagen und Karrierecoaching | VOCATIO",
  description:
    "Eine Bewerbung ist mehr als ein Lebenslauf und ein Anschreiben. Sie ist die Möglichkeit, die eigene Persönlichkeit, beruflichen Erfahrungen und Kompetenzen überzeugend darzustellen.",
  hero: {
    title: "Für Privatpersonen",
    subline: "Ihr nächster Karriereschritt beginnt hier.",
    intro: "Wir unterstützen Sie mit professionellen Bewerbungsunterlagen und Karrierecoaching.",
    actions: [{ label: "Unsere Angebote", href: "#angebote" }],
    imageSrc: "/images/hero-privatpersonen.jpg",
    imageAlt: "Lächelnde junge Frau, die nach oben blickt",
  },
  iconRow: {
    heading: "Unsere Leistungen für Bewerber",
    items: [
      { icon: FileText, label: "Bewerbungsunterlagen", href: "/bewerbungsunterlagen" },
      { icon: Sparkles, label: "Bewerbungscoaching", href: "/coaching" },
      { icon: GraduationCap, label: "Karrierecoaching", href: "/coaching" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Ihre berufliche Zukunft beginnt mit einem überzeugenden Auftritt.",
    paragraphs: [
      "Eine Bewerbung ist mehr als ein Lebenslauf und ein Anschreiben. Sie ist die Möglichkeit, die eigene Persönlichkeit, beruflichen Erfahrungen und Kompetenzen überzeugend darzustellen.",
      "VOCATIO begleitet Sie auf Ihrem beruflichen Weg – von der ersten Bewerbung bis zur beruflichen Neuorientierung.",
    ],
  },
  services: {
    title: "Unsere Angebote",
    items: [
      {
        title: "Bewerbungsunterlagen",
        text: "Wir erstellen und optimieren professionelle Lebensläufe und Anschreiben, die Ihre Qualifikationen und persönlichen Stärken verständlich präsentieren.",
      },
      {
        title: "Bewerbungscoaching",
        text: "Wir unterstützen Sie dabei, Ihre beruflichen Kompetenzen zu erkennen, Ihre Bewerbungsstrategie zu entwickeln und sich überzeugend zu präsentieren.",
      },
      {
        title: "Karrierecoaching",
        text: "Sie möchten sich beruflich verändern, neue Perspektiven entwickeln oder Ihre nächsten Schritte planen? Wir begleiten Sie bei der Reflexion Ihrer beruflichen Möglichkeiten.",
      },
    ],
  },
  target: {
    title: "Für wen ist unser Angebot geeignet?",
    items: [
      "Berufseinsteiger",
      "Auszubildende und Absolventen",
      "Berufserfahrene",
      "Menschen in beruflichen Veränderungsphasen",
      "Wiedereinsteiger",
      "Bewerber mit dem Wunsch nach beruflicher Neuorientierung",
    ],
  },
  philosophy: {
    title: "Unsere Philosophie",
    paragraph:
      "Jeder Mensch bringt individuelle Erfahrungen, Fähigkeiten und Potenziale mit. Unser Anspruch ist es, diese sichtbar zu machen und gemeinsam eine überzeugende berufliche Perspektive zu entwickeln.",
    claim: "Ihre Fähigkeiten verdienen eine überzeugende Präsentation.",
    buttonLabel: "Individuelle Beratung anfragen",
  },
} as const;
