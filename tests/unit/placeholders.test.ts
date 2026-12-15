import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { business } from "@/content/business";
import { parsePlaceholders, resolvePlaceholder } from "@/lib/placeholders";

// Tests use their own owner data, independent of what is filled in content/business.ts.
const original = structuredClone(business);
const empty: typeof business = {
  street: "",
  postcodeCity: "",
  email: "",
  phone: "",
  legalForm: "",
  vatId: "",
  consumerDispute: { de: "", en: "" },
  privacyServices: { de: "", en: "" },
  privacyDate: { de: "", en: "" },
};

beforeEach(() => {
  Object.assign(business, structuredClone(empty));
});

afterEach(() => {
  Object.assign(business, structuredClone(original));
});

describe("parsePlaceholders", () => {
  it("splits text and tokens", () => {
    expect(parsePlaceholders("Telefon: {telefon}")).toEqual([
      { type: "text", value: "Telefon: " },
      { type: "placeholder", key: "telefon" },
    ]);
    expect(parsePlaceholders("{anschrift}")).toEqual([{ type: "placeholder", key: "anschrift" }]);
    expect(parsePlaceholders("Kein Token")).toEqual([{ type: "text", value: "Kein Token" }]);
  });

  it("rejects unknown tokens", () => {
    expect(() => parsePlaceholders("Fax: {fax}")).toThrow(/Unknown placeholder token "\{fax\}"/);
  });
});

describe("resolvePlaceholder", () => {
  it("returns null while the owner data is empty", () => {
    expect(resolvePlaceholder("de", "email")).toBeNull();
    expect(resolvePlaceholder("en", "datum")).toBeNull();
    expect(resolvePlaceholder("de", "geschaeftsanschrift")).toBeNull();
  });

  it("returns typed values once filled", () => {
    business.email = " info@example.org ";
    business.phone = "+49 30 1234";
    business.street = "Beispielweg 1";
    business.postcodeCity = "12345 Ort";
    business.privacyDate = { de: "Januar 2027", en: "January 2027" };

    expect(resolvePlaceholder("de", "emailEintragen")).toEqual({ kind: "email", value: "info@example.org" });
    expect(resolvePlaceholder("en", "telefon")).toEqual({ kind: "phone", value: "+49 30 1234" });
    expect(resolvePlaceholder("de", "geschaeftsanschrift")).toEqual({ kind: "text", value: "Beispielweg 1, 12345 Ort" });
    expect(resolvePlaceholder("en", "datum")).toEqual({ kind: "text", value: "January 2027" });
  });

  it("joins a partial business address without stray commas", () => {
    business.postcodeCity = "12345 Ort";
    expect(resolvePlaceholder("de", "geschaeftsanschrift")).toEqual({ kind: "text", value: "12345 Ort" });
  });
});
