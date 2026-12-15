"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ui } from "@/content/ui";
import { defaultLocale, isLocale, localizeHref } from "@/lib/i18n";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = params.lang && isLocale(params.lang) ? params.lang : defaultLocale;
  const t = ui[lang].notFound;

  return (
    <div className="container-page section flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h1>{t.title}</h1>
      <p className="mt-4 max-w-xl text-muted">{t.text}</p>
      <Link href={localizeHref(lang, "/")} className="btn-primary mt-8">
        {t.button}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
