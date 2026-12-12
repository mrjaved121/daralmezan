"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  labels: { label: string; placeholder: string; send: string; hint: string };
};

/** "Something else? Type your question" box. Opens WhatsApp with the typed text. */
export default function AskBox({ locale, labels }: Props) {
  const [question, setQuestion] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = buildWhatsAppLink(question, locale);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  }

  return (
    <form onSubmit={onSubmit} className="card p-4 md:p-5">
      <label htmlFor="ask-question" className="label text-[19px] font-extrabold">
        {labels.label}
      </label>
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
          className="field flex-1"
        />
        <button type="submit" className="btn btn-wa sm:px-7">
          <WhatsAppIcon size={22} />
          {labels.send}
        </button>
      </div>
      <p id="ask-hint" className="mt-2 text-[15px] text-muted">
        {labels.hint}
      </p>
    </form>
  );
}
