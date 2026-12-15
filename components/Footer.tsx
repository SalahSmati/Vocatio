"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerColumns } from "@/content/navigation";
import { footerTaglines, site, siteText } from "@/content/site";
import { WaveDivider } from "@/components/WaveDivider";
import { localizeHref, stripLocale, type Locale } from "@/lib/i18n";

export function Footer({ lang }: { lang: Locale }) {
  const pathname = stripLocale(usePathname());
  const text = siteText[lang];
  const tagline = footerTaglines[lang][pathname] ?? text.claim;

  return (
    <footer className="bg-navy text-white">
      <WaveDivider />
      <div className="container-page pb-10 pt-2 sm:pt-4">
        <p className="text-center font-heading text-lg font-semibold text-gold sm:text-xl">{tagline}</p>

        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <p className="font-heading text-xl font-bold tracking-[0.08em]">{site.name}</p>
            <p className="mt-3 text-sm text-white/75">{text.claim}</p>
            <p className="mt-4 font-heading text-sm font-semibold text-gold">
              {text.claimBox}
            </p>
          </div>

          {footerColumns[lang].map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{column.title}</h2>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.href}-${link.label}`}>
                    <Link href={localizeHref(lang, link.href)} className="text-sm text-white/75 transition-colors hover:text-gold">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 border-t border-white/15 pt-6 text-center text-sm text-white/60">
          © {site.year} {site.name}. {text.rights}
        </p>
      </div>
    </footer>
  );
}
