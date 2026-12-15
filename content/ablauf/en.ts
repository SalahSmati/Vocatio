import { CheckCircle, MessageCircle, PenLine, Sparkles } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "How VOCATIO Works – Personal, Structured and Goal-Oriented",
  description:
    "Whether company or individual: every collaboration begins with an understanding of the respective starting situation.",
  hero: {
    title: "How we work",
    subline: "Structured. Personal. Goal-oriented.",
    intro: "From the first consultation to success – with a clear process.",
    actions: [{ label: "Our process", href: "#ablauf" }],
    imageSrc: "/images/hero-ablauf.jpg",
    imageAlt: "Hands writing in a notebook on a desk",
  },
  iconRow: {
    heading: "The process at a glance",
    items: [
      { icon: MessageCircle, label: "Consultation", href: "#unternehmen" },
      { icon: PenLine, label: "Concept", href: "#unternehmen" },
      { icon: Sparkles, label: "Implementation", href: "#unternehmen" },
      { icon: CheckCircle, label: "Success", href: "#unternehmen" },
    ],
  },
  intro: {
    title: "Good results begin with a good conversation.",
    paragraphs: [
      "Whether company or individual: every collaboration begins with an understanding of the respective starting situation.",
    ],
  },
  tracks: {
    unternehmen: {
      id: "unternehmen",
      title: "For companies",
      steps: [
        { title: "1. Personal initial consultation", text: "We get to know your company and discuss your requirements." },
        { title: "2. Needs and objectives", text: "Together we define what support is needed – for example with a job advertisement, employer communication or recruitment." },
        { title: "3. Individual implementation", text: "We develop a suitable solution based on your requirements." },
        { title: "4. Coordination", text: "We discuss the results and take your feedback into account." },
        { title: "5. Completion and further cooperation", text: "If required, we remain your contact for further projects." },
      ],
    },
    privatpersonen: {
      id: "privatpersonen",
      title: "For individuals",
      steps: [
        { title: "1. Getting to know each other", text: "We talk about your professional situation and your goals." },
        { title: "2. Analysis", text: "We look at your previous experience, qualifications and individual challenges." },
        { title: "3. Individual support", text: "We work on your application documents or your professional orientation." },
        { title: "4. Optimisation", text: "We agree on the results together and make any necessary adjustments." },
        { title: "5. Next steps", text: "You receive a clear basis for your further career path." },
      ],
    },
  },
  principles: {
    title: "Our principles",
    items: [
      "Personal communication",
      "Individual solutions",
      "Reliable coordination",
      "Clear advice",
      "Professional implementation",
    ],
    claim: "VOCATIO – Creating perspectives together.",
  },
};
