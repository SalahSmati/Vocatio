import { Building2, FileText, PenLine, Sparkles } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "Employer Branding and Employer Positioning | VOCATIO",
  description:
    "With communication that convinces. The competition for qualified employees begins long before the actual application process.",
  hero: {
    title: "Employer branding",
    subline: "Convincing as an employer.",
    intro: "Show what makes your company special – with a strong employer brand.",
    actions: [{ label: "Get advice now", href: "#unterstuetzung" }],
    imageSrc: "/images/hero-employer-branding.jpg",
    imageAlt: "Three people in front of the glass front of an office",
  },
  iconRow: {
    heading: "Our approaches",
    items: [
      { icon: Sparkles, label: "Employer profile", href: "#arbeitgeberprofil" },
      { icon: PenLine, label: "Communication concept", href: "#kommunikation" },
      { icon: FileText, label: "Job advertisements", href: "#stellenanzeigen" },
      { icon: Building2, label: "Corporate culture", href: "#kultur" },
    ],
  },
  intro: {
    title: "Becoming visible as an employer.",
    paragraphs: [
      "With communication that convinces. The competition for qualified employees begins long before the actual application process.",
      "Companies have to show what they stand for, what sets them apart and which career prospects they offer. This is exactly where employer branding comes in.",
    ],
  },
  checklist: {
    title: "What makes your company special as an employer?",
    items: [
      "Your values and corporate culture",
      "Your particular strengths as an employer",
      "Your career development opportunities",
      "Your working conditions and benefits",
      "Your target groups on the labour market",
    ],
    paragraph: "On this basis, we support you in developing convincing employer communication.",
  },
  support: {
    title: "Our support",
    items: [
      { id: "arbeitgeberprofil", title: "Employer profile", text: "We put into words what distinguishes your company as an employer." },
      { id: "kommunikation", title: "Communication concepts", text: "We help you convey your employer messages clearly and consistently." },
      { id: "stellenanzeigen", title: "Job advertisements", text: "We translate your employer identity into target-group-oriented job advertisements." },
      { id: "kultur", title: "Corporate texts", text: "We support the written presentation of your services, values and career prospects." },
    ],
  },
  understanding: {
    title: "Our understanding of employer branding",
    paragraph:
      "A strong employer brand is not created by big promises, but by credible communication. VOCATIO helps you make your actual strengths visible.",
    buttonLabel: "Improve employer communication",
  },
};
