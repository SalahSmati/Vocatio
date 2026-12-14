import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  surface?: boolean;
  className?: string;
};

export function Section({ id, children, surface = false, className = "" }: SectionProps) {
  return (
    <section id={id} className={["section", surface ? "bg-surface" : "bg-white", className].filter(Boolean).join(" ")}>
      <div className="container-page">{children}</div>
    </section>
  );
}
