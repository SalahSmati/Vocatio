import { z } from "zod";
import { contactInterestOptions } from "@/content/site";

export const contactSchema = z.object({
  name: z.string().trim().min(1, { error: "Bitte geben Sie Ihren Namen ein." }),
  company: z.string().trim().optional(),
  email: z.email({ error: "Bitte geben Sie eine gültige E-Mail-Adresse ein." }),
  phone: z.string().trim().optional(),
  interest: z.enum(contactInterestOptions, {
    error: "Bitte wählen Sie ein Anliegen aus.",
  }),
  message: z.string().trim().min(1, { error: "Bitte geben Sie Ihre Nachricht ein." }),
  privacy: z.literal("on", {
    error: "Bitte nehmen Sie die Datenschutzerklärung zur Kenntnis.",
  }),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "company" | "email" | "phone" | "interest" | "message" | "privacy", string>>;
  values?: Partial<Record<"name" | "company" | "email" | "phone" | "interest" | "message", string>>;
};

export const initialContactFormState: ContactFormState = { status: "idle" };
