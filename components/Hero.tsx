import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type HeroAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
};

type HeroProps = {
  title: string;
  subline: string;
  intro: string;
  actions: readonly HeroAction[];
  imageSrc: string;
  imageAlt: string;
  priority?: boolean;
};

export function Hero({ title, subline, intro, actions, imageSrc, imageAlt, priority = false }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-page grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div className="order-2 lg:order-1">
          <p className="font-heading text-sm font-semibold uppercase tracking-[0.18em] text-gold">{subline}</p>
          <h1 className="mt-4">{title}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {actions.map((action) => (
              <Link
                key={`${action.href}-${action.label}`}
                href={action.href}
                className={action.variant === "secondary" ? "btn-secondary" : "btn-primary"}
              >
                {action.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        <div className="relative order-1 min-h-[280px] sm:min-h-[380px] lg:order-2 lg:min-h-[520px]">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority={priority}
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent lg:bg-gradient-to-r lg:from-white lg:via-white/30 lg:to-transparent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
