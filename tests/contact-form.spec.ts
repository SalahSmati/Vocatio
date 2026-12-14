import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

test.describe("Kontaktformular", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/kontakt");
  });

  test("zeigt deutsche Validierungsfehler und behält Eingaben", async ({ page }) => {
    await page.getByLabel("Vor- und Nachname *").fill("Max Mustermann");
    await page.getByLabel("E-Mail *").fill("ungueltig");
    await page.getByRole("button", { name: "Nachricht senden" }).click();

    await expect(page.getByText("Bitte geben Sie eine gültige E-Mail-Adresse ein.")).toBeVisible();
    await expect(page.getByText("Bitte geben Sie Ihre Nachricht ein.")).toBeVisible();
    await expect(page.getByText("Bitte nehmen Sie die Datenschutzerklärung zur Kenntnis.")).toBeVisible();
    await expect(page.getByLabel("Vor- und Nachname *")).toHaveValue("Max Mustermann");
  });

  test("sendet eine validierte Nachricht erfolgreich", async ({ page }) => {
    await page.getByLabel("Vor- und Nachname *").fill("Max Mustermann");
    await page.getByLabel("E-Mail *").fill("max@example.com");
    await page.getByLabel("Ich interessiere mich für *").selectOption("Unternehmenskommunikation");
    await page.getByLabel("Ihre Nachricht *").fill("Bitte um Rückmeldung.");
    await page.getByLabel(/Datenschutzerklärung/).check();

    await page.getByRole("button", { name: "Nachricht senden" }).click();

    await expect(page.getByText("Ihre Nachricht wurde gesendet. Vielen Dank!")).toBeVisible();
  });

  test("zeigt einen Fehler bei fehlgeschlagenem Versand", async ({ page }) => {
    await page.getByLabel("Vor- und Nachname *").fill("Max Mustermann");
    await page.getByLabel("E-Mail *").fill("max@example.com");
    await page.getByLabel("Ich interessiere mich für *").selectOption("Unternehmenskommunikation");
    await page.getByLabel("Ihre Nachricht *").fill("FAIL_SUBMIT");
    await page.getByLabel(/Datenschutzerklärung/).check();

    await page.getByRole("button", { name: "Nachricht senden" }).click();

    await expect(
      page.getByText("Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut."),
    ).toBeVisible();
    await expect(page.getByLabel("Ihre Nachricht *")).toHaveValue("FAIL_SUBMIT");
  });
});
