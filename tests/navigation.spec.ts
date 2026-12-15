import { expect, test } from "@playwright/test";

test("Desktop-Navigation verlinkt die Hauptseiten", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/de");
  await page.waitForLoadState("networkidle");

  const nav = page.getByRole("navigation", { name: "Hauptnavigation" });
  await expect(nav).toBeVisible();
  await nav.getByRole("link", { name: "Privatpersonen" }).click();

  await expect(page).toHaveURL(/\/de\/privatpersonen$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Für Privatpersonen");
  await expect(nav.getByRole("link", { name: "Privatpersonen" })).toHaveAttribute("aria-current", "page");
});

test("Sprachumschalter wechselt auf dieselbe Seite in Englisch und zurück", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/de/unternehmen");
  await page.waitForLoadState("networkidle");

  await page.getByRole("navigation", { name: "Sprache wählen" }).getByRole("link", { name: "en" }).click();
  await expect(page).toHaveURL(/\/en\/unternehmen$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("For companies");
  await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Individuals" })).toBeVisible();

  await page.getByRole("navigation", { name: "Choose language" }).getByRole("link", { name: "de" }).click();
  await expect(page).toHaveURL(/\/de\/unternehmen$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Für Unternehmen");
});

test("Mobile Navigation öffnet, schließt und navigiert", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/de");
  await page.waitForLoadState("networkidle");

  const menuButton = page.getByRole("button", { name: "Menü öffnen" });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile Navigation" });
  await expect(mobileNav).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(mobileNav).toBeHidden();

  await page.getByRole("button", { name: "Menü öffnen" }).click();
  await page.getByRole("navigation", { name: "Mobile Navigation" }).getByRole("link", { name: "Kontakt" }).click();

  await expect(page).toHaveURL(/\/de\/kontakt$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kontakt");
});

test("Mobile navigation works in English", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/en");
  await page.waitForLoadState("networkidle");

  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Contact" }).click();

  await expect(page).toHaveURL(/\/en\/kontakt$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contact");
});
