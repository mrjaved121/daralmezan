type Step = { title: string; text?: string };

type Props = {
  steps: Step[];
  /** "cards": boxes side by side. "list": one under the other. */
  layout?: "cards" | "list";
  /** Heading level for step titles in the "cards" layout. */
  as?: "h2" | "h3";
  /** Use cream cards (for white sections). Default is white cards. */
  cream?: boolean;
};

function StepNumber({ value }: { value: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-navy text-[20px] leading-none font-extrabold text-gold"
    >
      {value}
    </span>
  );
}

/** Numbered steps. Used for "How it works", "Why people choose us" and service steps. */
export default function Steps({ steps, layout = "cards", as: Heading = "h3", cream = false }: Props) {
  if (layout === "list") {
    return (
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-4">
            <StepNumber value={index + 1} />
            <div className="pt-1.5">
              <p className={step.text ? "font-bold text-navy" : ""}>{step.title}</p>
              {step.text ? <p className="mt-1">{step.text}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  const columns = steps.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3";

  return (
    <ol className={`grid gap-4 md:gap-5 ${columns}`}>
      {steps.map((step, index) => (
        <li key={step.title} className={`card p-6 ${cream ? "card-cream" : ""}`}>
          <StepNumber value={index + 1} />
          <Heading className="card-title mt-4">{step.title}</Heading>
          {step.text ? <p className="mt-2">{step.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}
