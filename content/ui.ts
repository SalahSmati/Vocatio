import type { Locale } from "@/lib/i18n";

const de = {
  skipLink: "Zum Inhalt springen",
  mainNav: "Hauptnavigation",
  mobileNav: "Mobile Navigation",
  openMenu: "Menü öffnen",
  closeMenu: "Menü schließen",
  homeLogo: "VOCATIO Startseite",
  contact: "Kontakt",
  languageSwitch: "Sprache wählen",
  placeholderTitle: "Platzhalter – vor Veröffentlichung durch echte Angabe ersetzen",
  form: {
    name: "Vor- und Nachname *",
    company: "Unternehmen (optional)",
    email: "E-Mail-Adresse *",
    phone: "Telefonnummer (optional)",
    interest: "Ich interessiere mich für *",
    message: "Ihre Nachricht *",
    privacyBefore: "Ich habe die ",
    privacyLink: "Datenschutzerklärung",
    privacyAfter: " zur Kenntnis genommen.",
    sending: "Wird gesendet …",
  },
  notFound: {
    title: "Seite nicht gefunden",
    text: "Die gesuchte Seite ist nicht verfügbar. Bitte nutzen Sie die Navigation oder kehren Sie zur Startseite zurück.",
    button: "Zur Startseite",
  },
};

export const ui: Record<Locale, typeof de> = {
  de,
  en: {
    skipLink: "Skip to content",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeLogo: "VOCATIO home page",
    contact: "Contact",
    languageSwitch: "Choose language",
    placeholderTitle: "Placeholder – replace with real information before publication",
    form: {
      name: "First and last name *",
      company: "Company (optional)",
      email: "Email address *",
      phone: "Phone number (optional)",
      interest: "I am interested in *",
      message: "Your message *",
      privacyBefore: "I have read the ",
      privacyLink: "privacy policy",
      privacyAfter: ".",
      sending: "Sending …",
    },
    notFound: {
      title: "Page not found",
      text: "The page you are looking for is not available. Please use the navigation or return to the home page.",
      button: "Back to home page",
    },
  },
};
