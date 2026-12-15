import { Award, BookOpen, Briefcase, HelpCircle } from "lucide-react";
import type { MichaelFrankeContent } from "./types";

export const en: MichaelFrankeContent = {
  seoTitle: "Michael Franke – Founder and Owner of VOCATIO",
  description:
    "I, Michael Franke, am the person behind VOCATIO. My career combines a foundation in economics, practical experience in human resource management and an academic and professional qualification in business education.",
  hero: {
    title: "Michael Franke",
    subline: "Founder of VOCATIO",
    intro: "Understanding people. Creating perspectives. Experienced. Committed. Personal.",
    actions: [{ label: "More about me", href: "#werdegang" }],
    imageSrc: "/images/hero-michael-franke.jpg",
    imageAlt: "Portrait of Michael Franke, founder of VOCATIO",
  },
  iconRow: {
    heading: "My career in brief",
    items: [
      { icon: BookOpen, label: "Studies", href: "#studium" },
      { icon: Briefcase, label: "Professional experience", href: "#berufserfahrung" },
      { icon: Award, label: "Qualifications", href: "#qualifikationen" },
      { icon: HelpCircle, label: "Why VOCATIO?", href: "#warum-vocatio" },
    ],
  },
  intro: {
    title: "The right people. For your success.",
    paragraphs: [
      "I, Michael Franke, am the person behind VOCATIO. My career combines a foundation in economics, practical experience in human resource management and an academic and professional qualification in business education.",
      "This combination shapes the way I work and forms the foundation of VOCATIO.",
    ],
  },
  career: {
    items: [
      {
        id: "studium",
        title: "My academic background",
        paragraphs: [
          "I completed my studies in economics at Leipzig University in 2016 with a Bachelor of Science. In September 2022, I followed this with a master's degree in business education at the University of Konstanz.",
          "During my studies, I dealt with, among other things, questions of vocational and business education, didactics, educational psychology, economic interrelationships and language skills.",
        ],
      },
      {
        id: "berufserfahrung",
        title: "My practical experience in human resource management",
        paragraphs: [
          "From August 2016 to February 2019, I worked as head of department at Kuhn GmbH Personalmanagement in Ulm.",
          "My areas of responsibility included:",
        ],
        items: [
          "Acquiring and supporting corporate clients",
          "Employee recruitment and applicant selection",
          "Hiring and dismissing employees",
          "Personnel management and organisation",
          "Staff deployment planning and monitoring",
          "Administrative tasks in human resource management",
        ],
        afterItems: [
          "In doing so, I gained practical experience working with companies from industry, the skilled trades and retail.",
        ],
      },
      {
        id: "paedagogik",
        title: "My educational experience",
        paragraphs: [
          "From November 2022 to July 2023, I worked as a teacher at the ProGenius Private Vocational Schools. There I taught German in various commercial school types and courses.",
          "This work added practical experience in imparting knowledge and accompanying learning processes to my economic and HR-related profile.",
        ],
      },
      {
        id: "qualifikationen",
        title: "Further qualifications",
        items: [
          "IHK seminar “Betriebliche Bildungsarbeit mit Auszubildenden” in January 2022 with 20 teaching hours.",
          "Proof of the content requirements of the Trainer Aptitude Ordinance through a state examination on 30 September 2022; exemption from the trainer aptitude examination pursuant to § 6 (3) AEVO.",
        ],
      },
      {
        id: "warum-vocatio",
        title: "Why I founded VOCATIO",
        paragraphs: [
          "In the course of my career, I have come to know different perspectives: the requirements of companies, the importance of suitable employees, the challenges of professional development and the impact of professional communication.",
          "The idea for VOCATIO grew out of these experiences. I want to combine my economic, HR-related and educational skills and offer real added value to companies and individuals alike.",
          "My aim is not only to bring people and companies together, but to truly understand their respective requirements and possibilities.",
        ],
      },
    ],
  },
  signature: {
    claim: "I look forward to talking with you personally.",
    lines: ["Michael Franke", "Founder of VOCATIO"],
  },
};
