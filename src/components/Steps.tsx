import { getTranslations } from "next-intl/server";
import Icon, { type IconKey } from "@/components/Icon";

type Step = { title: string; text?: string; icon?: IconKey };

type Props = {
  steps: Step[];
  /** "cards": a row of cards. "list": one under the other, for short lines. */
  layout?: "cards" | "list";
  /** Heading level for step titles. Not used in "list". */
  as?: "h2" | "h3";
};

/** Numbered steps. */
export default async function Steps({ steps, layout = "cards", as: Heading = "h3" }: Props) {
  const t = await getTranslations("Common");

  if (layout === "list") {
    return (
      <ol className="space-y-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3.5">
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white"
            >
              {index + 1}
            </span>
            <p className="pt-0.5 leading-relaxed text-muted">{step.title}</p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="grid gap-5 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="card p-6">
          <div className="flex items-center justify-between">
            <span className="eyebrow">{t("step", { number: index + 1 })}</span>
            {step.icon ? (
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full bg-navy text-white"
              >
                <Icon name={step.icon} size={20} />
              </span>
            ) : null}
          </div>
          <Heading className="mt-4 text-xl">{step.title}</Heading>
          {step.text ? <p className="mt-3 leading-relaxed text-muted">{step.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}
