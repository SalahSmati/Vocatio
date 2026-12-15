import { Compass, MessageCircle, Target } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "Individual Application Coaching and Career Coaching | VOCATIO",
  description:
    "It is not always clear which career path is the right one. Sometimes the right application strategy is missing.",
  hero: {
    title: "Application and career coaching",
    subline: "Gain clarity. Seize opportunities.",
    intro: "We accompany you in your professional development – individually and personally.",
    actions: [{ label: "Request coaching now", href: "#bewerbungscoaching" }],
    imageSrc: "/images/hero-coaching.jpg",
    imageAlt: "Figures climbing steps made of wooden blocks",
  },
  iconRow: {
    heading: "Our focus areas",
    items: [
      { icon: Target, label: "Application strategy", href: "#bewerbungscoaching" },
      { icon: MessageCircle, label: "Job interview", href: "#bewerbungscoaching" },
      { icon: Compass, label: "Career planning", href: "#karrierecoaching" },
    ],
  },
  intro: {
    title: "Gain clarity. Recognise potential. Seize opportunities.",
    paragraphs: [
      "It is not always clear which career path is the right one. Sometimes the right application strategy is missing. Sometimes there is uncertainty about one's own professional direction or about how to come across in the application process.",
      "VOCATIO offers you individual support.",
    ],
  },
  bewerbung: {
    id: "bewerbungscoaching",
    title: "Application coaching",
    intro: "Together we work on:",
    items: [
      "Your personal application strategy",
      "Selecting suitable job offers",
      "Presenting your professional skills",
      "Preparing for job interviews",
      "Typical questions in the application process",
      "Your professional appearance",
    ],
  },
  karriere: {
    id: "karrierecoaching",
    title: "Career coaching",
    intro: "Would you like to reorient yourself professionally? Together we look at:",
    items: [
      "Your previous professional experience",
      "Your interests and abilities",
      "Your personal expectations",
      "Possible career development paths",
      "Your next concrete steps",
    ],
  },
  paedagogik: {
    title: "Educational expertise as a foundation",
    paragraph:
      "Through my studies in business education and my practical teaching experience, I bring a particular understanding of learning and development processes. My aim is to convey content clearly, to take individual circumstances into account and to accompany people in their further development.",
  },
  cooperation: {
    title: "Our cooperation",
    paragraph:
      "The focus is on you and your professional situation. We do not develop one-size-fits-all solutions, but are guided by your personal goals.",
    buttonLabel: "Request a coaching session",
  },
};
