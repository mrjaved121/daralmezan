import Icon from "@/components/Icon";

export type FaqEntry = { question: string; answer: string };

type Props = {
  items: FaqEntry[];
  /** Heading level for each question. Defaults to h3. */
  as?: "h3" | "h4";
};

/** Accordion built with <details>/<summary>. Works without JavaScript. */
export default function Faq({ items, as: Heading = "h3" }: Props) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="group card">
          <summary className="flex min-h-[64px] items-center justify-between gap-4 rounded-[16px] px-5 py-4 md:px-6">
            <Heading className="text-[19px] leading-snug md:text-[20px]">{item.question}</Heading>
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-line bg-cream text-navy transition-transform group-open:rotate-180"
            >
              <Icon name="chevronDown" size={20} />
            </span>
          </summary>
          <p className="px-5 pb-5 md:px-6 md:pb-6">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
