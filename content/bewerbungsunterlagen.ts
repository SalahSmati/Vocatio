import { FileText, PenLine, Sparkles } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const bewerbungsunterlagen = {
  seoTitle: "Professionelle Bewerbungsunterlagen erstellen lassen | VOCATIO",
  description:
    "Der erste Eindruck entscheidet häufig darüber, ob eine Bewerbung näher betrachtet wird.",
  hero: {
    title: "Bewerbungsunterlagen",
    subline: "die überzeugen.",
    intro: "Professionell. Individuell. Aussagekräftig. Wir erstellen und optimieren Ihre Bewerbungsunterlagen.",
    actions: [{ label: "Beispiele ansehen", href: "#lebenslauf" }],
    imageSrc: "/images/hero-bewerbungsunterlagen.jpg",
    imageAlt: "Bewerbungsmappe mit der Aufschrift BEWERBUNG und einem Stift",
  },
  iconRow: {
    heading: "Unsere Leistungen",
    items: [
      { icon: FileText, label: "Lebenslauf", href: "#lebenslauf" },
      { icon: PenLine, label: "Anschreiben", href: "#anschreiben" },
      { icon: Sparkles, label: "Individuelle Beratung", href: "#individuell" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Professionell. Individuell. Aussagekräftig.",
    paragraphs: [
      "Der erste Eindruck entscheidet häufig darüber, ob eine Bewerbung näher betrachtet wird. Ein professioneller Lebenslauf und ein überzeugendes Anschreiben helfen Ihnen, Ihre Erfahrungen und Kompetenzen strukturiert zu präsentieren.",
    ],
  },
  offer: { title: "Unser Angebot" },
  lebenslauf: {
    id: "lebenslauf",
    title: "Lebenslauf",
    paragraph:
      "Wir unterstützen Sie bei der Erstellung und Überarbeitung eines übersichtlichen, professionellen und individuellen Lebenslaufs.",
    intro: "Dabei achten wir auf:",
    items: [
      "Struktur und Übersichtlichkeit",
      "Vollständigkeit und Verständlichkeit",
      "Aussagekräftige Tätigkeitsbeschreibungen",
      "Hervorhebung relevanter Kompetenzen",
      "Einheitliche und professionelle Gestaltung",
    ],
  },
  anschreiben: {
    id: "anschreiben",
    title: "Anschreiben",
    paragraph:
      "Ein gutes Anschreiben stellt eine Verbindung zwischen Ihrem Profil und der angestrebten Position her.",
    intro: "Wir unterstützen Sie dabei:",
    items: [
      "Ihre Motivation überzeugend auszudrücken",
      "Ihre Eignung nachvollziehbar darzustellen",
      "Ihre Erfahrungen gezielt hervorzuheben",
      "Individuell auf Stellenangebote einzugehen",
      "Sprachlich präzise und authentisch zu formulieren",
    ],
  },
  situations: {
    title: "Bewerbungsunterlagen für besondere Situationen",
    paragraph:
      "Auch bei beruflichen Veränderungen, längeren Beschäftigungspausen oder einem Quereinstieg unterstützen wir Sie dabei, Ihre berufliche Entwicklung nachvollziehbar darzustellen.",
  },
  individual: {
    id: "individuell",
    title: "Individuell statt standardisiert",
    paragraph:
      "Wir arbeiten nicht mit austauschbaren Standardformulierungen. Ihre Bewerbung soll Ihre tatsächlichen Qualifikationen, Erfahrungen und Stärken widerspiegeln.",
    buttonLabel: "Bewerbungsunterlagen anfragen",
  },
} as const;
