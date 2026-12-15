import { Building2, FileText, PenLine, UsersRound } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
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
