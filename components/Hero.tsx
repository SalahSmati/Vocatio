import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LocaleLink } from "@/components/LocaleLink";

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

/**
 * Mockup hero: full-width photo on the right, fading to white on the left,
 * with navy headline, a second navy heading line, a short intro and pill buttons.
 */
export function Hero({ title, subline, intro, actions, imageSrc, imageAlt, priority = false }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[64%]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 64vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent lg:bg-gradient-to-r lg:from-white lg:from-[3%] lg:via-white/50 lg:via-[28%] lg:to-transparent lg:to-[65%]"
          aria-hidden="true"
        />
      </div>

      <div className="container-page relative flex items-center pb-12 pt-2 lg:min-h-[540px] lg:py-20">
        <div className="max-w-xl">
          <h1>{title}</h1>
          <p className="mt-2 font-heading text-xl font-bold leading-snug text-navy sm:text-2xl lg:text-[1.9rem]">
            {subline}
          </p>
          <p className="mt-5 max-w-md text-base text-ink/80 sm:text-lg">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {actions.map((action) =>
              action.variant === "secondary" ? (
                <LocaleLink key={`${action.href}-${action.label}`} href={action.href} className="btn-light">
                  {action.label}
                </LocaleLink>
              ) : (
                <LocaleLink key={`${action.href}-${action.label}`} href={action.href} className="btn-primary">
                  {action.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LocaleLink>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
