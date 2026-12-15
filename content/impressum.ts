import type { Locale } from "@/lib/i18n";
import { placeholders } from "@/content/site";

export type ImpressumSection = {
  title: string;
  lines: readonly string[];
};

type ImpressumContent = {
  seoTitle: string;
  description: string;
  title: string;
  subtitle: string;
  /** Rendered in the left column of the mockup layout. */
  left: readonly ImpressumSection[];
  /** Rendered in the right column of the mockup layout. */
  right: readonly ImpressumSection[];
  note?: string;
};

const p = placeholders;

export const impressum: Record<Locale, ImpressumContent> = {
  de: {
    seoTitle: "Impressum | VOCATIO",
    description:
      "Angaben gemäß § 5 DDG – Anbieter, Kontakt, Umsatzsteuer, Verantwortlich für den Inhalt und Streitbeilegung.",
    title: "Impressum",
    subtitle: "Angaben gemäß § 5 DDG",
    left: [
      {
        title: "Anbieter",
        lines: ["VOCATIO", "Inhaber: Michael Franke", p.de.rechtsform, "", p.de.anschrift, p.de.plzOrt, "Deutschland"],
      },
      { title: "Kontakt", lines: [`Telefon: ${p.de.telefon}`, `E-Mail: ${p.de.email}`] },
    ],
    right: [
      { title: "Umsatzsteuer", lines: [`Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${p.de.ustId}`] },
      { title: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV", lines: ["Michael Franke", p.de.anschrift] },
      { title: "Streitbeilegung", lines: [p.de.verbraucherstreit] },
    ],
  },
  en: {
    seoTitle: "Legal Notice | VOCATIO",
    description:
      "Information pursuant to § 5 DDG – provider, contact, VAT, person responsible for content and dispute resolution.",
    title: "Legal notice",
    subtitle: "Information pursuant to § 5 DDG",
    left: [
      {
        title: "Provider",
        lines: ["VOCATIO", "Owner: Michael Franke", p.en.rechtsform, "", p.en.anschrift, p.en.plzOrt, "Germany"],
      },
      { title: "Contact", lines: [`Phone: ${p.en.telefon}`, `Email: ${p.en.email}`] },
    ],
    right: [
      { title: "VAT", lines: [`VAT identification number pursuant to § 27a UStG: ${p.en.ustId}`] },
      { title: "Responsible for content pursuant to § 18 (2) MStV", lines: ["Michael Franke", p.en.anschrift] },
      { title: "Dispute resolution", lines: [p.en.verbraucherstreit] },
    ],
    note: "This is a translation for information purposes. The German version of the legal notice is legally binding.",
  },
};
