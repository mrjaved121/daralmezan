"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  labels: { label: string; placeholder: string; send: string; hint: string };
};

/** "Something else? Type your question" bar. Opens WhatsApp with the typed text. */
export default function AskBox({ locale, labels }: Props) {
  const [question, setQuestion] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = buildWhatsAppLink(question, locale);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg bg-white p-6 shadow-card sm:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-10">
        <label htmlFor="ask-question" className="shrink-0 text-2xl leading-snug font-bold lg:w-72">
          {labels.label}
        </label>
        <div className="flex-1">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="ask-question"
              name="question"
              type="text"
              required
              maxLength={500}
              autoComplete="off"
              enterKeyHint="send"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={labels.placeholder}
              aria-describedby="ask-hint"
              className="field min-h-14 flex-1"
            />
            <button type="submit" className="btn btn-green">
              <WhatsAppIcon size={24} className="shrink-0" />
              {labels.send}
            </button>
          </div>
          <p id="ask-hint" className="mt-2.5 text-sm text-muted">
            {labels.hint}
          </p>
        </div>
      </div>
    </form>
  );
}
