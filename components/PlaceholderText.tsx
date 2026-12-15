import { Placeholder } from "@/components/Placeholder";
import { placeholders } from "@/content/site";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

type PlaceholderTextProps = {
  value: string;
  lang: Locale;
};

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Renders text and highlights any of the locale's placeholders inside it. */
export function PlaceholderText({ value, lang }: PlaceholderTextProps) {
  const list: string[] = Object.values(placeholders[lang]);
  const parts = value.split(new RegExp(`(${list.map(escape).join("|")})`));
  return (
    <>
      {parts.map((part, index) =>
        list.includes(part) ? (
          <Placeholder key={`${part}-${index}`} value={part} title={ui[lang].placeholderTitle} />
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  );
}
