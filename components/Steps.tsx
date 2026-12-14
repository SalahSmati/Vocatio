type StepItem = {
  title: string;
  description?: string;
};

type StepsProps = {
  steps: readonly StepItem[];
  orientation?: "vertical" | "horizontal";
};

export function Steps({ steps, orientation = "vertical" }: StepsProps) {
  if (orientation === "horizontal") {
    return (
      <ol className="grid gap-6 md:grid-cols-5">
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            <div className="flex items-center gap-3 md:flex-col md:items-start">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-heading font-semibold text-navy">
                {index + 1}
              </span>
              {index < steps.length - 1 ? (
                <span className="hidden h-px flex-1 bg-line md:absolute md:left-12 md:top-5 md:block md:w-[calc(100%-2rem)]" aria-hidden="true" />
              ) : null}
              <div className="md:mt-3">
                <h3 className="text-base font-semibold">{step.title}</h3>
                {step.description ? <p className="mt-2 text-sm text-muted">{step.description}</p> : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="space-y-6">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold font-heading font-semibold text-navy">
            {index + 1}
          </span>
          <div className="pt-1">
            <h3 className="text-base font-semibold">{step.title}</h3>
            {step.description ? <p className="mt-2 text-muted">{step.description}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
