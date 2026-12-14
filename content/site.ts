export const site = {
  name: "VOCATIO",
  owner: "Michael Franke",
  year: 2026,
  claim: "Kommunikation. Karriere. Verbindung.",
  claimBox: "Die richtigen Menschen. Für Ihren Erfolg.",
  description:
    "VOCATIO unterstützt Unternehmen bei Personalgewinnung und Unternehmenskommunikation und begleitet Privatpersonen bei Bewerbungen und beruflicher Entwicklung.",
  url: "https://vocatio.smatisalah.pro",
} as const;

export const placeholders = {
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
  datenschutzDienste:
    "[Hier tatsächlich eingesetzte Dienste und Technologien ergänzen.]",
  datum: "[Datum eintragen]",
} as const;

export type PlaceholderKey = keyof typeof placeholders;

export const footerTaglines: Record<string, string> = {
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

export const contactInterestOptions = [
  "Unternehmenskommunikation",
  "Stellenanzeigen und Employer Branding",
  "Personalvermittlung",
  "Bewerbungsunterlagen",
  "Bewerbungscoaching",
  "Karrierecoaching",
  "Sonstiges",
] as const;
