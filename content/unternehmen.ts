import { Briefcase, Building2, PenLine, UsersRound } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
  seoTitle: "Personalgewinnung & Unternehmenskommunikation für Unternehmen | VOCATIO",
  description: "Der Erfolg eines Unternehmens hängt wesentlich von seinen Mitarbeitern und seiner Kommunikation ab.",
  hero: {
    title: "Für Unternehmen",
    subline: "Starke Kommunikation. Passende Fachkräfte.",
    intro: "Wir unterstützen Sie bei der Personalgewinnung, Employer Branding und Unternehmenskommunikation.",
    actions: [{ label: "Unsere Leistungen", href: "#leistungen" }],
    imageSrc: "/images/hero-unternehmen.jpg",
    imageAlt: "Zwei Kollegen im Gespräch an einem Büroarbeitsplatz",
  },
  iconRow: {
    heading: "Unsere Leistungen für Unternehmen",
    items: [
      { icon: PenLine, label: "Stellenanzeigen", href: "/stellenanzeigen" },
      { icon: Building2, label: "Employer Branding", href: "/employer-branding" },
      { icon: UsersRound, label: "Personalvermittlung", href: "/personalvermittlung" },
      { icon: Briefcase, label: "Unternehmenskommunikation", href: "/stellenanzeigen" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Starke Kommunikation. Passende Fachkräfte.",
    paragraphs: [
      "Der Erfolg eines Unternehmens hängt wesentlich von seinen Mitarbeitern und seiner Kommunikation ab.",
      "Doch geeignete Fachkräfte zu finden, offene Stellen überzeugend zu präsentieren und die eigene Arbeitgebermarke zu stärken, stellt viele Unternehmen vor Herausforderungen.",
      "VOCATIO unterstützt Sie dabei, Ihre Arbeitgeberkommunikation professionell auszurichten und passende Mitarbeiter zu gewinnen.",
    ],
  },
  services: {
    title: "Unsere Leistungen für Unternehmen",
    items: [
      { title: "Stellenanzeigen und Stellenkommunikation", text: "Wir erstellen professionelle und zielgruppenorientierte Stellenanzeigen, die Aufgaben, Anforderungen und Arbeitgeber überzeugend darstellen." },
      { title: "Employer Branding", text: "Wir unterstützen Sie dabei, Ihre Arbeitgeberidentität sprachlich und kommunikativ herauszuarbeiten. So können Sie Ihre Stärken als Arbeitgeber sichtbar machen." },
      { title: "Personalvermittlung", text: "Wir unterstützen Sie bei der Suche nach geeigneten Fachkräften und bringen Unternehmensanforderungen und Bewerberprofile zusammen." },
      { title: "Unternehmenskommunikation", text: "Wir erstellen und optimieren Texte für Ihre externe und interne Kommunikation – professionell, verständlich und adressatengerecht." },
    ],
  },
  why: {
    title: "Warum VOCATIO?",
    paragraphs: [
      "Wir betrachten Personalgewinnung nicht isoliert.",
      "Eine gute Stellenanzeige ist mehr als eine Auflistung von Anforderungen. Sie muss die richtige Zielgruppe ansprechen und gleichzeitig ein realistisches Bild des Unternehmens vermitteln.",
      "Eine erfolgreiche Personalvermittlung beginnt nicht erst beim Vorstellungsgespräch. Sie beginnt mit dem Verständnis für die tatsächlichen Anforderungen einer Position.",
      "Durch meine Verbindung aus Wirtschaftswissenschaften, Personalmanagement und Wirtschaftspädagogik bringe ich unterschiedliche Perspektiven in diese Arbeit ein.",
    ],
  },
  goal: {
    title: "Unser Ziel",
    paragraph:
      "Wir möchten Sie dabei unterstützen, Ihre Arbeitgeberkommunikation zu verbessern, geeignete Bewerber anzusprechen und langfristig erfolgreiche Personalentscheidungen zu treffen.",
    claim: "Sie suchen Unterstützung bei der Personalgewinnung oder Unternehmenskommunikation?",
    buttonLabel: "Jetzt unverbindlich Kontakt aufnehmen",
  },
};

const en: typeof de = {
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

export const unternehmen: Record<Locale, typeof de> = { de, en };
