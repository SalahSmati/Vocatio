import { business } from "@/content/business";
import { placeholders, type PlaceholderKey } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export type ResolvedPlaceholder = { kind: "text" | "email" | "phone"; value: string };

/** Content marks owner data with `{key}` tokens, e.g. "Telefon: {telefon}". */
export const placeholderToken = /\{(\w+)\}/g;

export function isPlaceholderKey(key: string): key is PlaceholderKey {
  return Object.hasOwn(placeholders.de, key);
}

const address = () => [business.street, business.postcodeCity].map((part) => part.trim()).filter(Boolean).join(", ");

const sources: Record<PlaceholderKey, (lang: Locale) => string> = {
  geschaeftsanschrift: address,
  anschrift: () => business.street,
  plzOrt: () => business.postcodeCity,
  emailEintragen: () => business.email,
  email: () => business.email,
  telefonEintragen: () => business.phone,
  telefon: () => business.phone,
  rechtsform: () => business.legalForm,
  ustId: () => business.vatId,
  verbraucherstreit: (lang) => business.consumerDispute[lang],
  datenschutzDienste: (lang) => business.privacyServices[lang],
  datum: (lang) => business.privacyDate[lang],
};

const kinds: Partial<Record<PlaceholderKey, ResolvedPlaceholder["kind"]>> = {
  emailEintragen: "email",
  email: "email",
  telefonEintragen: "phone",
  telefon: "phone",
};

/** The owner's value for a placeholder (content/business.ts), or null while it is still unfilled. */
export function resolvePlaceholder(lang: Locale, key: PlaceholderKey): ResolvedPlaceholder | null {
  const value = sources[key](lang).trim();
  return value ? { kind: kinds[key] ?? "text", value } : null;
}

export type TextSegment = { type: "text"; value: string } | { type: "placeholder"; key: PlaceholderKey };

/** Splits content text into plain parts and placeholder slots. Unknown tokens fail loudly (at build time). */
export function parsePlaceholders(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(placeholderToken)) {
    const key = match[1];
    if (!isPlaceholderKey(key)) throw new Error(`Unknown placeholder token "{${key}}" in: ${text}`);
    if (match.index > last) segments.push({ type: "text", value: text.slice(last, match.index) });
    segments.push({ type: "placeholder", key });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ type: "text", value: text.slice(last) });
  return segments;
}
