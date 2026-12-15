import { Building2, CircleHelp, UserRound, UsersRound } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "Frequently Asked Questions about Recruitment and Application Coaching | VOCATIO",
  description: "Here you will find answers to the most important questions about our services.",
  hero: {
    title: "Frequently asked questions",
    subline: "Your questions – our answers.",
    intro: "Here you will find answers to the most important questions about our services.",
    actions: [{ label: "Go to the FAQs", href: "#faqs" }],
    imageSrc: "/images/hero-faq.jpg",
    imageAlt: "Wooden blocks with question marks",
  },
  iconRow: {
    heading: "Topics",
    items: [
      { icon: Building2, label: "Companies", href: "#fragen-unternehmen" },
      { icon: UserRound, label: "Applicants", href: "#fragen-privatpersonen" },
      { icon: UsersRound, label: "Recruitment", href: "#fragen-unternehmen" },
      { icon: CircleHelp, label: "General", href: "#fragen-privatpersonen" },
    ],
  },
  intro: { title: "What would you like to know about VOCATIO?" },
  groups: [
    {
      title: "Questions from companies",
      items: [
        { question: "Which companies can use VOCATIO's services?", answer: "VOCATIO is aimed at companies of different sectors and sizes that are looking for support with recruitment, job communication or employer branding." },
        { question: "Does VOCATIO also help with individual job advertisements?", answer: "Yes. You can also have individual job advertisements created or existing texts professionally revised." },
        { question: "What does recruitment include?", answer: "We support you in defining your staffing needs, searching for suitable candidates and bringing companies and applicants together." },
        { question: "How does a collaboration work?", answer: "In the first conversation, we clarify your needs. We then agree on the services and the further procedure with you individually." },
        { question: "What does a collaboration cost?", answer: "The costs depend on the respective scope of services. You will receive an individual quote." },
      ],
    },
    {
      title: "Questions from individuals",
      items: [
        { question: "Can I have my existing CV optimised?", answer: "Yes. We can review existing CVs, improve their language and structure them professionally." },
        { question: "Does VOCATIO also create complete application documents?", answer: "Yes. Depending on your needs, we support you with your CV, cover letter and the entire application presentation." },
        { question: "Can I book coaching even without a specific job offer?", answer: "Yes. We can also work together on a general professional reorientation or on developing an application strategy." },
        { question: "Is the coaching individual?", answer: "Yes. The content is based on your personal starting situation and your professional goals." },
        { question: "How can I get in touch?", answer: "You can contact us via the contact form or by email." },
      ],
    },
  ],
  cta: {
    claim: "Any further questions? We will be happy to answer your enquiry personally.",
    buttonLabel: "Get in touch",
  },
};
