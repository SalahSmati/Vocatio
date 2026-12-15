import { ArrowRight } from "lucide-react";
import { LocaleLink } from "@/components/LocaleLink";

type ServiceCardProps = {
  title: string;
  text: string;
  href?: string;
  buttonLabel?: string;
};

export function ServiceCard({ title, text, href, buttonLabel }: ServiceCardProps) {
  return (
    <div className="card flex h-full flex-col">
      <h3>{title}</h3>
      <p className="mt-3 flex-1 text-muted">{text}</p>
      {href && buttonLabel ? (
        <LocaleLink href={href} className="btn-primary mt-6 self-start px-5 py-2.5 text-sm leading-tight max-sm:w-full">
          {buttonLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </LocaleLink>
      ) : null}
    </div>
  );
}
