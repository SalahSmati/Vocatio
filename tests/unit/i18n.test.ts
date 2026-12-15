import { describe, expect, it } from "vitest";
import { isLocale, localizeHref, negotiateLocale, stripLocale } from "@/lib/i18n";

describe("negotiateLocale", () => {
  it.each([
    [null, "de"],
    ["", "de"],
    ["en-US,en;q=0.9", "en"],
    ["de-DE,de;q=0.9,en;q=0.8", "de"],
    ["fr-FR,fr;q=0.9,en;q=0.5,de;q=0.4", "en"],
    ["fr;q=1, de;q=0.2, en;q=0.7", "en"],
    ["fr,es", "de"],
    ["EN-gb", "en"],
    ["en;q=abc,de", "de"],
  ])("%s → %s", (header, expected) => {
    expect(negotiateLocale(header)).toBe(expected);
  });
});

describe("localizeHref", () => {
  it("prefixes internal paths", () => {
    expect(localizeHref("en", "/")).toBe("/en");
    expect(localizeHref("de", "/kontakt")).toBe("/de/kontakt");
    expect(localizeHref("en", "/kontakt#formular")).toBe("/en/kontakt#formular");
  });

  it("leaves anchors and external links alone", () => {
    expect(localizeHref("en", "#direkt")).toBe("#direkt");
    expect(localizeHref("en", "https://example.org/x")).toBe("https://example.org/x");
    expect(localizeHref("en", "//cdn.example.org/x")).toBe("//cdn.example.org/x");
    expect(localizeHref("en", "mailto:a@b.de")).toBe("mailto:a@b.de");
  });
});

describe("stripLocale", () => {
  it.each([
    ["/de", "/"],
    ["/en/", "/"],
    ["/en/kontakt", "/kontakt"],
    ["/de/kontakt/", "/kontakt"],
    ["/kontakt", "/kontakt"],
    ["/fr/kontakt", "/fr/kontakt"],
  ])("%s → %s", (path, expected) => {
    expect(stripLocale(path)).toBe(expected);
  });

  it("recognises only supported locales", () => {
    expect(isLocale("de")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });
});
