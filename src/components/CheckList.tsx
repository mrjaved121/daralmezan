import Icon from "@/components/Icon";

/** List with gold check marks. */
export default function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 leading-relaxed text-muted">
          <Icon name="check" size={18} strokeWidth={3} className="mt-1 shrink-0 text-gold-ink" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
