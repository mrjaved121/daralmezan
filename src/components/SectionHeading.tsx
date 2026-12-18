type Props = { id: string; eyebrow: string; title: string; subtitle?: string };

/** Centred section title: small gold words above it and a short gold line under it. */
export default function SectionHeading({ id, eyebrow, title, subtitle }: Props) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-title mt-3">
        {title}
      </h2>
      <span aria-hidden="true" className="rule-gold mx-auto mt-5" />
      {subtitle ? <p className="mt-4 text-lg text-muted">{subtitle}</p> : null}
    </div>
  );
}
