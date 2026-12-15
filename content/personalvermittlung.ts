import { UserCheck, UserRoundSearch, Users, BadgeCheck, Handshake } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
  seoTitle: "Personalvermittlung für Fachkräfte und Unternehmen | VOCATIO",
  description: "Die Besetzung einer offenen Position ist eine wichtige unternehmerische Entscheidung.",
  hero: {
    title: "Personalvermittlung",
    subline: "Die richtigen Menschen für die richtigen Aufgaben.",
    intro: "Wir bringen Unternehmen und qualifizierte Fachkräfte zusammen.",
    actions: [{ label: "Mehr erfahren", href: "#prozess" }],
    imageSrc: "/images/hero-personalvermittlung.jpg",
    imageAlt: "Nahaufnahme eines Händedrucks",
  },
  iconRow: {
    heading: "Unser Vermittlungsprozess",
    items: [
      { icon: UserRoundSearch, label: "Bedarf verstehen", href: "#schritt-1" },
      { icon: Users, label: "Kandidaten finden", href: "#schritt-2" },
      { icon: BadgeCheck, label: "Qualifikation prüfen", href: "#schritt-3" },
      { icon: UserCheck, label: "Vermitteln", href: "#schritt-4" },
      { icon: Handshake, label: "Erfolgreich besetzen", href: "#schritt-5" },
    ] satisfies IconRowItem[],
  },
  intro: {
    title: "Die richtigen Menschen für die richtigen Aufgaben.",
    paragraphs: [
      "Die Besetzung einer offenen Position ist eine wichtige unternehmerische Entscheidung.",
      "Neben fachlichen Qualifikationen spielen Berufserfahrung, Motivation, persönliche Vorstellungen und die Anforderungen des Unternehmens eine entscheidende Rolle.",
      "VOCATIO unterstützt Unternehmen dabei, geeignete Kandidaten zu finden und berufliche Perspektiven mit betrieblichen Anforderungen zusammenzuführen.",
    ],
  },
  process: {
    title: "Unser Vermittlungsprozess",
    steps: [
      { title: "1. Bedarf verstehen", text: "Wir besprechen Ihre offene Position, Ihre Erwartungen und die fachlichen sowie persönlichen Anforderungen." },
      { title: "2. Kandidaten identifizieren", text: "Auf Basis des Anforderungsprofils unterstützen wir die Suche nach geeigneten Bewerbern." },
      { title: "3. Qualifikationen und Passung betrachten", text: "Wir betrachten die beruflichen Erfahrungen, Kompetenzen und Vorstellungen der Kandidaten im Verhältnis zur ausgeschriebenen Position." },
      { title: "4. Zusammenführen", text: "Wir bringen Unternehmen und geeignete Bewerber miteinander in Kontakt und begleiten den weiteren Auswahlprozess." },
      { title: "5. Erfolgreich besetzen", text: "Unser Ziel ist eine Personalentscheidung, die sowohl für das Unternehmen als auch für den Bewerber eine passende Perspektive bietet." },
    ],
  },
  distinction: {
    title: "Was uns auszeichnet",
    paragraphs: [
      "Ich kenne die Personaldienstleistung aus praktischer Verantwortung. Von August 2016 bis Februar 2019 war ich als Abteilungsleiter bei der Kuhn GmbH Personalmanagement tätig. Zu meinen Aufgaben gehörten unter anderem Kundenakquise, Kundenbetreuung, Mitarbeiterbewerbung und -auswahl, Personalführung, Personaleinsatzplanung und Organisation.",
      "Diese Erfahrungen bilden eine wichtige Grundlage für das Verständnis betrieblicher Personalentscheidungen.",
    ],
  },
  companies: {
    title: "Für welche Unternehmen?",
    paragraph:
      "Wir richten uns an Unternehmen, die qualifizierte Mitarbeiter suchen und Wert auf eine persönliche, strukturierte Zusammenarbeit legen.",
    claim: "Sie möchten eine Position besetzen?",
    buttonLabel: "Personalbedarf besprechen",
  },
};

const en: typeof de = {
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

export const personalvermittlung: Record<Locale, typeof de> = { de, en };
