import type { Locale } from "@/lib/i18n";

export const site = {
  name: "VOCATIO",
  owner: "Michael Franke",
  year: 2026,
  /** Absolute base URL for canonical links, hreflang, sitemap and robots. Set SITE_URL at build time for the live domain. */
  url: (process.env.SITE_URL || "https://vocatio.smatisalah.pro").replace(/\/$/, ""),
};

const siteTextDe = {
  claim: "Kommunikation. Karriere. Verbindung.",
  claimBox: "Die richtigen Menschen. Für Ihren Erfolg.",
  description:
    "VOCATIO unterstützt Unternehmen bei Personalgewinnung und Unternehmenskommunikation und begleitet Privatpersonen bei Bewerbungen und beruflicher Entwicklung.",
  seoTitle: "VOCATIO | Personalvermittlung, Unternehmenskommunikation & Bewerbungscoaching",
  rights: "Alle Rechte vorbehalten.",
};

export const siteText: Record<Locale, typeof siteTextDe> = {
  de: siteTextDe,
  en: {
    claim: "Communication. Career. Connection.",
    claimBox: "The right people. For your success.",
    description:
      "VOCATIO supports companies with recruitment and corporate communication and accompanies individuals with job applications and career development.",
    seoTitle: "VOCATIO | Recruitment, Corporate Communication & Application Coaching",
    rights: "All rights reserved.",
  },
};

const placeholdersDe = {
  geschaeftsanschrift: "[Geschäftsanschrift eintragen]",
  anschrift: "[Anschrift]",
  plzOrt: "[Postleitzahl und Ort]",
  emailEintragen: "[E-Mail-Adresse eintragen]",
  email: "[E-Mail-Adresse]",
  telefonEintragen: "[Telefonnummer eintragen]",
  telefon: "[Telefonnummer]",
  rechtsform: "[Rechtsform ergänzen]",
  ustId: "[falls vorhanden eintragen]",
  verbraucherstreit:
    "[Hier die einschlägigen gesetzlichen Angaben zur Verbraucherstreitbeilegung ergänzen.]",
  datenschutzDienste: "[Hier tatsächlich eingesetzte Dienste und Technologien ergänzen.]",
  datum: "[Datum eintragen]",
};

export const placeholders: Record<Locale, typeof placeholdersDe> = {
  de: placeholdersDe,
  en: {
    geschaeftsanschrift: "[Enter business address]",
    anschrift: "[Address]",
    plzOrt: "[Postcode and city]",
    emailEintragen: "[Enter email address]",
    email: "[Email address]",
    telefonEintragen: "[Enter phone number]",
    telefon: "[Phone number]",
    rechtsform: "[Add legal form]",
    ustId: "[enter if available]",
    verbraucherstreit: "[Add the applicable statutory information on consumer dispute resolution here.]",
    datenschutzDienste: "[Add the services and technologies actually used here.]",
    datum: "[Enter date]",
  },
};

export type PlaceholderKey = keyof typeof placeholdersDe;

const footerTaglinesDe: Record<string, string> = {
  "/": "VOCATIO – Die richtigen Menschen. Für Ihren Erfolg.",
  "/unternehmen": "Gemeinsam erfolgreich. Mit VOCATIO.",
  "/stellenanzeigen": "Professionelle Kommunikation schafft Erfolg.",
  "/employer-branding": "Eine starke Marke zieht die richtigen Menschen an.",
  "/personalvermittlung": "Vertrauen. Erfahrung. Die richtige Verbindung.",
  "/privatpersonen": "Mehr erreichen – mit VOCATIO.",
  "/bewerbungsunterlagen": "Ihre Stärken – perfekt präsentiert.",
  "/coaching": "Ihre Karriere in besten Händen.",
  "/ueber-uns": "Drei Kompetenzen. Ein Ziel.",
  "/michael-franke": "Vertrauen durch Kompetenz.",
  "/ablauf": "Gemeinsam den richtigen Weg gehen.",
  "/faq": "Noch Fragen? Wir sind für Sie da.",
  "/kontakt": "Ich freue mich auf Ihre Nachricht.",
};

export const footerTaglines: Record<Locale, Record<string, string>> = {
  de: footerTaglinesDe,
  en: {
    "/": "VOCATIO – The right people. For your success.",
    "/unternehmen": "Successful together. With VOCATIO.",
    "/stellenanzeigen": "Professional communication creates success.",
    "/employer-branding": "A strong brand attracts the right people.",
    "/personalvermittlung": "Trust. Experience. The right connection.",
    "/privatpersonen": "Achieve more – with VOCATIO.",
    "/bewerbungsunterlagen": "Your strengths – perfectly presented.",
    "/coaching": "Your career in the best hands.",
    "/ueber-uns": "Three competencies. One goal.",
    "/michael-franke": "Trust through competence.",
    "/ablauf": "Finding the right path together.",
    "/faq": "Any questions? We are here for you.",
    "/kontakt": "I look forward to your message.",
  },
};

/** Index-aligned: the same position means the same option in every language. */
export const contactInterestOptions = {
  de: [
    "Unternehmenskommunikation",
    "Stellenanzeigen und Employer Branding",
    "Personalvermittlung",
    "Bewerbungsunterlagen",
    "Bewerbungscoaching",
    "Karrierecoaching",
    "Sonstiges",
  ],
  en: [
    "Corporate communication",
    "Job advertisements and employer branding",
    "Recruitment",
    "Application documents",
    "Application coaching",
    "Career coaching",
    "Other",
  ],
} as const satisfies Record<Locale, readonly [string, ...string[]]>;
