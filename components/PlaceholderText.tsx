import { Placeholder } from "@/components/Placeholder";

type PlaceholderTextProps = {
  value: string;
  placeholders: readonly string[];
};

export function PlaceholderText({ value, placeholders }: PlaceholderTextProps) {
  const parts = value.split(new RegExp(`(${placeholders.map((item) => item.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`));
  return (
    <>
      {parts.map((part, index) =>
        placeholders.includes(part) ? (
          <Placeholder key={`${part}-${index}`} value={part} />
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  );
}
