import { Briefcase, Building2, PenLine, UsersRound } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "Recruitment & Corporate Communication for Companies | VOCATIO",
  description: "A company's success depends largely on its employees and its communication.",
  hero: {
    title: "For companies",
    subline: "Strong communication. The right specialists.",
    intro: "We support you with recruitment, employer branding and corporate communication.",
    actions: [{ label: "Our services", href: "#leistungen" }],
    imageSrc: "/images/hero-unternehmen.jpg",
    imageAlt: "Two colleagues talking at an office desk",
  },
  iconRow: {
    heading: "Our services for companies",
    items: [
      { icon: PenLine, label: "Job advertisements", href: "/stellenanzeigen" },
      { icon: Building2, label: "Employer branding", href: "/employer-branding" },
      { icon: UsersRound, label: "Recruitment", href: "/personalvermittlung" },
      { icon: Briefcase, label: "Corporate communication", href: "/stellenanzeigen" },
    ],
  },
  intro: {
    title: "Strong communication. The right specialists.",
    paragraphs: [
      "A company's success depends largely on its employees and its communication.",
      "Yet finding suitable specialists, presenting open positions convincingly and strengthening one's own employer brand poses challenges for many companies.",
      "VOCATIO supports you in aligning your employer communication professionally and in attracting the right employees.",
    ],
  },
  services: {
    title: "Our services for companies",
    items: [
      { title: "Job advertisements and job communication", text: "We create professional, target-group-oriented job advertisements that present tasks, requirements and employers convincingly." },
      { title: "Employer branding", text: "We help you to work out your employer identity in language and communication. This allows you to make your strengths as an employer visible." },
      { title: "Recruitment", text: "We support you in the search for suitable specialists and bring together company requirements and applicant profiles." },
      { title: "Corporate communication", text: "We create and optimise texts for your external and internal communication – professional, clear and tailored to the audience." },
    ],
  },
  why: {
    title: "Why VOCATIO?",
    paragraphs: [
      "We do not view recruitment in isolation.",
      "A good job advertisement is more than a list of requirements. It has to address the right target group and at the same time convey a realistic picture of the company.",
      "Successful recruitment does not begin with the job interview. It begins with an understanding of the actual requirements of a position.",
      "Through my combination of economics, human resource management and business education, I bring different perspectives to this work.",
    ],
  },
  goal: {
    title: "Our goal",
    paragraph:
      "We want to help you improve your employer communication, address suitable applicants and make successful staffing decisions in the long term.",
    claim: "Are you looking for support with recruitment or corporate communication?",
    buttonLabel: "Get in touch now – without obligation",
  },
};
