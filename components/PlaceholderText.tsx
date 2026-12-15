import { Placeholder } from "@/components/Placeholder";
import { placeholders } from "@/content/site";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { parsePlaceholders, resolvePlaceholder } from "@/lib/placeholders";

type PlaceholderTextProps = {
  value: string;
  lang: Locale;
};

const linkClass = "font-medium text-navy underline underline-offset-2 hover:text-gold";

/**
 * Renders content text and fills its `{key}` tokens with the owner's data (content/business.ts).
 * Tokens without data show the brief's visibly marked placeholder text.
 */
export function PlaceholderText({ value, lang }: PlaceholderTextProps) {
  return (
    <>
      {parsePlaceholders(value).map((segment, index) => {
        if (segment.type === "text") return <span key={index}>{segment.value}</span>;

        const resolved = resolvePlaceholder(lang, segment.key);
        if (!resolved) {
          return <Placeholder key={index} value={placeholders[lang][segment.key]} title={ui[lang].placeholderTitle} />;
        }
        if (resolved.kind === "email") {
          return <a key={index} href={`mailto:${resolved.value}`} className={linkClass}>{resolved.value}</a>;
        }
        if (resolved.kind === "phone") {
          return <a key={index} href={`tel:${resolved.value.replace(/[^\d+]/g, "")}`} className={linkClass}>{resolved.value}</a>;
        }
        return <span key={index}>{resolved.value}</span>;
      })}
    </>
  );
}
