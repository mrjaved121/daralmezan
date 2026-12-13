"use client";

import { useState } from "react";
import { sendGTMEvent } from "@next/third-parties/google";
import type { Locale } from "@/i18n/routing";
import { adReference, openInNewTab } from "@/lib/lead";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  /** Name sent to Google Tag Manager with the "generate_lead" event. */
  formName: string;
  /** `short` is the word used for the answer in the WhatsApp message. */
  questions: { label: string; short: string; options: string[] }[];
  labels: {
    /** First and last line of the WhatsApp message. */
    intro: string;
    outro: string;
    submit: string;
    note: string;
    /** Line for the advert name. "{ref}" is replaced. */
    ref: string;
  };
};

/**
 * Enquiry with no typing: the visitor taps one answer per question and
 * WhatsApp opens with the answers ready to send.
 */
export default function QuickQuote({ locale, formName, questions, labels }: Props) {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  function send() {
    const ref = adReference();
    const lines = [
      labels.intro,
      ...questions.flatMap((question, index) =>
        answers[index] ? [`${question.short}: ${answers[index]}`] : [],
      ),
      labels.outro,
      ref ? labels.ref.replace("{ref}", ref) : "",
    ].filter((line) => line !== "");

    // Counts the enquiry in Google Tag Manager. The answers are not sent.
    sendGTMEvent({ event: "generate_lead", method: "whatsapp_form", form_name: formName });
    openInNewTab(buildWhatsAppLink(lines.join("\n"), locale));
  }

  return (
    <div className="card p-5 shadow-card sm:p-8">
      <div className="grid gap-x-8 gap-y-7 lg:grid-cols-3">
        {questions.map((question, index) => (
          <fieldset key={question.label}>
            <legend className="leading-snug font-bold">
              {index + 1}. {question.label}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {question.options.map((option) => {
                const chosen = answers[index] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={chosen}
                    onClick={() =>
                      setAnswers((current) => ({ ...current, [index]: chosen ? "" : option }))
                    }
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-4 py-2 text-start leading-snug font-semibold transition-colors ${
                      chosen
                        ? "border-green-ink bg-green-ink text-white"
                        : "border-line bg-white hover:border-green-ink"
                    }`}
                  >
                    {chosen ? <Icon name="check" size={16} strokeWidth={3.5} className="shrink-0" /> : null}
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-x-5 gap-y-3 border-t border-line pt-6 sm:flex-row sm:items-center">
        <button type="button" onClick={send} className="btn btn-green w-full sm:w-auto">
          <WhatsAppIcon size={24} className="shrink-0" />
          {labels.submit}
          <Icon name="arrowRight" size={20} className="rtl:rotate-180" />
        </button>
        <p className="text-sm leading-relaxed text-muted">{labels.note}</p>
      </div>
    </div>
  );
}
