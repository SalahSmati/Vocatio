type TimelineItem = {
  title: string;
  text?: string;
  items?: string[];
};

type TimelineProps = {
  items: TimelineItem[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="relative space-y-8 border-l border-line pl-8">
      {items.map((item) => (
        <li key={item.title} className="relative">
          <span className="absolute -left-[2.55rem] mt-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-white" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-gold" />
          </span>
          <h3>{item.title}</h3>
          {item.text ? <p className="mt-2 text-muted">{item.text}</p> : null}
          {item.items && item.items.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              {item.items.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
