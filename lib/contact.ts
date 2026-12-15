/** Client-safe contact form constants (no zod here, so it stays out of the browser bundle). */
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
    tooLong: "Diese Angabe ist zu lang.",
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
    tooLong: "This entry is too long.",
    unavailable: "The contact form is currently unavailable. Please try again later.",
    success: "Your message has been sent. Thank you!",
    failed: "Your message could not be sent. Please try again later.",
  },
} satisfies Record<Locale, Record<string, string>>;

/** Maximum field lengths, shared by the schema and the form's maxLength attributes. */
export const contactLimits = { name: 200, company: 200, email: 254, phone: 50, message: 5000 } as const;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "company" | "email" | "phone" | "interest" | "message" | "privacy", string>>;
  values?: Partial<Record<"name" | "company" | "email" | "phone" | "interest" | "message", string>>;
};

export const initialContactFormState: ContactFormState = { status: "idle" };
