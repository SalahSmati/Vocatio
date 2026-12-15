"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/navigation";
import { ui } from "@/content/ui";
import { MobileNav } from "@/components/MobileNav";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { localizeHref, stripLocale, type Locale } from "@/lib/i18n";

type HeaderNavProps = {
  lang: Locale;
  items: NavItem[];
};

export function HeaderNav({ lang, items }: HeaderNavProps) {
  const pathname = stripLocale(usePathname());
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="hidden items-center gap-4 lg:flex xl:gap-6">
        <nav aria-label={ui[lang].mainNav} className="flex items-center gap-4 xl:gap-6">
          {items
            .filter((item) => item.href !== "/kontakt")
            .map((item) => (
              <Link
                key={item.href}
                href={localizeHref(lang, item.href)}
                className={[
                  "whitespace-nowrap text-sm font-medium text-navy transition-colors hover:text-navy-700",
                  isActive(item.href) ? "underline decoration-gold decoration-2 underline-offset-8" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          <Link href={localizeHref(lang, "/kontakt")} className="btn-primary whitespace-nowrap px-5 py-2.5 xl:ml-2">
            {ui[lang].contact}
          </Link>
        </nav>
        <LanguageSwitcher lang={lang} />
      </div>

      <MobileNav
        lang={lang}
        items={items}
        open={open}
        onToggle={() => setOpen((value) => !value)}
        onClose={() => setOpen(false)}
        isActive={isActive}
      />
    </>
  );
}
