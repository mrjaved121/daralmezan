import Icon from "@/components/Icon";

export type FaqEntry = { question: string; answer: string };

/** Accordion built with <details>/<summary>. Works without JavaScript. */
export default function Faq({ items, openFirst = false }: { items: FaqEntry[]; openFirst?: boolean }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <details key={item.question} open={openFirst && index === 0} className="card group">
          <summary className="flex items-center justify-between gap-4 p-5">
            <h3 className="text-lg leading-snug">{item.question}</h3>
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-green-soft text-green-ink transition-transform group-open:rotate-45"
            >
              <Icon name="plus" size={18} strokeWidth={3} />
            </span>
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
