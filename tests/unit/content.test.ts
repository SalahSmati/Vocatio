import { describe, expect, it } from "vitest";
import { ablauf } from "@/content/ablauf";
import { bewerbungsunterlagen } from "@/content/bewerbungsunterlagen";
import { coaching } from "@/content/coaching";
import { datenschutz } from "@/content/datenschutz";
import { employerBranding } from "@/content/employer-branding";
import { faq } from "@/content/faq";
import { home } from "@/content/home";
import { impressum } from "@/content/impressum";
import { kontakt } from "@/content/kontakt";
import { michaelFranke } from "@/content/michael-franke";
import { footerColumns, headerNav } from "@/content/navigation";
import { personalvermittlung } from "@/content/personalvermittlung";
import { privatpersonen } from "@/content/privatpersonen";
import { contactInterestOptions, footerTaglines, placeholders, siteText } from "@/content/site";
import { stellenanzeigen } from "@/content/stellenanzeigen";
import { ueberUns } from "@/content/ueber-uns";
import { ui } from "@/content/ui";
import { unternehmen } from "@/content/unternehmen";
import { contactMessages } from "@/lib/contact";
import { isPlaceholderKey, placeholderToken } from "@/lib/placeholders";

const dictionaries = {
  ablauf, bewerbungsunterlagen, coaching, datenschutz, employerBranding, faq, home, impressum, kontakt,
  michaelFranke, personalvermittlung, privatpersonen, stellenanzeigen, ueberUns, unternehmen,
  ui, headerNav, footerColumns, siteText, placeholders, footerTaglines, contactInterestOptions, contactMessages,
};

/** Deliberate one-language fields: the EN legal pages note that the German version is binding. */
const englishOnly = new Set(["impressum.note", "datenschutz.note"]);

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype;

const tokens = (text: string) => [...text.matchAll(placeholderToken)].map((match) => match[1]).sort();

/** Walks DE and EN together and reports every structural difference. */
function compare(de: unknown, en: unknown, path: string, problems: string[]) {
  if (de === en) return;
  if (Array.isArray(de) || Array.isArray(en)) {
    if (!Array.isArray(de) || !Array.isArray(en)) return void problems.push(`${path}: array vs non-array`);
    if (de.length !== en.length) problems.push(`${path}: ${de.length} DE items vs ${en.length} EN items`);
    de.forEach((item, index) => compare(item, en[index], `${path}[${index}]`, problems));
    return;
  }
  if (isPlainObject(de) && isPlainObject(en)) {
    const keys = new Set([...Object.keys(de), ...Object.keys(en)]);
    for (const key of keys) {
      if (!(key in de) && englishOnly.has(`${path}.${key}`)) continue;
      if (!(key in de) || !(key in en)) problems.push(`${path}.${key}: only in ${key in de ? "DE" : "EN"}`);
      else compare(de[key], en[key], `${path}.${key}`, problems);
    }
    return;
  }
  if (typeof de !== typeof en) return void problems.push(`${path}: ${typeof de} vs ${typeof en}`);
  if (typeof de === "string" && typeof en === "string") {
    if ((de === "") !== (en === "")) problems.push(`${path}: empty in one language only`);
    if (tokens(de).join() !== tokens(en).join()) problems.push(`${path}: placeholder tokens differ`);
  }
}

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => strings(item, out));
  else if (isPlainObject(value)) Object.values(value).forEach((item) => strings(item, out));
  return out;
}

describe("bilingual content", () => {
  it.each(Object.entries(dictionaries))("%s has the same shape in DE and EN", (name, dictionary) => {
    const problems: string[] = [];
    compare(dictionary.de, dictionary.en, name, problems);
    expect(problems).toEqual([]);
  });

  it("uses only known placeholder tokens", () => {
    const unknown = strings(dictionaries)
      .flatMap(tokens)
      .filter((key) => !isPlaceholderKey(key));
    expect(unknown).toEqual([]);
  });

  it("keeps the brief's placeholder text out of content (tokens only)", () => {
    const literal = new Set(Object.values(placeholders.de).concat(Object.values(placeholders.en)));
    const pages = { ...dictionaries, placeholders: undefined };
    expect(strings(pages).filter((text) => [...literal].some((p) => text.includes(p)))).toEqual([]);
  });
});
