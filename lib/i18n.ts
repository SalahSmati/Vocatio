import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Resolves the `lang` route param or renders the 404 page. */
export async function resolveLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

/** Prefixes internal absolute paths with the locale; leaves anchors and external URLs untouched. */
export function localizeHref(lang: Locale, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/") return `/${lang}`;
  return `/${lang}${href}`;
}

/** Removes a leading locale segment: "/en/kontakt" → "/kontakt", "/de" → "/". */
export function stripLocale(pathname: string): string {
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    const rest = `/${segments.slice(2).join("/")}`;
    return rest === "/" ? "/" : rest.replace(/\/$/, "");
  }
  return pathname;
}

export const openGraphLocale: Record<Locale, string> = { de: "de_DE", en: "en_GB" };

/** Per-page metadata with hreflang alternates for both locales. */
export function pageMetadata(lang: Locale, path: string, title: string, description: string): Metadata {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[locale] = localizeHref(locale, path);
  languages["x-default"] = localizeHref(defaultLocale, path);

  return {
    title,
    description,
    alternates: { canonical: localizeHref(lang, path), languages },
    openGraph: { title, description, locale: openGraphLocale[lang], type: "website" },
  };
}
