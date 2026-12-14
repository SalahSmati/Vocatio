import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: "VOCATIO" },
  { path: "/unternehmen", heading: "Für Unternehmen" },
  { path: "/stellenanzeigen", heading: "Stellenanzeigen und Unternehmenskommunikation" },
  { path: "/employer-branding", heading: "Employer Branding" },
  { path: "/personalvermittlung", heading: "Personalvermittlung" },
  { path: "/privatpersonen", heading: "Für Privatpersonen" },
  { path: "/bewerbungsunterlagen", heading: "Bewerbungsunterlagen" },
  { path: "/coaching", heading: "Bewerbungs- und Karrierecoaching" },
  { path: "/ueber-uns", heading: "Über VOCATIO" },
  { path: "/michael-franke", heading: "Michael Franke" },
  { path: "/ablauf", heading: "So arbeiten wir" },
  { path: "/faq", heading: "Häufige Fragen" },
  { path: "/kontakt", heading: "Kontakt" },
  { path: "/impressum", heading: "Impressum" },
  { path: "/datenschutz", heading: "Datenschutzerklärung" },
];

for (const route of routes) {
  test(`${route.path} lädt ohne Konsolenfehler`, async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });

    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(route.heading);
    expect(consoleErrors).toEqual([]);
  });
}
