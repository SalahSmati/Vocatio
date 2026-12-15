import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import type { de } from "./de";

export const en: typeof de = {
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
    email: "{emailEintragen}",
    phoneLabel: "Phone",
    phone: "{telefonEintragen}",
    addressLabel: "Address",
    address: "{geschaeftsanschrift}",
    claim: "I look forward to your message!",
  },
};
