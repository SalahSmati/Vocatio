import { expect, test } from "@playwright/test";

const routes: { path: string; de: string; en: string }[] = [
  { path: "", de: "VOCATIO", en: "VOCATIO" },
  { path: "/unternehmen", de: "Für Unternehmen", en: "For companies" },
  { path: "/stellenanzeigen", de: "Stellenanzeigen und Unternehmenskommunikation", en: "Job advertisements and corporate communication" },
  { path: "/employer-branding", de: "Employer Branding", en: "Employer branding" },
  { path: "/personalvermittlung", de: "Personalvermittlung", en: "Recruitment" },
  { path: "/privatpersonen", de: "Für Privatpersonen", en: "For individuals" },
  { path: "/bewerbungsunterlagen", de: "Bewerbungsunterlagen", en: "Application documents" },
  { path: "/coaching", de: "Bewerbungs- und Karrierecoaching", en: "Application and career coaching" },
  { path: "/ueber-uns", de: "Über VOCATIO", en: "About VOCATIO" },
  { path: "/michael-franke", de: "Michael Franke", en: "Michael Franke" },
  { path: "/ablauf", de: "So arbeiten wir", en: "How we work" },
  { path: "/faq", de: "Häufige Fragen", en: "Frequently asked questions" },
  { path: "/kontakt", de: "Kontakt", en: "Contact" },
  { path: "/impressum", de: "Impressum", en: "Legal notice" },
  { path: "/datenschutz", de: "Datenschutzerklärung", en: "Privacy policy" },
];

for (const lang of ["de", "en"] as const) {
  for (const route of routes) {
    test(`/${lang}${route.path} lädt ohne Konsolenfehler`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") consoleErrors.push(message.text());
      });

      const response = await page.goto(`/${lang}${route.path}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(route[lang]);
      expect(consoleErrors).toEqual([]);
    });
  }
}

test("Pfade ohne Sprache leiten deutsche Browser auf /de weiter", async ({ browser }) => {
  const context = await browser.newContext({ locale: "de-DE", extraHTTPHeaders: { "Accept-Language": "de-DE,de;q=0.9" } });
  const page = await context.newPage();
  await page.goto("/kontakt");
  await expect(page).toHaveURL(/\/de\/kontakt$/);
  await context.close();
});

test("Ohne Accept-Language wird Deutsch verwendet", async ({ request }) => {
  const response = await request.get("/", { headers: { "Accept-Language": "" }, maxRedirects: 0 });
  expect(response.status()).toBe(307);
  expect(response.headers()["location"]).toMatch(/\/de$/);
});

test("Englischer Browser wird auf /en weitergeleitet", async ({ browser }) => {
  const context = await browser.newContext({ locale: "en-GB", extraHTTPHeaders: { "Accept-Language": "en-GB,en;q=0.9" } });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await context.close();
});

test("Unbekannte Seiten liefern 404", async ({ page }) => {
  const response = await page.goto("/en/gibt-es-nicht");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
});
