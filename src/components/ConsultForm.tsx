"use client";

import { useState, type FormEvent } from "react";
import { sendGTMEvent } from "@next/third-parties/google";
import type { Locale } from "@/i18n/routing";
import { adReference, openInNewTab } from "@/lib/lead";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  needs: string[];
  starts: string[];
  labels: {
    name: string;
    phone: string;
    email: string;
    need: string;
    needOther: string;
    start: string;
    submit: string;
    note: string;
    /** Message parts. The words in { } are replaced with the visitor's answers. */
    msgIntro: string;
    msgPhone: string;
    msgEmail: string;
    msgNeed: string;
    msgStart: string;
    msgPage: string;
    msgRef: string;
  };
};

/**
 * Free consultation form shown at the end of every page. No backend:
 * on submit it opens WhatsApp with the visitor's answers already typed in.
 */
export default function ConsultForm({ locale, needs, starts, labels }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+971 ");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("");
  const [start, setStart] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ref = adReference();
    const lines = [
      labels.msgIntro.replace("{name}", name.trim()),
      labels.msgPhone.replace("{phone}", phone.trim()),
      email.trim() ? labels.msgEmail.replace("{email}", email.trim()) : "",
      need ? labels.msgNeed.replace("{need}", need) : "",
      start ? labels.msgStart.replace("{start}", start) : "",
      labels.msgPage.replace("{page}", window.location.pathname),
      ref ? labels.msgRef.replace("{ref}", ref) : "",
    ].filter((line) => line !== "");

    // Counts the enquiry in Google Tag Manager. No name, phone or answers are sent.
    sendGTMEvent({ event: "generate_lead", method: "whatsapp_form", form_name: "consultation" });
    openInNewTab(buildWhatsAppLink(lines.join("\n"), locale));
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3.5" aria-labelledby="consult-section-title">
      <div>
        <label htmlFor="lead-name" className="sr-only">
          {labels.name}
        </label>
        <input
          id="lead-name"
          name="name"
          type="text"
          required
          maxLength={80}
          autoComplete="name"
          placeholder={labels.name}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="lead-phone" className="sr-only">
          {labels.phone}
        </label>
        <input
          id="lead-phone"
          name="phone"
          type="tel"
          dir="ltr"
          required
          minLength={8}
          maxLength={20}
          autoComplete="tel"
          inputMode="tel"
          placeholder={labels.phone}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="lead-email" className="sr-only">
          {labels.email}
        </label>
        <input
          id="lead-email"
          name="email"
          type="email"
          dir="ltr"
          maxLength={120}
          autoComplete="email"
          placeholder={labels.email}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="lead-need" className="sr-only">
          {labels.need}
        </label>
        <select
          id="lead-need"
          name="need"
          value={need}
          onChange={(event) => setNeed(event.target.value)}
          className={`field ${need ? "" : "text-muted"}`}
        >
          <option value="">{labels.need}</option>
          {needs.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
          <option value={labels.needOther}>{labels.needOther}</option>
        </select>
      </div>

      <div>
        <label htmlFor="lead-start" className="sr-only">
          {labels.start}
        </label>
        <select
          id="lead-start"
          name="start"
          value={start}
          onChange={(event) => setStart(event.target.value)}
          className={`field ${start ? "" : "text-muted"}`}
        >
          <option value="">{labels.start}</option>
          {starts.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-green w-full">
        <WhatsAppIcon size={20} />
        {labels.submit}
      </button>

      <p className="text-sm leading-relaxed text-muted">{labels.note}</p>
    </form>
  );
}
