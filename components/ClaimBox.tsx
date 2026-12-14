import type { ReactNode } from "react";

type ClaimBoxProps = {
  children: ReactNode;
  className?: string;
};

export function ClaimBox({ children, className = "" }: ClaimBoxProps) {
  return <div className={["claim", className].filter(Boolean).join(" ")}>{children}</div>;
}
