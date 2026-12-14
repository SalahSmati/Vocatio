import { Check } from "lucide-react";

type CheckListProps = {
  items: string[];
  className?: string;
};

export function CheckList({ items, className = "" }: CheckListProps) {
  return (
    <ul className={["space-y-3", className].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
