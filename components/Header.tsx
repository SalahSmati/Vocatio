import Image from "next/image";
import Link from "next/link";
import { headerNav } from "@/content/navigation";
import { ui } from "@/content/ui";
import { HeaderNav } from "@/components/HeaderNav";
import { localizeHref, type Locale } from "@/lib/i18n";

function Logo({ lang }: { lang: Locale }) {
  return (
    <Link href={localizeHref(lang, "/")} className="flex items-center" aria-label={ui[lang].homeLogo}>
      <Image
        src="/images/logo-short.png"
        alt="VOCATIO"
        width={1549}
        height={1200}
        priority
        className="h-11 w-auto sm:hidden"
      />
      <Image
        src="/images/logo-long.png"
        alt="VOCATIO"
        width={2339}
        height={552}
        priority
        className="hidden h-10 w-auto sm:block xl:h-11"
      />
    </Link>
  );
}

export function Header({ lang }: { lang: Locale }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-page relative flex h-20 items-center justify-between gap-4 xl:gap-6">
        <Logo lang={lang} />
        <HeaderNav lang={lang} items={headerNav[lang]} />
      </div>
    </header>
  );
}
