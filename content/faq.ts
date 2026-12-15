import { Building2, CircleHelp, UserRound, UsersRound } from "lucide-react";
import type { IconRowItem } from "@/components/IconRow";
import type { Locale } from "@/lib/i18n";

const de = {
  seoTitle: "Häufige Fragen zu Personalvermittlung und Bewerbungscoaching | VOCATIO",
  description: "Hier finden Sie Antworten auf die wichtigsten Fragen zu unseren Leistungen.",
  hero: {
    title: "Häufige Fragen",
    subline: "Ihre Fragen – unsere Antworten.",
    intro: "Hier finden Sie Antworten auf die wichtigsten Fragen zu unseren Leistungen.",
    actions: [{ label: "Zu den FAQs", href: "#faqs" }],
    imageSrc: "/images/hero-faq.jpg",
    imageAlt: "Holzklötze mit Fragezeichen",
  },
  iconRow: {
    heading: "Themenbereiche",
    items: [
      { icon: Building2, label: "Unternehmen", href: "#fragen-unternehmen" },
      { icon: UserRound, label: "Bewerber", href: "#fragen-privatpersonen" },
      { icon: UsersRound, label: "Personalvermittlung", href: "#fragen-unternehmen" },
      { icon: CircleHelp, label: "Allgemein", href: "#fragen-privatpersonen" },
    ] satisfies IconRowItem[],
  },
  intro: { title: "Was möchten Sie über VOCATIO wissen?" },
  groups: [
    {
      title: "Fragen von Unternehmen",
      items: [
        { question: "Welche Unternehmen können die Leistungen von VOCATIO nutzen?", answer: "VOCATIO richtet sich an Unternehmen unterschiedlicher Branchen und Größen, die Unterstützung bei Personalgewinnung, Stellenkommunikation oder Employer Branding suchen." },
        { question: "Unterstützt VOCATIO auch bei einzelnen Stellenanzeigen?", answer: "Ja. Sie können auch einzelne Stellenanzeigen erstellen oder bestehende Texte professionell überarbeiten lassen." },
        { question: "Was umfasst die Personalvermittlung?", answer: "Wir unterstützen bei der Definition des Personalbedarfs, der Suche nach geeigneten Kandidaten und der Zusammenführung von Unternehmen und Bewerbern." },
        { question: "Wie läuft eine Zusammenarbeit ab?", answer: "Im ersten Gespräch klären wir Ihren Bedarf. Anschließend stimmen wir die Leistungen und das weitere Vorgehen individuell mit Ihnen ab." },
        { question: "Was kostet eine Zusammenarbeit?", answer: "Die Kosten richten sich nach dem jeweiligen Leistungsumfang. Sie erhalten ein individuelles Angebot." },
      ],
    },
    {
      title: "Fragen von Privatpersonen",
      items: [
        { question: "Kann ich meinen vorhandenen Lebenslauf optimieren lassen?", answer: "Ja. Wir können bestehende Lebensläufe überprüfen, sprachlich verbessern und professionell strukturieren." },
        { question: "Erstellt VOCATIO auch komplette Bewerbungsunterlagen?", answer: "Ja. Je nach Bedarf unterstützen wir bei Lebenslauf, Anschreiben und der gesamten Bewerbungspräsentation." },
        { question: "Kann ich auch ohne konkretes Stellenangebot ein Coaching buchen?", answer: "Ja. Auch bei einer allgemeinen beruflichen Neuorientierung oder der Entwicklung einer Bewerbungsstrategie können wir gemeinsam arbeiten." },
        { question: "Ist das Coaching individuell?", answer: "Ja. Die Inhalte orientieren sich an Ihrer persönlichen Ausgangssituation und Ihren beruflichen Zielen." },
        { question: "Wie kann ich Kontakt aufnehmen?", answer: "Sie können uns über das Kontaktformular oder per E-Mail kontaktieren." },
      ],
    },
  ],
  cta: {
    claim: "Noch Fragen? Wir beantworten Ihr Anliegen gerne persönlich.",
    buttonLabel: "Kontakt aufnehmen",
  },
};

const en: typeof de = {
  seoTitle: "Frequently Asked Questions about Recruitment and Application Coaching | VOCATIO",
  description: "Here you will find answers to the most important questions about our services.",
  hero: {
    title: "Frequently asked questions",
    subline: "Your questions – our answers.",
    intro: "Here you will find answers to the most important questions about our services.",
    actions: [{ label: "Go to the FAQs", href: "#faqs" }],
    imageSrc: "/images/hero-faq.jpg",
    imageAlt: "Wooden blocks with question marks",
  },
  iconRow: {
    heading: "Topics",
    items: [
      { icon: Building2, label: "Companies", href: "#fragen-unternehmen" },
      { icon: UserRound, label: "Applicants", href: "#fragen-privatpersonen" },
      { icon: UsersRound, label: "Recruitment", href: "#fragen-unternehmen" },
      { icon: CircleHelp, label: "General", href: "#fragen-privatpersonen" },
    ],
  },
  intro: { title: "What would you like to know about VOCATIO?" },
  groups: [
    {
      title: "Questions from companies",
      items: [
        { question: "Which companies can use VOCATIO's services?", answer: "VOCATIO is aimed at companies of different sectors and sizes that are looking for support with recruitment, job communication or employer branding." },
        { question: "Does VOCATIO also help with individual job advertisements?", answer: "Yes. You can also have individual job advertisements created or existing texts professionally revised." },
        { question: "What does recruitment include?", answer: "We support you in defining your staffing needs, searching for suitable candidates and bringing companies and applicants together." },
        { question: "How does a collaboration work?", answer: "In the first conversation, we clarify your needs. We then agree on the services and the further procedure with you individually." },
        { question: "What does a collaboration cost?", answer: "The costs depend on the respective scope of services. You will receive an individual quote." },
      ],
    },
    {
      title: "Questions from individuals",
      items: [
        { question: "Can I have my existing CV optimised?", answer: "Yes. We can review existing CVs, improve their language and structure them professionally." },
        { question: "Does VOCATIO also create complete application documents?", answer: "Yes. Depending on your needs, we support you with your CV, cover letter and the entire application presentation." },
        { question: "Can I book coaching even without a specific job offer?", answer: "Yes. We can also work together on a general professional reorientation or on developing an application strategy." },
        { question: "Is the coaching individual?", answer: "Yes. The content is based on your personal starting situation and your professional goals." },
        { question: "How can I get in touch?", answer: "You can contact us via the contact form or by email." },
      ],
    },
  ],
  cta: {
    claim: "Any further questions? We will be happy to answer your enquiry personally.",
    buttonLabel: "Get in touch",
  },
};

export const faq: Record<Locale, typeof de> = { de, en };
