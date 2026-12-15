import type { Locale } from "@/lib/i18n";
import { placeholders } from "@/content/site";

export type DatenschutzSection = {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  afterParagraphs?: readonly string[];
  lines?: readonly string[];
  placeholder?: string;
};

type DatenschutzContent = {
  seoTitle: string;
  description: string;
  hero: {
    title: string;
    subline: string;
    intro: string;
    actions: readonly { label: string; href: string }[];
    imageSrc: string;
    imageAlt: string;
  };
  intro: string;
  sections: readonly DatenschutzSection[];
  note?: string;
};

const p = placeholders;

export const datenschutz: Record<Locale, DatenschutzContent> = {
  de: {
    seoTitle: "Datenschutzerklärung | VOCATIO",
    description:
      "Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Mit dieser Datenschutzerklärung informieren wir Sie darüber, welche personenbezogenen Daten beim Besuch unserer Internetseite erhoben und verarbeitet werden.",
    hero: {
      title: "Datenschutzerklärung",
      subline: "Der Schutz Ihrer personenbezogenen Daten ist uns wichtig.",
      intro: "Hier erfahren Sie, welche Daten wir erheben, wie wir sie verwenden und welche Rechte Sie haben.",
      actions: [{ label: "Zur Datenschutzerklärung", href: "#datenschutzerklaerung" }],
      imageSrc: "/images/hero-datenschutz.jpg",
      imageAlt: "Vorhängeschloss auf einer Laptop-Tastatur",
    },
    intro:
      "Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Mit dieser Datenschutzerklärung informieren wir Sie darüber, welche personenbezogenen Daten beim Besuch unserer Internetseite erhoben und verarbeitet werden.",
    sections: [
      { title: "1. Verantwortlicher", lines: ["VOCATIO", "Michael Franke", p.de.anschrift, p.de.email] },
      {
        title: "2. Erhebung und Speicherung personenbezogener Daten",
        paragraphs: [
          "Beim Besuch unserer Internetseite können technisch erforderliche Daten verarbeitet werden. Hierzu gehören beispielsweise:",
        ],
        items: [
          "IP-Adresse",
          "Datum und Uhrzeit des Zugriffs",
          "Aufgerufene Seiten",
          "Browsertyp und Browserversion",
          "Verwendetes Betriebssystem",
          "Referrer-URL",
        ],
        afterParagraphs: [
          "Die Verarbeitung erfolgt, soweit rechtlich zulässig, zur Bereitstellung und technischen Sicherheit unserer Internetseite.",
        ],
      },
      {
        title: "3. Kontaktaufnahme",
        paragraphs: [
          "Wenn Sie uns per E-Mail oder Kontaktformular kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten zur Bearbeitung Ihrer Anfrage. Hierzu können insbesondere Name, E-Mail-Adresse, Telefonnummer und Nachrichteninhalt gehören. Die Verarbeitung erfolgt auf Grundlage der jeweils einschlägigen datenschutzrechtlichen Bestimmungen.",
        ],
      },
      {
        title: "4. Bewerbungsunterlagen",
        paragraphs: [
          "Wenn Sie uns im Rahmen einer Anfrage Bewerbungsunterlagen oder andere personenbezogene Informationen übermitteln, verwenden wir diese ausschließlich zur Bearbeitung Ihres konkreten Anliegens beziehungsweise im vereinbarten Umfang. Eine Weitergabe an Dritte, insbesondere potenzielle Arbeitgeber, erfolgt nur auf einer entsprechenden rechtlichen Grundlage und gegebenenfalls mit Ihrer vorherigen Zustimmung.",
        ],
      },
      {
        title: "5. Weitergabe von Daten",
        paragraphs: [
          "Personenbezogene Daten werden grundsätzlich nicht ohne entsprechende rechtliche Grundlage an Dritte weitergegeben. Eine Weitergabe kann erfolgen, wenn dies zur Erfüllung einer vertraglichen oder vorvertraglichen Verpflichtung erforderlich ist oder eine sonstige gesetzliche Grundlage besteht.",
        ],
      },
      {
        title: "6. Cookies und Tracking-Technologien",
        paragraphs: [
          "Unsere Internetseite kann Cookies oder vergleichbare Technologien einsetzen. Technisch notwendige Technologien werden entsprechend den geltenden gesetzlichen Anforderungen verwendet. Für einwilligungsbedürftige Technologien wird vorab die erforderliche Einwilligung eingeholt.",
        ],
        placeholder: p.de.datenschutzDienste,
      },
      {
        title: "7. Ihre Rechte",
        paragraphs: ["Sie haben im Rahmen der gesetzlichen Voraussetzungen insbesondere folgende Rechte:"],
        items: [
          "Recht auf Auskunft",
          "Recht auf Berichtigung",
          "Recht auf Löschung",
          "Recht auf Einschränkung der Verarbeitung",
          "Recht auf Datenübertragbarkeit",
          "Recht auf Widerspruch",
          "Recht auf Widerruf erteilter Einwilligungen",
          "Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde",
        ],
      },
      {
        title: "8. Speicherdauer",
        paragraphs: [
          "Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Verarbeitungszweck erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.",
        ],
      },
      {
        title: "9. Datensicherheit",
        paragraphs: [
          "Wir treffen angemessene technische und organisatorische Maßnahmen, um personenbezogene Daten vor Verlust, Missbrauch und unberechtigtem Zugriff zu schützen.",
        ],
      },
      {
        title: "10. Aktualität dieser Datenschutzerklärung",
        paragraphs: [
          "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, wenn sich unsere Internetseite, die Datenverarbeitung oder die rechtlichen Anforderungen ändern.",
          `Stand: ${p.de.datum}`,
        ],
      },
    ],
  },
  en: {
    seoTitle: "Privacy Policy | VOCATIO",
    description:
      "The protection of your personal data is important to us. In this privacy policy, we inform you which personal data is collected and processed when you visit our website.",
    hero: {
      title: "Privacy policy",
      subline: "The protection of your personal data is important to us.",
      intro: "Here you can find out what data we collect, how we use it and what rights you have.",
      actions: [{ label: "Go to the privacy policy", href: "#datenschutzerklaerung" }],
      imageSrc: "/images/hero-datenschutz.jpg",
      imageAlt: "Padlock on a laptop keyboard",
    },
    intro:
      "The protection of your personal data is important to us. In this privacy policy, we inform you which personal data is collected and processed when you visit our website.",
    sections: [
      { title: "1. Controller", lines: ["VOCATIO", "Michael Franke", p.en.anschrift, p.en.email] },
      {
        title: "2. Collection and storage of personal data",
        paragraphs: [
          "When you visit our website, technically necessary data may be processed. This includes, for example:",
        ],
        items: [
          "IP address",
          "Date and time of access",
          "Pages visited",
          "Browser type and browser version",
          "Operating system used",
          "Referrer URL",
        ],
        afterParagraphs: [
          "Where legally permissible, processing takes place to provide our website and ensure its technical security.",
        ],
      },
      {
        title: "3. Contacting us",
        paragraphs: [
          "If you contact us by email or via the contact form, we process the data you provide in order to handle your enquiry. This may include in particular your name, email address, phone number and the content of your message. Processing is based on the applicable data protection provisions.",
        ],
      },
      {
        title: "4. Application documents",
        paragraphs: [
          "If you send us application documents or other personal information as part of an enquiry, we use them exclusively to handle your specific request or to the extent agreed. They are only passed on to third parties, in particular potential employers, on an appropriate legal basis and, where applicable, with your prior consent.",
        ],
      },
      {
        title: "5. Disclosure of data",
        paragraphs: [
          "As a rule, personal data is not passed on to third parties without an appropriate legal basis. Data may be disclosed if this is necessary to fulfil a contractual or pre-contractual obligation or if there is another legal basis.",
        ],
      },
      {
        title: "6. Cookies and tracking technologies",
        paragraphs: [
          "Our website may use cookies or comparable technologies. Technically necessary technologies are used in accordance with the applicable legal requirements. For technologies that require consent, the necessary consent is obtained in advance.",
        ],
        placeholder: p.en.datenschutzDienste,
      },
      {
        title: "7. Your rights",
        paragraphs: ["Within the scope of the legal requirements, you have in particular the following rights:"],
        items: [
          "Right of access",
          "Right to rectification",
          "Right to erasure",
          "Right to restriction of processing",
          "Right to data portability",
          "Right to object",
          "Right to withdraw consent given",
          "Right to lodge a complaint with a data protection supervisory authority",
        ],
      },
      {
        title: "8. Storage period",
        paragraphs: [
          "Personal data is only stored for as long as is necessary for the respective processing purpose or as long as statutory retention obligations exist.",
        ],
      },
      {
        title: "9. Data security",
        paragraphs: [
          "We take appropriate technical and organisational measures to protect personal data against loss, misuse and unauthorised access.",
        ],
      },
      {
        title: "10. Updates to this privacy policy",
        paragraphs: [
          "We reserve the right to amend this privacy policy if our website, the data processing or the legal requirements change.",
          `Last updated: ${p.en.datum}`,
        ],
      },
    ],
    note: "This is a translation for information purposes. The German version of the privacy policy is legally binding.",
  },
};
