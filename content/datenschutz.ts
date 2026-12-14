import { placeholders } from "@/content/site";

export type DatenschutzSection = {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  afterParagraphs?: readonly string[];
  lines?: readonly string[];
  placeholder?: string;
};

export const datenschutz: {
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
} = {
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
    {
      title: "1. Verantwortlicher",
      lines: ["VOCATIO", "Michael Franke", placeholders.anschrift, placeholders.email],
    },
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
      placeholder: placeholders.datenschutzDienste,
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
        `Stand: ${placeholders.datum}`,
      ],
    },
  ],
};
