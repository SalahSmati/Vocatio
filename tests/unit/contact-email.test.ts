import { describe, expect, it } from "vitest";
import { escapeHtml, renderContactEmail } from "@/lib/contact-email";

const base = {
  name: "Erika Muster",
  company: "Muster GmbH",
  email: "erika@example.org",
  phone: "+49 30 1234-5",
  interest: "Personalvermittlung",
  message: "Hallo,\nwir suchen Verstärkung.",
  lang: "de" as const,
  receivedAt: new Date("2026-12-15T09:30:00Z"),
  siteUrl: "https://vocatio.example",
};

describe("renderContactEmail", () => {
  it("builds subject, text and html with all details", () => {
    const mail = renderContactEmail(base);
    expect(mail.subject).toBe("Kontaktformular: Personalvermittlung");
    expect(mail.text).toContain("Unternehmen: Muster GmbH");
    expect(mail.text).toContain("15. Dezember 2026 um 10:30");
    expect(mail.html).toContain('href="mailto:erika@example.org"');
    expect(mail.html).toContain('href="tel:+493012345"');
    expect(mail.html).toContain("Hallo,<br>wir suchen Verstärkung.");
    expect(mail.html).toContain("Antworten an Erika Muster");
  });

  it("escapes visitor input in the html", () => {
    const mail = renderContactEmail({ ...base, name: '<script>alert("x")</script>', message: "<b>fett</b> & mehr" });
    expect(mail.html).not.toContain("<script>");
    expect(mail.html).toContain("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
    expect(mail.html).toContain("&lt;b&gt;fett&lt;/b&gt; &amp; mehr");
  });

  it("omits empty optional rows and names the visitor language", () => {
    const mail = renderContactEmail({ ...base, company: "", phone: " ", lang: "en" });
    expect(mail.html).not.toContain(">Unternehmen<");
    expect(mail.html).not.toContain(">Telefon<");
    expect(mail.text).toContain("Telefon: -");
    expect(mail.text).toContain("Sprache: Englisch");
  });

  it("escapes all html special characters", () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  });
});
