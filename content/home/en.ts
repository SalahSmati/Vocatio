import { Briefcase, UserRound, Workflow } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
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
    imageAlt: "Portrait of Michael Franke, founder of VOCATIO",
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
