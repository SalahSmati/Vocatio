import { FileText, GraduationCap, Sparkles } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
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
