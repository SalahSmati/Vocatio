import { FileText, PenLine, Sparkles } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "Have Professional Application Documents Created | VOCATIO",
  description: "The first impression often decides whether an application is looked at more closely.",
  hero: {
    title: "Application documents",
    subline: "that convince.",
    intro: "Professional. Individual. Meaningful. We create and optimise your application documents.",
    actions: [{ label: "See examples", href: "#lebenslauf" }],
    imageSrc: "/images/hero-bewerbungsunterlagen.jpg",
    imageAlt: "Application folder labelled BEWERBUNG with a pen",
  },
  iconRow: {
    heading: "Our services",
    items: [
      { icon: FileText, label: "CV", href: "#lebenslauf" },
      { icon: PenLine, label: "Cover letter", href: "#anschreiben" },
      { icon: Sparkles, label: "Individual advice", href: "#individuell" },
    ],
  },
  intro: {
    title: "Professional. Individual. Meaningful.",
    paragraphs: [
      "The first impression often decides whether an application is looked at more closely. A professional CV and a convincing cover letter help you to present your experience and skills in a structured way.",
    ],
  },
  offer: { title: "Our offer" },
  lebenslauf: {
    id: "lebenslauf",
    title: "CV",
    paragraph: "We support you in creating and revising a clear, professional and individual CV.",
    intro: "We pay attention to:",
    items: [
      "Structure and clarity",
      "Completeness and comprehensibility",
      "Meaningful descriptions of your activities",
      "Highlighting relevant skills",
      "Consistent and professional design",
    ],
  },
  anschreiben: {
    id: "anschreiben",
    title: "Cover letter",
    paragraph: "A good cover letter creates a link between your profile and the position you are aiming for.",
    intro: "We help you to:",
    items: [
      "Express your motivation convincingly",
      "Present your suitability comprehensibly",
      "Highlight your experience in a targeted way",
      "Respond individually to job offers",
      "Write in a precise and authentic way",
    ],
  },
  situations: {
    title: "Application documents for special situations",
    paragraph:
      "Even in the case of career changes, longer breaks in employment or a lateral entry, we help you present your professional development comprehensibly.",
  },
  individual: {
    id: "individuell",
    title: "Individual instead of standardised",
    paragraph:
      "We do not work with interchangeable standard phrases. Your application should reflect your actual qualifications, experience and strengths.",
    buttonLabel: "Request application documents",
  },
};
