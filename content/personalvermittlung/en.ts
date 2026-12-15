import { UserCheck, UserRoundSearch, Users, BadgeCheck, Handshake } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
  seoTitle: "Recruitment for Specialists and Companies | VOCATIO",
  description: "Filling an open position is an important business decision.",
  hero: {
    title: "Recruitment",
    subline: "The right people for the right tasks.",
    intro: "We bring companies and qualified specialists together.",
    actions: [{ label: "Learn more", href: "#prozess" }],
    imageSrc: "/images/hero-personalvermittlung.jpg",
    imageAlt: "Close-up of a handshake",
  },
  iconRow: {
    heading: "Our recruitment process",
    items: [
      { icon: UserRoundSearch, label: "Understand needs", href: "#schritt-1" },
      { icon: Users, label: "Find candidates", href: "#schritt-2" },
      { icon: BadgeCheck, label: "Check qualifications", href: "#schritt-3" },
      { icon: UserCheck, label: "Place", href: "#schritt-4" },
      { icon: Handshake, label: "Fill successfully", href: "#schritt-5" },
    ],
  },
  intro: {
    title: "The right people for the right tasks.",
    paragraphs: [
      "Filling an open position is an important business decision.",
      "In addition to professional qualifications, work experience, motivation, personal expectations and the requirements of the company play a decisive role.",
      "VOCATIO supports companies in finding suitable candidates and in bringing career prospects together with operational requirements.",
    ],
  },
  process: {
    title: "Our recruitment process",
    steps: [
      { title: "1. Understanding your needs", text: "We discuss your open position, your expectations and the professional and personal requirements." },
      { title: "2. Identifying candidates", text: "Based on the requirements profile, we support the search for suitable applicants." },
      { title: "3. Assessing qualifications and fit", text: "We look at the candidates' professional experience, skills and expectations in relation to the advertised position." },
      { title: "4. Bringing together", text: "We put companies and suitable applicants in touch with each other and accompany the further selection process." },
      { title: "5. Filling the position successfully", text: "Our goal is a staffing decision that offers a suitable perspective for both the company and the applicant." },
    ],
  },
  distinction: {
    title: "What sets us apart",
    paragraphs: [
      "I know recruitment services from hands-on responsibility. From August 2016 to February 2019, I worked as head of department at Kuhn GmbH Personalmanagement. My tasks included customer acquisition, customer support, employee recruitment and selection, personnel management, staff deployment planning and organisation.",
      "This experience forms an important basis for understanding operational staffing decisions.",
    ],
  },
  companies: {
    title: "For which companies?",
    paragraph:
      "We address companies that are looking for qualified employees and value personal, structured cooperation.",
    claim: "Would you like to fill a position?",
    buttonLabel: "Discuss staffing needs",
  },
};
