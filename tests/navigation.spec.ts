import { expect, test } from "@playwright/test";

test("Desktop-Navigation verlinkt die Hauptseiten", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  await expect(page.getByRole("navigation", { name: "Hauptnavigation" })).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Hauptnavigation" }).getByRole("link", { name: "Privatpersonen" }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "Hauptnavigation" })
    .getByRole("link", { name: "Privatpersonen" })
    .click();

  await expect(page).toHaveURL(/\/privatpersonen$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Für Privatpersonen");
  await expect(
    page.getByRole("navigation", { name: "Hauptnavigation" }).getByRole("link", { name: "Privatpersonen" }),
  ).toHaveAttribute("aria-current", "page");
});

test("Mobile Navigation öffnet, schließt und navigiert", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Menü öffnen" });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile Navigation" });
  await expect(mobileNav).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(mobileNav).toBeHidden();

  await page.getByRole("button", { name: "Menü öffnen" }).click();
  await page.getByRole("navigation", { name: "Mobile Navigation" }).getByRole("link", { name: "Kontakt" }).click();

  await expect(page).toHaveURL(/\/kontakt$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kontakt");
});
