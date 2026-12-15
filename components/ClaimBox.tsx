import type { ReactNode } from "react";

type ClaimBoxProps = {
  children: ReactNode;
  className?: string;
};

/** Navy claim panel with a short centred gold rule, echoing the mockup's tagline band. */
export function ClaimBox({ children, className = "" }: ClaimBoxProps) {
  return (
    <div className={["claim", className].filter(Boolean).join(" ")}>
      <span className="mx-auto mb-4 block h-0.5 w-10 rounded-full bg-gold" aria-hidden="true" />
      {children}
    </div>
  );
}
