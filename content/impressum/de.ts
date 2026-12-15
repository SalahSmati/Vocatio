import type { ImpressumContent } from "./types";

export const de: ImpressumContent = {
  seoTitle: "Impressum | VOCATIO",
  description:
    "Angaben gemäß § 5 DDG – Anbieter, Kontakt, Umsatzsteuer, Verantwortlich für den Inhalt und Streitbeilegung.",
  title: "Impressum",
  subtitle: "Angaben gemäß § 5 DDG",
  left: [
    {
      title: "Anbieter",
      lines: ["VOCATIO", "Inhaber: Michael Franke", "{rechtsform}", "", "{anschrift}", "{plzOrt}", "Deutschland"],
    },
    { title: "Kontakt", lines: ["Telefon: {telefon}", "E-Mail: {email}"] },
  ],
  right: [
    { title: "Umsatzsteuer", lines: ["Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {ustId}"] },
    { title: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV", lines: ["Michael Franke", "{anschrift}"] },
    { title: "Streitbeilegung", lines: ["{verbraucherstreit}"] },
  ],
};
