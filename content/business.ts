import type { Locale } from "@/lib/i18n";

type Localized = Record<Locale, string>;

/**
 * Owner data for Kontakt, Impressum and Datenschutz – the only file to edit before go-live.
 * An empty value keeps the visibly marked placeholder from the brief; a filled value replaces it
 * on every page in both languages. Field guide: docs/HANDOVER.md.
 */
export const business: {
  street: string;
  postcodeCity: string;
  email: string;
  phone: string;
  legalForm: string;
  vatId: string;
  consumerDispute: Localized;
  privacyServices: Localized;
  privacyDate: Localized;
} = {
  /** Straße und Hausnummer */
  street: "",
  /** Postleitzahl und Ort */
  postcodeCity: "",
  /** Öffentliche E-Mail-Adresse (wird als mailto-Link angezeigt) */
  email: "",
  /** Telefonnummer, z. B. im Format +49 … (wird als tel-Link angezeigt) */
  phone: "",
  /** Rechtsform, z. B. Einzelunternehmen */
  legalForm: "",
  /** Umsatzsteuer-Identifikationsnummer, falls vorhanden */
  vatId: "",
  /** Angaben zur Verbraucherstreitbeilegung (nach rechtlicher Prüfung) */
  consumerDispute: { de: "", en: "" },
  /** Tatsächlich eingesetzte Dienste und Technologien (nach rechtlicher Prüfung) */
  privacyServices: {
    de: "Diese Website setzt keine Cookies und keine vergleichbaren Speichertechnologien (z. B. Local Storage) ein und verwendet keine Analyse-, Tracking- oder Werbedienste. Die Schriftarten Montserrat und Inter werden von unserem eigenen Server ausgeliefert; beim Aufruf der Website wird keine Verbindung zu Google Fonts oder anderen Drittanbietern hergestellt. Externe Inhalte wie Karten, Videos oder Social-Media-Plugins sind nicht eingebunden. Die Sprachauswahl (Deutsch/Englisch) erfolgt anhand der Spracheinstellung Ihres Browsers, ohne dass dabei Daten gespeichert werden. Anfragen über das Kontaktformular werden verschlüsselt (SMTP mit TLS) über den E-Mail-Dienst Gmail von Google an uns übermittelt und nicht in einer Datenbank gespeichert. Zum Schutz vor Missbrauch wird Ihre IP-Adresse höchstens zehn Minuten lang im Arbeitsspeicher des Servers verarbeitet. Beim Aufruf der Website verarbeitet unser Hosting-Anbieter technisch notwendige Zugriffsdaten (Server-Logfiles).",
    en: "This website does not use cookies or comparable storage technologies (e.g. local storage) and does not use any analytics, tracking or advertising services. The Montserrat and Inter fonts are served from our own server; no connection to Google Fonts or other third parties is made when you visit the website. No external content such as maps, videos or social media plugins is embedded. The language (German/English) is selected based on your browser's language setting, without storing any data. Requests submitted via the contact form are transmitted to us in encrypted form (SMTP with TLS) via Google's Gmail email service and are not stored in a database. To prevent misuse, your IP address is processed in the server's memory for no longer than ten minutes. When you visit the website, our hosting provider processes technically necessary access data (server log files).",
  },
  /** Stand der Datenschutzerklärung */
  privacyDate: { de: "15. Dezember 2026", en: "15 December 2026" },
};
