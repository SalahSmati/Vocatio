import type { Locale } from "@/lib/i18n";
import type { DatenschutzContent } from "./types";
import { de } from "./de";
import { en } from "./en";
export type * from "./types";

/** German copy is verbatim from the brief; English is its translation and must keep the same shape. */
export const datenschutz: Record<Locale, DatenschutzContent> = { de, en };
