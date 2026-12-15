import type { LucideIcon } from "lucide-react";
import { LocaleLink } from "@/components/LocaleLink";

export type IconRowItem = {
  icon: LucideIcon;
  label: string;
  description?: string;
  href: string;
};

type IconRowProps = {
  heading?: string;
  items: readonly IconRowItem[];
  /** Numbered process steps joined by a line (Personalvermittlung mockup). */
  numbered?: boolean;
};

// Soft-hyphen hints for long German compounds, so narrow columns break them
// like the mockup ("Unternehmens-/kommunikation") even without a hyphenation dictionary.
const compoundStems = /(Unternehmens|Kommunikations|Bewerbungs|Vorstellungs|Personal)(?=[a-zäöü]{6,})/g;
const withBreakHints = (label: string) => label.replace(compoundStems, "$1\u00AD");

const lgCols: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

export function IconRow({ heading, items, numbered = false }: IconRowProps) {
  const lgCol = lgCols[items.length] ?? "lg:grid-cols-5";
  return (
    <section className="bg-white py-10 lg:py-12">
      <div className="container-page">
        {heading ? <h2 className="text-center text-xl sm:text-2xl">{heading}</h2> : null}
        <ul
          className={[
            "relative mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3",
            heading ? "mt-8" : "",
            lgCol,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {numbered ? (
            <span
              className="absolute left-[10%] right-[10%] top-5 hidden h-px bg-line lg:block"
              aria-hidden="true"
            />
          ) : null}
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={`${item.label}-${item.href}`} className="relative min-w-0 break-words">
                <LocaleLink href={item.href} className="group flex flex-col items-center gap-3 text-center">
                  {numbered ? (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-navy font-heading text-sm font-semibold text-white shadow-[0_0_0_1px_var(--color-line)] transition-colors group-hover:bg-navy-700">
                      {index + 1}
                    </span>
                  ) : (
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-surface transition-colors group-hover:bg-gold/15">
                      <Icon
                        className="h-7 w-7 text-navy transition-colors group-hover:text-gold-600"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  )}
                  <span className="text-sm font-semibold text-navy">{withBreakHints(item.label)}</span>
                  {item.description ? <span className="max-w-[16rem] text-sm text-muted">{item.description}</span> : null}
                </LocaleLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
