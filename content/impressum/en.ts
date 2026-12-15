import type { ImpressumContent } from "./types";

export const en: ImpressumContent = {
  seoTitle: "Legal Notice | VOCATIO",
  description:
    "Information pursuant to § 5 DDG – provider, contact, VAT, person responsible for content and dispute resolution.",
  title: "Legal notice",
  subtitle: "Information pursuant to § 5 DDG",
  left: [
    {
      title: "Provider",
      lines: ["VOCATIO", "Owner: Michael Franke", "{rechtsform}", "", "{anschrift}", "{plzOrt}", "Germany"],
    },
    { title: "Contact", lines: ["Phone: {telefon}", "Email: {email}"] },
  ],
  right: [
    { title: "VAT", lines: ["VAT identification number pursuant to § 27a UStG: {ustId}"] },
    { title: "Responsible for content pursuant to § 18 (2) MStV", lines: ["Michael Franke", "{anschrift}"] },
    { title: "Dispute resolution", lines: ["{verbraucherstreit}"] },
  ],
  note: "This is a translation for information purposes. The German version of the legal notice is legally binding.",
};
