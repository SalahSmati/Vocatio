export type NavItem = {
  label: string;
  href: string;
};

export const headerNav: NavItem[] = [
  { label: "Startseite", href: "/" },
  { label: "Unternehmen", href: "/unternehmen" },
  { label: "Privatpersonen", href: "/privatpersonen" },
  { label: "Personalvermittlung", href: "/personalvermittlung" },
  { label: "Über uns", href: "/ueber-uns" },
  { label: "Kontakt", href: "/kontakt" },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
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
];
