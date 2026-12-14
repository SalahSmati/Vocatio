import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
      <p className="mt-3 text-muted">{text}</p>
      {href && buttonLabel ? (
        <Link href={href} className="btn-primary mt-6 self-start">
          {buttonLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
