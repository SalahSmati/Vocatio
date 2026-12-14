import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url;
  const routes = [
    "",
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

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
