"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import type { ComponentProps } from "react";
import { defaultLocale, isLocale, localizeHref } from "@/lib/i18n";

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** next/link that prefixes internal paths with the current locale. */
export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const params = useParams<{ lang?: string }>();
  const lang = params.lang && isLocale(params.lang) ? params.lang : defaultLocale;
  return <Link href={localizeHref(lang, href)} {...props} />;
}
