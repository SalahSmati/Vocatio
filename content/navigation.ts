import type { Locale } from "@/lib/i18n";

export type NavItem = {
  label: string;
  href: string;
};

export type FooterColumn = { title: string; links: NavItem[] };

export const headerNav: Record<Locale, NavItem[]> = {
  de: [
    { label: "Startseite", href: "/" },
    { label: "Unternehmen", href: "/unternehmen" },
    { label: "Privatpersonen", href: "/privatpersonen" },
    { label: "Personalvermittlung", href: "/personalvermittlung" },
    { label: "Über uns", href: "/ueber-uns" },
    { label: "Kontakt", href: "/kontakt" },
  ],
  en: [
    { label: "Home", href: "/" },
    { label: "Companies", href: "/unternehmen" },
    { label: "Individuals", href: "/privatpersonen" },
    { label: "Recruitment", href: "/personalvermittlung" },
    { label: "About us", href: "/ueber-uns" },
    { label: "Contact", href: "/kontakt" },
  ],
};

export const footerColumns: Record<Locale, FooterColumn[]> = {
  de: [
    {
      title: "Unternehmen",
      links: [
        { label: "Unternehmenskommunikation", href: "/stellenanzeigen" },
        { label: "Stellenanzeigen", href: "/stellenanzeigen" },
        { label: "Employer Branding", href: "/employer-branding" },
        { label: "Personalvermittlung", href: "/personalvermittlung" },
      ],
    },
    {
      title: "Privatpersonen",
      links: [
        { label: "Bewerbungsunterlagen", href: "/bewerbungsunterlagen" },
        { label: "Bewerbungscoaching", href: "/coaching" },
        { label: "Karrierecoaching", href: "/coaching" },
      ],
    },
    {
      title: "VOCATIO",
      links: [
        { label: "Über uns", href: "/ueber-uns" },
        { label: "Michael Franke", href: "/michael-franke" },
        { label: "Ablauf", href: "/ablauf" },
        { label: "FAQ", href: "/faq" },
        { label: "Kontakt", href: "/kontakt" },
      ],
    },
    {
      title: "Rechtliches",
      links: [
        { label: "Impressum", href: "/impressum" },
        { label: "Datenschutz", href: "/datenschutz" },
      ],
    },
  ],
  en: [
    {
      title: "Companies",
      links: [
        { label: "Corporate communication", href: "/stellenanzeigen" },
        { label: "Job advertisements", href: "/stellenanzeigen" },
        { label: "Employer branding", href: "/employer-branding" },
        { label: "Recruitment", href: "/personalvermittlung" },
      ],
    },
    {
      title: "Individuals",
      links: [
        { label: "Application documents", href: "/bewerbungsunterlagen" },
        { label: "Application coaching", href: "/coaching" },
        { label: "Career coaching", href: "/coaching" },
      ],
    },
    {
      title: "VOCATIO",
      links: [
        { label: "About us", href: "/ueber-uns" },
        { label: "Michael Franke", href: "/michael-franke" },
        { label: "Our process", href: "/ablauf" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/kontakt" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Legal notice", href: "/impressum" },
        { label: "Privacy", href: "/datenschutz" },
      ],
    },
  ],
};
