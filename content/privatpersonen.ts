import { FileText, GraduationCap, Sparkles } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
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
      { title: "Bewerbungsunterlagen", text: "Wir erstellen und optimieren professionelle Lebensläufe und Anschreiben, die Ihre Qualifikationen und persönlichen Stärken verständlich präsentieren." },
      { title: "Bewerbungscoaching", text: "Wir unterstützen Sie dabei, Ihre beruflichen Kompetenzen zu erkennen, Ihre Bewerbungsstrategie zu entwickeln und sich überzeugend zu präsentieren." },
      { title: "Karrierecoaching", text: "Sie möchten sich beruflich verändern, neue Perspektiven entwickeln oder Ihre nächsten Schritte planen? Wir begleiten Sie bei der Reflexion Ihrer beruflichen Möglichkeiten." },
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
};

const en: typeof de = {
  seoTitle: "Application Documents and Career Coaching | VOCATIO",
  description:
    "An application is more than a CV and a cover letter. It is the opportunity to present your own personality, professional experience and skills convincingly.",
  hero: {
    title: "For individuals",
    subline: "Your next career step starts here.",
    intro: "We support you with professional application documents and career coaching.",
    actions: [{ label: "Our offers", href: "#angebote" }],
    imageSrc: "/images/hero-privatpersonen.jpg",
    imageAlt: "Smiling young woman looking upwards",
  },
  iconRow: {
    heading: "Our services for applicants",
    items: [
      { icon: FileText, label: "Application documents", href: "/bewerbungsunterlagen" },
      { icon: Sparkles, label: "Application coaching", href: "/coaching" },
      { icon: GraduationCap, label: "Career coaching", href: "/coaching" },
    ],
  },
  intro: {
    title: "Your professional future begins with a convincing presentation.",
    paragraphs: [
      "An application is more than a CV and a cover letter. It is the opportunity to present your own personality, professional experience and skills convincingly.",
      "VOCATIO accompanies you on your career path – from your first application to a professional reorientation.",
    ],
  },
  services: {
    title: "Our offers",
    items: [
      { title: "Application documents", text: "We create and optimise professional CVs and cover letters that present your qualifications and personal strengths clearly." },
      { title: "Application coaching", text: "We help you recognise your professional skills, develop your application strategy and present yourself convincingly." },
      { title: "Career coaching", text: "Would you like to change careers, develop new perspectives or plan your next steps? We accompany you in reflecting on your professional options." },
    ],
  },
  target: {
    title: "Who is our offer suitable for?",
    items: [
      "Career starters",
      "Trainees and graduates",
      "Experienced professionals",
      "People in phases of professional change",
      "People returning to work",
      "Applicants wishing to reorient themselves professionally",
    ],
  },
  philosophy: {
    title: "Our philosophy",
    paragraph:
      "Every person brings individual experience, abilities and potential. Our aim is to make these visible and to develop a convincing professional perspective together.",
    claim: "Your abilities deserve a convincing presentation.",
    buttonLabel: "Request individual advice",
  },
};

export const privatpersonen: Record<Locale, typeof de> = { de, en };
