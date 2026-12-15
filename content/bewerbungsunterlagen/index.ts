import type { Locale } from "@/lib/i18n";
import { de } from "./de";
import { en } from "./en";

/** German copy is verbatim from the brief; English is its translation and must keep the same shape. */
export const bewerbungsunterlagen: Record<Locale, typeof de> = { de, en };
