type TimelineItem = {
  id?: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  afterItems?: readonly string[];
};

type TimelineProps = {
  items: readonly TimelineItem[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="relative space-y-10 border-l border-line pl-8">
      {items.map((item) => (
        <li key={item.id ?? item.title} id={item.id} className="relative scroll-mt-28">
          <span className="absolute -left-[2.35rem] mt-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-white" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-gold" />
          </span>
          <h3>{item.title}</h3>
          {item.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-muted">
              {paragraph}
            </p>
          ))}
          {item.items ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              {item.items.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          ) : null}
          {item.afterItems?.map((paragraph) => (
            <p key={paragraph} className="mt-3 text-muted">
              {paragraph}
            </p>
          ))}
        </li>
      ))}
    </ol>
  );
}
