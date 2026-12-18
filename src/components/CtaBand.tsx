import type { Locale } from "@/i18n/routing";
import WhatsAppButton from "@/components/WhatsAppButton";

type Props = {
  locale: Locale;
  title: string;
  text: string;
  /** Ready WhatsApp message. Uses the general greeting when not set. */
  message?: string;
  /** Override the default WhatsApp button label. */
  buttonLabel?: string;
  /** "bar": white bar on grey (inner pages). "navy": full-width navy band (home). */
  variant?: "bar" | "navy";
  /** The section above is grey too, so no space is needed on top. */
  joined?: boolean;
};

/** Call to action with a WhatsApp button. */
export default function CtaBand({
  locale,
  title,
  text,
  message,
  buttonLabel,
  variant = "bar",
  joined = false,
}: Props) {
  if (variant === "navy") {
    return (
      <section className="panel-navy">
        <div className="wrap section flex flex-col items-center text-center">
          <span aria-hidden="true" className="rule-gold mb-6" />
          <h2 className="section-title max-w-3xl">{title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-navy">{text}</p>
          <WhatsAppButton
            locale={locale}
            message={message}
            variant="bright"
            className="mt-8 w-full sm:w-auto"
          >
            {buttonLabel}
          </WhatsAppButton>
        </div>
      </section>
    );
  }

  return (
    <section className={`bg-surface pb-16 lg:pb-24 ${joined ? "" : "pt-16 lg:pt-24"}`}>
      <div className="wrap">
        <div className="flex flex-col items-center gap-5 rounded-lg bg-white p-6 text-center shadow-card md:flex-row md:justify-between md:p-8 md:text-start">
          <div>
            <h2 className="text-2xl">{title}</h2>
            <p className="mt-1.5 text-muted">{text}</p>
          </div>
          <WhatsAppButton
            locale={locale}
            message={message}
            className="w-full shrink-0 md:w-auto"
          >
            {buttonLabel}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
