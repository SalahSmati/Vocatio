import { z } from "zod";
import { contactInterestOptions } from "@/content/site";
import { contactLimits, contactMessages } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

export function getContactSchema(lang: Locale) {
  const m = contactMessages[lang];
  return z.object({
    name: z.string().trim().min(1, { error: m.name }).max(contactLimits.name, { error: m.tooLong }),
    company: z.string().trim().max(contactLimits.company, { error: m.tooLong }).optional(),
    email: z.email({ error: m.email }).max(contactLimits.email, { error: m.tooLong }),
    phone: z.string().trim().max(contactLimits.phone, { error: m.tooLong }).optional(),
    interest: z.enum(contactInterestOptions[lang], { error: m.interest }),
    message: z.string().trim().min(1, { error: m.message }).max(contactLimits.message, { error: m.tooLong }),
    privacy: z.literal("on", { error: m.privacy }),
    website: z.string().max(0).optional(),
  });
}
