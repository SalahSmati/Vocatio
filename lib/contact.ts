import { z } from "zod";
import { contactInterestOptions } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export const contactMessages = {
  de: {
    name: "Bitte geben Sie Ihren Namen ein.",
    email: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    interest: "Bitte wählen Sie ein Anliegen aus.",
    message: "Bitte geben Sie Ihre Nachricht ein.",
    privacy: "Bitte nehmen Sie die Datenschutzerklärung zur Kenntnis.",
    rateLimited: "Zu viele Anfragen. Bitte versuchen Sie es später erneut.",
    invalid: "Bitte prüfen Sie Ihre Angaben.",
    unavailable: "Das Kontaktformular ist derzeit nicht verfügbar. Bitte versuchen Sie es später erneut.",
    success: "Ihre Nachricht wurde gesendet. Vielen Dank!",
    failed: "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
  },
  en: {
    name: "Please enter your name.",
    email: "Please enter a valid email address.",
    interest: "Please select a topic.",
    message: "Please enter your message.",
    privacy: "Please confirm that you have read the privacy policy.",
    rateLimited: "Too many requests. Please try again later.",
    invalid: "Please check your details.",
    unavailable: "The contact form is currently unavailable. Please try again later.",
    success: "Your message has been sent. Thank you!",
    failed: "Your message could not be sent. Please try again later.",
  },
} satisfies Record<Locale, Record<string, string>>;

export function getContactSchema(lang: Locale) {
  const m = contactMessages[lang];
  return z.object({
    name: z.string().trim().min(1, { error: m.name }),
    company: z.string().trim().optional(),
    email: z.email({ error: m.email }),
    phone: z.string().trim().optional(),
    interest: z.enum(contactInterestOptions[lang], { error: m.interest }),
    message: z.string().trim().min(1, { error: m.message }),
    privacy: z.literal("on", { error: m.privacy }),
    website: z.string().max(0).optional(),
  });
}

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "company" | "email" | "phone" | "interest" | "message" | "privacy", string>>;
  values?: Partial<Record<"name" | "company" | "email" | "phone" | "interest" | "message", string>>;
};

export const initialContactFormState: ContactFormState = { status: "idle" };
