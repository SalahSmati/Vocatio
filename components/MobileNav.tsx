"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/content/navigation";
import { ui } from "@/content/ui";

type MobileNavProps = {
  items: NavItem[];
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  isActive: (href: string) => boolean;
};

export function MobileNav({ items, open, onToggle, onClose, isActive }: MobileNavProps) {
  return (
    <>
      <button
        type="button"
        className="inline-flex items-center justify-center rounded-md border border-line p-2 text-navy lg:hidden"
        aria-label={open ? ui.closeMenu : ui.openMenu}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={onToggle}
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      {open ? (
        <nav id="mobile-nav" aria-label={ui.mobileNav} className="absolute left-0 top-full w-full border-b border-line bg-white shadow-sm lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {items.map((item) => {
              const active = isActive(item.href);
              const isContact = item.href === "/kontakt";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={[
                    isContact
                      ? "btn-primary mt-2 w-full"
                      : "rounded-md px-3 py-2 text-sm font-medium text-navy hover:bg-surface",
                    !isContact && active ? "underline decoration-gold decoration-2 underline-offset-8" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </>
  );
}
