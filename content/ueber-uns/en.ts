import { BookOpen, GraduationCap, PenLine } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "About VOCATIO – Competence, Experience and Personality",
  description:
    "VOCATIO combines three areas that are closely interlinked in everyday working life: business, people and communication.",
  hero: {
    title: "About VOCATIO",
    subline: "Competence. Experience. Passion.",
    intro: "VOCATIO combines business, people and communication.",
    actions: [{ label: "More about us", href: "#kompetenzen" }],
    imageSrc: "/images/hero-ueber-uns.jpg",
    imageAlt: "Stack of books on leadership, talent strategy and executive search with a plant",
  },
  iconRow: {
    heading: "Our three areas of expertise",
    items: [
      { icon: BookOpen, label: "Economic understanding", href: "#wirtschaft" },
      { icon: GraduationCap, label: "Educational expertise", href: "#paedagogik" },
      { icon: PenLine, label: "Linguistic precision", href: "#sprache" },
    ],
  },
  intro: {
    title: "Competence. Experience. Passion.",
    paragraphs: [
      "VOCATIO combines three areas that are closely interlinked in everyday working life: business, people and communication.",
      "We are convinced that successful professional connections arise when people and companies truly fit together.",
    ],
  },
  competencies: {
    title: "Our three areas of expertise",
    items: [
      { id: "wirtschaft", title: "Economic understanding", text: "Companies have to act economically, achieve their goals and find suitable employees. We take operational requirements and economic interrelationships into account." },
      { id: "paedagogik", title: "Educational expertise", text: "Professional development means learning, change and further development. We place value on clear, individual and goal-oriented support." },
      { id: "sprache", title: "Linguistic precision", text: "Whether job advertisement, cover letter or company profile: language conveys information, provides orientation and shapes the first impression." },
    ],
  },
  philosophy: {
    title: "Our philosophy",
    paragraphs: [
      "We believe in professional cooperation on an equal footing. Companies need people who match their requirements. Applicants need support to present their abilities convincingly.",
      "VOCATIO wants to bring both sides together.",
    ],
    claim: "Trust. Dialogue. Success.",
  },
};
