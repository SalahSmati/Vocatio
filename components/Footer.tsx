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
  // Legal pages carry no tagline in the mockup (tiles 14 and 15).
  const tagline: string | undefined = footerTaglines[lang][pathname];
  const legalLinks = [...(footerColumns[lang].at(-1)?.links ?? [])].reverse();

  return (
    <footer className="bg-navy text-white">
      <WaveDivider />
      <div className="container-page pb-8 pt-2 sm:pt-4">
        {tagline ? (
          <p className="text-balance text-center font-heading text-lg font-bold text-white sm:text-xl">{tagline}</p>
        ) : null}

        <div
          className={[
            "grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1.1fr_0.8fr_0.8fr] lg:gap-8",
            tagline ? "mt-12" : "mt-2",
          ].join(" ")}
        >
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
                    <Link href={localizeHref(lang, link.href)} className="whitespace-nowrap text-sm text-white/75 transition-colors hover:text-gold">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 border-t border-white/15 pt-6 text-sm text-white/60 sm:flex-row sm:justify-between">
          <p>
            © {site.year} {site.name}. {text.rights}
          </p>
          <p className="flex items-center gap-3">
            {legalLinks.map((link, index) => (
              <span key={link.href} className="flex items-center gap-3">
                {index > 0 ? <span aria-hidden="true">|</span> : null}
                <Link href={localizeHref(lang, link.href)} className="text-white/80 underline-offset-4 transition-colors hover:text-gold hover:underline">
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
