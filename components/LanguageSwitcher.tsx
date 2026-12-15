"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { locales, localizeHref, stripLocale, type Locale } from "@/lib/i18n";
import { ui } from "@/content/ui";

type LanguageSwitcherProps = {
  lang: Locale;
  className?: string;
  onNavigate?: () => void;
};

/** "DE | EN" switch that keeps the current page (and its #anchor). */
export function LanguageSwitcher({ lang, className = "", onNavigate }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [pathname]);

  const basePath = stripLocale(pathname);

  return (
    <nav aria-label={ui[lang].languageSwitch} className={["flex items-center gap-1 text-sm font-semibold", className].join(" ")}>
      {locales.map((locale, index) => (
        <span key={locale} className="flex items-center gap-1">
          {index > 0 ? <span className="text-line" aria-hidden="true">|</span> : null}
          <Link
            href={`${localizeHref(locale, basePath)}${hash}`}
            hrefLang={locale}
            lang={locale}
            onClick={onNavigate}
            aria-current={locale === lang ? "true" : undefined}
            className={[
              "rounded px-1.5 py-1 uppercase transition-colors",
              locale === lang ? "text-navy underline decoration-gold decoration-2 underline-offset-4" : "text-muted hover:text-navy",
            ].join(" ")}
          >
            {locale}
          </Link>
        </span>
      ))}
    </nav>
  );
}
