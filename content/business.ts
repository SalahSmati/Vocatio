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
  privacyServices: { de: "", en: "" },
  /** Stand der Datenschutzerklärung */
  privacyDate: { de: "", en: "" },
};
