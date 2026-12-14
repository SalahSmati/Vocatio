import Link from "next/link";
import { headerNav } from "@/content/navigation";
import { ui } from "@/content/ui";
import { HeaderNav } from "@/components/HeaderNav";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={ui.homeLogo}>
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="20" cy="20" r="18" stroke="#db9f21" strokeWidth="2" />
        <path d="M12 13L20 28L28 13" stroke="#db9f21" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-heading text-2xl font-bold tracking-[0.08em] text-navy">VOCATIO</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page relative flex h-20 items-center justify-between gap-6">
        <Logo />
        <HeaderNav items={headerNav} contactLabel="Kontakt" />
      </div>
    </header>
  );
}
