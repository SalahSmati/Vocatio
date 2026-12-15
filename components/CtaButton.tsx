import { ArrowRight } from "lucide-react";
import { LocaleLink } from "@/components/LocaleLink";

/** Gold pill call-to-action linking to a localized internal page (default: contact). */
export function CtaButton({ label, href = "/kontakt" }: { label: string; href?: string }) {
  return (
    <LocaleLink href={href} className="btn-primary">
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </LocaleLink>
  );
}
