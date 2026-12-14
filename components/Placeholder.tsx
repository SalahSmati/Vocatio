type PlaceholderProps = {
  value: string;
  as?: "span" | "div";
  className?: string;
};

export function Placeholder({ value, as = "span", className = "" }: PlaceholderProps) {
  const Tag = as;

  return (
    <Tag
      className={[
        "inline-block rounded border border-dashed border-gold bg-gold/10 px-2 py-0.5 text-[0.95em] text-navy",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      title="Platzhalter – vor Veröffentlichung durch echte Angabe ersetzen"
    >
      {value}
    </Tag>
  );
}
