import { describe, expect, it } from "vitest";
import { contactInterestOptions } from "@/content/site";
import { contactLimits, contactMessages } from "@/lib/contact";
import { getContactSchema } from "@/lib/contact-schema";

const valid = (lang: "de" | "en") => ({
  name: "Erika Muster",
  company: "",
  email: "erika@example.org",
  phone: "",
  interest: contactInterestOptions[lang][0],
  message: "Hallo",
  privacy: "on",
  website: "",
});

const errorFor = (result: ReturnType<ReturnType<typeof getContactSchema>["safeParse"]>, field: string) =>
  result.success ? undefined : result.error.issues.find((issue) => issue.path[0] === field)?.message;

describe("contact schema", () => {
  it("accepts a complete submission in both languages", () => {
    expect(getContactSchema("de").safeParse(valid("de")).success).toBe(true);
    expect(getContactSchema("en").safeParse(valid("en")).success).toBe(true);
  });

  it("returns localized messages", () => {
    const de = getContactSchema("de").safeParse({ ...valid("de"), email: "x", privacy: "" });
    const en = getContactSchema("en").safeParse({ ...valid("en"), name: " " });
    expect(errorFor(de, "email")).toBe(contactMessages.de.email);
    expect(errorFor(de, "privacy")).toBe(contactMessages.de.privacy);
    expect(errorFor(en, "name")).toBe(contactMessages.en.name);
  });

  it("only accepts the interest options of the visitor's language", () => {
    const result = getContactSchema("en").safeParse({ ...valid("en"), interest: contactInterestOptions.de[1] });
    expect(errorFor(result, "interest")).toBe(contactMessages.en.interest);
  });

  it("enforces length limits", () => {
    const result = getContactSchema("de").safeParse({ ...valid("de"), message: "x".repeat(contactLimits.message + 1) });
    expect(errorFor(result, "message")).toBe(contactMessages.de.tooLong);
  });

  it("rejects a filled honeypot", () => {
    expect(getContactSchema("de").safeParse({ ...valid("de"), website: "spam" }).success).toBe(false);
  });
});
