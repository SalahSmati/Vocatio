type AccordionItem = {
  question: string;
  answer: string;
};

type AccordionGroup = {
  title: string;
  items: readonly AccordionItem[];
};

type AccordionProps = {
  groups: readonly AccordionGroup[];
};

export function Accordion({ groups }: AccordionProps) {
  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="mb-4">{group.title}</h3>
          <div className="space-y-3">
            {group.items.map((item) => (
              <details key={item.question} className="group rounded-[var(--radius-card)] border border-line bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-navy [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span className="shrink-0 text-gold transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="border-t border-line px-5 py-4 text-muted">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
