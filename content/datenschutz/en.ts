import type { DatenschutzContent } from "./types";

export const en: DatenschutzContent = {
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
    { title: "1. Controller", lines: ["VOCATIO", "Michael Franke", "{anschrift}", "{email}"] },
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
      placeholder: "{datenschutzDienste}",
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
        "Last updated: {datum}",
      ],
    },
  ],
  note: "This is a translation for information purposes. The German version of the privacy policy is legally binding.",
};
