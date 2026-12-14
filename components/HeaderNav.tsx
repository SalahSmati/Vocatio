"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavItem } from "@/content/navigation";
import { ui } from "@/content/ui";
import { MobileNav } from "@/components/MobileNav";

type HeaderNavProps = {
  items: NavItem[];
  contactLabel: string;
};

export function HeaderNav({ items, contactLabel }: HeaderNavProps) {
  const pathname = usePathname();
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
      <nav aria-label={ui.mainNav} className="hidden items-center gap-6 lg:flex">
        {items
          .filter((item) => item.href !== "/kontakt")
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "text-sm font-medium text-navy transition-colors hover:text-navy-700",
                isActive(item.href) ? "underline decoration-gold decoration-2 underline-offset-8" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        <Link href="/kontakt" className="btn-primary ml-2 px-5 py-2.5">
          {contactLabel}
        </Link>
      </nav>

      <MobileNav
        items={items}
        open={open}
        onToggle={() => setOpen((value) => !value)}
        onClose={() => setOpen(false)}
        isActive={isActive}
      />
    </>
  );
}
