import type { LucideIcon } from "lucide-react";
import Link from "next/link";

export type IconRowItem = {
  icon: LucideIcon;
  label: string;
  description?: string;
  href: string;
};

type IconRowProps = {
  heading?: string;
  items: readonly IconRowItem[];
};

const lgCols: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

export function IconRow({ heading, items }: IconRowProps) {
  const lgCol = lgCols[items.length] ?? "lg:grid-cols-5";
  return (
    <section className="border-y border-line bg-white py-10">
      <div className="container-page">
        {heading ? <h2 className="text-center">{heading}</h2> : null}
        <ul className={["grid gap-6 grid-cols-2 md:grid-cols-3", heading ? "mt-8" : "", lgCol].filter(Boolean).join(" ")}>
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={`${item.label}-${item.href}`}>
                <Link href={item.href} className="group flex flex-col items-center gap-3 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-navy transition-colors group-hover:border-gold group-hover:text-navy-700">
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-navy">{item.label}</span>
                  {item.description ? <span className="text-sm text-muted">{item.description}</span> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
