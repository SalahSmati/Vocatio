import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

test.describe("Kontaktformular (DE)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/de/kontakt");
    await page.waitForLoadState("networkidle");
  });

  test("zeigt deutsche Validierungsfehler und behält Eingaben", async ({ page }) => {
    await page.getByLabel("Vor- und Nachname *").fill("Max Mustermann");
    await page.getByLabel("E-Mail-Adresse *").fill("ungueltig");
    await page.getByRole("button", { name: "Nachricht senden" }).click();

    await expect(page.getByText("Bitte geben Sie eine gültige E-Mail-Adresse ein.")).toBeVisible();
    await expect(page.getByText("Bitte geben Sie Ihre Nachricht ein.")).toBeVisible();
    await expect(page.getByText("Bitte nehmen Sie die Datenschutzerklärung zur Kenntnis.")).toBeVisible();
    await expect(page.getByLabel("Vor- und Nachname *")).toHaveValue("Max Mustermann");
  });

  test("sendet eine validierte Nachricht erfolgreich", async ({ page }) => {
    await page.getByLabel("Vor- und Nachname *").fill("Max Mustermann");
    await page.getByLabel("E-Mail-Adresse *").fill("max@example.com");
    await page.getByLabel("Ich interessiere mich für *").selectOption("Unternehmenskommunikation");
    await page.getByLabel("Ihre Nachricht *").fill("Bitte um Rückmeldung.");
    await page.getByLabel(/Datenschutzerklärung/).check();

    await page.getByRole("button", { name: "Nachricht senden" }).click();

    await expect(page.getByText("Ihre Nachricht wurde gesendet. Vielen Dank!")).toBeVisible();
  });

  test("zeigt einen Fehler bei fehlgeschlagenem Versand", async ({ page }) => {
    await page.getByLabel("Vor- und Nachname *").fill("Max Mustermann");
    await page.getByLabel("E-Mail-Adresse *").fill("max@example.com");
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

test.describe("Contact form (EN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/en/kontakt");
    await page.waitForLoadState("networkidle");
  });

  test("shows English validation errors", async ({ page }) => {
    await page.getByLabel("First and last name *").fill("Jane Doe");
    await page.getByLabel("Email address *").fill("invalid");
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
    await expect(page.getByText("Please enter your message.")).toBeVisible();
    await expect(page.getByText("Please confirm that you have read the privacy policy.")).toBeVisible();
    await expect(page.getByLabel("First and last name *")).toHaveValue("Jane Doe");
  });

  test("sends a validated message", async ({ page }) => {
    await page.getByLabel("First and last name *").fill("Jane Doe");
    await page.getByLabel("Email address *").fill("jane@example.com");
    await page.getByLabel("I am interested in *").selectOption("Career coaching");
    await page.getByLabel("Your message *").fill("Please get back to me.");
    await page.getByLabel(/privacy policy/).check();

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Your message has been sent. Thank you!")).toBeVisible();
  });
});
