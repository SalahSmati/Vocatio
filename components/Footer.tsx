"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { footerColumns } from "@/content/navigation";
import { footerTaglines, site } from "@/content/site";
import { WaveDivider } from "@/components/WaveDivider";

export function Footer() {
  const pathname = usePathname();
  const tagline = footerTaglines[pathname] ?? site.claim;

  return (
    <footer className="bg-navy text-white">
      <WaveDivider />
      <div className="container-page pb-10 pt-2 sm:pt-4">
        <p className="text-center font-heading text-lg font-semibold text-gold sm:text-xl">{tagline}</p>

        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <p className="font-heading text-xl font-bold tracking-[0.08em]">{site.name}</p>
            <p className="mt-3 text-sm text-white/75">{site.claim}</p>
            <p className="mt-4 border-l-4 border-gold bg-white/5 p-3 font-heading text-sm font-semibold">
              {site.claimBox}
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white">{column.title}</h2>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={`${column.title}-${link.href}-${link.label}`}>
                    <Link href={link.href} className="text-sm text-white/75 transition-colors hover:text-gold">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-12 border-t border-white/15 pt-6 text-center text-sm text-white/60">
          © {site.year} {site.name}. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
