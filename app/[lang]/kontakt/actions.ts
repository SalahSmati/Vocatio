"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { contactInterestOptions } from "@/content/site";
import { contactMessages, initialContactFormState, type ContactFormState } from "@/lib/contact";
import { getContactSchema } from "@/lib/contact-schema";
import { clientIp, createMemoryRateLimiter } from "@/lib/rate-limit";
import { defaultLocale, isLocale } from "@/lib/i18n";

// 5 sent messages per IP per 10 minutes. See lib/rate-limit.ts for multi-instance hosting.
const limiter = createMemoryRateLimiter({ max: 5, windowMs: 10 * 60_000 });

export async function submitContactForm(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const rawLang = String(formData.get("lang") ?? "");
  const lang = isLocale(rawLang) ? rawLang : defaultLocale;
  const m = contactMessages[lang];

  const raw = {
    name: String(formData.get("name") ?? ""),
    company: String(formData.get("company") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    interest: String(formData.get("interest") ?? ""),
    message: String(formData.get("message") ?? ""),
    privacy: String(formData.get("privacy") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  const values = {
    name: raw.name,
    company: raw.company,
    email: raw.email,
    phone: raw.phone,
    interest: raw.interest,
    message: raw.message,
  };

  const headersList = await headers();
  const ip = clientIp(headersList);

  if (raw.website) {
    return initialContactFormState;
  }

  const parsed = getContactSchema(lang).safeParse(raw);
  if (!parsed.success) {
    const errors: ContactFormState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof NonNullable<ContactFormState["errors"]>;
      if (field && !errors[field]) errors[field] = issue.message;
    }
    return { status: "error", message: m.invalid, errors, values };
  }

  // Only valid submissions count towards the limit, so typos never lock a visitor out.
  if (limiter.hit(ip)) {
    return { status: "error", message: m.rateLimited, values };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    return { status: "error", message: m.unavailable, values };
  }

  const { name, company, email, phone, interest, message } = parsed.data;
  // The owner always receives the German label, whatever language the visitor used.
  const interestIndex = (contactInterestOptions[lang] as readonly string[]).indexOf(interest);
  const interestDe = contactInterestOptions.de[interestIndex] ?? interest;

  const body = [
    `Name: ${name}`,
    `Unternehmen: ${company || "-"}`,
    `E-Mail: ${email}`,
    `Telefon: ${phone || "-"}`,
    `Interesse: ${interestDe}`,
    `Sprache: ${lang.toUpperCase()}`,
    "",
    message,
  ].join("\n");

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transport.sendMail({
      // Some providers use a login name that is not an address; SMTP_FROM covers that case.
      from: SMTP_FROM || SMTP_USER,
      to: CONTACT_TO,
      replyTo: email,
      subject: `Kontaktformular: ${interestDe}`,
      text: body,
    });

    return { status: "success", message: m.success };
  } catch {
    return { status: "error", message: m.failed, values };
  }
}
