import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";
import { placeholders } from "@/content/site";

const de = {
  seoTitle: "Kontakt zu VOCATIO – Michael Franke",
  description:
    "Ob Sie als Unternehmen Unterstützung bei der Personalgewinnung suchen oder als Privatperson Ihre beruflichen Möglichkeiten verbessern möchten – ich freue mich auf Ihre Nachricht.",
  hero: {
    title: "Kontakt",
    subline: "Sprechen wir darüber!",
    intro: "Ob Unternehmen oder Privatperson – nehmen Sie gerne Kontakt mit uns auf.",
    actions: [{ label: "Kontaktformular", href: "#kontaktformular" }],
    imageSrc: "/images/hero-kontakt.jpg",
    imageAlt: "Offener Laptop auf einem Schreibtisch mit Pflanze",
  },
  iconRow: {
    heading: "Unsere Kontaktmöglichkeiten",
    items: [
      { icon: Mail, label: "E-Mail", href: "#direkt" },
      { icon: Phone, label: "Telefon", href: "#direkt" },
      { icon: MapPin, label: "Anschrift", href: "#direkt" },
      { icon: AtSign, label: "Kontaktformular", href: "#kontaktformular" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Sprechen wir darüber!",
    paragraphs: [
      "Ob Sie als Unternehmen Unterstützung bei der Personalgewinnung suchen oder als Privatperson Ihre beruflichen Möglichkeiten verbessern möchten – ich freue mich auf Ihre Nachricht.",
    ],
  },
  audiences: {
    title: "Für Unternehmen",
    companies:
      "Sie suchen qualifizierte Mitarbeiter, möchten Ihre Stellenanzeigen optimieren oder Ihre Arbeitgeberkommunikation verbessern? Lassen Sie uns über Ihren Bedarf sprechen.",
    privateTitle: "Für Privatpersonen",
    private:
      "Sie wünschen sich professionelle Bewerbungsunterlagen oder Unterstützung bei Ihrer beruflichen Entwicklung? Ich begleite Sie gerne.",
  },
  form: {
    title: "Kontaktformular – Ihre Angaben",
    buttonLabel: "Nachricht senden",
  },
  direct: {
    title: "Direkte Kontaktmöglichkeiten",
    lines: ["Michael Franke", "VOCATIO"],
    emailLabel: "E-Mail",
    email: placeholders.de.emailEintragen,
    phoneLabel: "Telefon",
    phone: placeholders.de.telefonEintragen,
    addressLabel: "Anschrift",
    address: placeholders.de.geschaeftsanschrift,
    claim: "Ich freue mich auf Ihre Nachricht!",
  },
};

const en: typeof de = {
  seoTitle: "Contact VOCATIO – Michael Franke",
  description:
    "Whether you are a company looking for support with recruitment or an individual wanting to improve your career opportunities – I look forward to your message.",
  hero: {
    title: "Contact",
    subline: "Let's talk about it!",
    intro: "Whether company or individual – feel free to get in touch with us.",
    actions: [{ label: "Contact form", href: "#kontaktformular" }],
    imageSrc: "/images/hero-kontakt.jpg",
    imageAlt: "Open laptop on a desk with a plant",
  },
  iconRow: {
    heading: "How to reach us",
    items: [
      { icon: Mail, label: "Email", href: "#direkt" },
      { icon: Phone, label: "Phone", href: "#direkt" },
      { icon: MapPin, label: "Address", href: "#direkt" },
      { icon: AtSign, label: "Contact form", href: "#kontaktformular" },
    ],
  },
  intro: {
    title: "Let's talk about it!",
    paragraphs: [
      "Whether you are a company looking for support with recruitment or an individual wanting to improve your career opportunities – I look forward to your message.",
    ],
  },
  audiences: {
    title: "For companies",
    companies:
      "Are you looking for qualified employees, would you like to optimise your job advertisements or improve your employer communication? Let's talk about your needs.",
    privateTitle: "For individuals",
    private:
      "Would you like professional application documents or support with your professional development? I will be happy to accompany you.",
  },
  form: {
    title: "Contact form – your details",
    buttonLabel: "Send message",
  },
  direct: {
    title: "Direct contact options",
    lines: ["Michael Franke", "VOCATIO"],
    emailLabel: "Email",
    email: placeholders.en.emailEintragen,
    phoneLabel: "Phone",
    phone: placeholders.en.telefonEintragen,
    addressLabel: "Address",
    address: placeholders.en.geschaeftsanschrift,
    claim: "I look forward to your message!",
  },
};

export const kontakt: Record<Locale, typeof de> = { de, en };
