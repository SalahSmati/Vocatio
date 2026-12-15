import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";

export const de = {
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
    email: "{emailEintragen}",
    phoneLabel: "Telefon",
    phone: "{telefonEintragen}",
    addressLabel: "Anschrift",
    address: "{geschaeftsanschrift}",
    claim: "Ich freue mich auf Ihre Nachricht!",
  },
};
