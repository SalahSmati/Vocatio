import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { defaultLocale, locales, localizeHref } from "@/lib/i18n";

const routes = [
  "/",
  "/unternehmen",
  "/stellenanzeigen",
  "/employer-branding",
  "/personalvermittlung",
  "/privatpersonen",
  "/bewerbungsunterlagen",
  "/coaching",
  "/ueber-uns",
  "/michael-franke",
  "/ablauf",
  "/faq",
  "/kontakt",
  "/impressum",
  "/datenschutz",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (lang: (typeof locales)[number], route: string) => `${site.url}${localizeHref(lang, route)}`;

  return routes.flatMap((route) =>
    locales.map((lang) => ({
      url: absolute(lang, route),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((locale) => [locale, absolute(locale, route)])),
          "x-default": absolute(defaultLocale, route),
        },
      },
    })),
  );
}
