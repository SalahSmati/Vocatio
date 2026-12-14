import { placeholders } from "@/content/site";

export type ImpressumSection = {
  title: string;
  paragraphs?: readonly string[];
  lines?: readonly string[];
};

export const impressum: {
  seoTitle: string;
  description: string;
  sections: readonly ImpressumSection[];
} = {
  seoTitle: "Impressum | VOCATIO",
  description:
    "Angaben gemäß § 5 DDG – Anbieter, Kontakt, Umsatzsteuer, Verantwortlich für den Inhalt und Streitbeilegung.",
  sections: [
    { title: "Angaben gemäß § 5 DDG", paragraphs: [] },
    {
      title: "Anbieter",
      lines: [
        "VOCATIO",
        "Inhaber: Michael Franke",
        placeholders.rechtsform,
        "",
        placeholders.anschrift,
        placeholders.plzOrt,
        "Deutschland",
      ],
    },
    {
      title: "Kontakt",
      lines: [`Telefon: ${placeholders.telefon}`, `E-Mail: ${placeholders.email}`],
    },
    {
      title: "Umsatzsteuer",
      lines: [
        `Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${placeholders.ustId}`,
      ],
    },
    {
      title: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
      lines: ["Michael Franke", placeholders.anschrift],
    },
    {
      title: "Streitbeilegung",
      lines: [placeholders.verbraucherstreit],
    },
  ],
};
