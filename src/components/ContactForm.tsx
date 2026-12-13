"use client";

import { useState, type FormEvent } from "react";
import { sendGTMEvent } from "@next/third-parties/google";
import type { Locale } from "@/i18n/routing";
import { adReference, openInNewTab } from "@/lib/lead";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  services: string[];
  /** Name sent to Google Tag Manager with the "generate_lead" event. */
  formName?: string;
  labels: {
    name: string;
    /** Hint shown inside the empty field. */
    namePlaceholder?: string;
    phone: string;
    phonePlaceholder?: string;
    service: string;
    serviceChoose: string;
    serviceOther: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    note: string;
    /** Message parts. "{name}", "{phone}" and "{service}" are replaced. */
    msgIntro: string;
    msgPhone: string;
    msgService: string;
    /** Optional line for the advert name. "{ref}" is replaced. See adReference(). */
    msgRef?: string;
  };
};

/**
 * Simple contact form with no backend. On submit it opens WhatsApp
 * with the visitor's details already typed in.
 */
export default function ContactForm({ locale, services, labels, formName = "contact" }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ref = labels.msgRef ? adReference() : "";
    const lines = [
      labels.msgIntro.replace("{name}", name.trim()),
      labels.msgPhone.replace("{phone}", phone.trim()),
      service ? labels.msgService.replace("{service}", service) : "",
      message.trim(),
      labels.msgRef && ref ? labels.msgRef.replace("{ref}", ref) : "",
    ].filter((line) => line !== "");

    const url = buildWhatsAppLink(lines.join("\n"), locale);
    // Counts the enquiry in Google Tag Manager. No name, phone or message text is sent.
    sendGTMEvent({ event: "generate_lead", method: "whatsapp_form", form_name: formName });
    openInNewTab(url);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="contact-name" className="label">
          {labels.name}
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={80}
          autoComplete="name"
          placeholder={labels.namePlaceholder}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="contact-phone" className="label">
          {labels.phone}
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          required
          maxLength={20}
          autoComplete="tel"
          inputMode="tel"
          dir="ltr"
          placeholder={labels.phonePlaceholder}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="field text-start rtl:text-right"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="contact-service" className="label">
          {labels.service}
        </label>
        <select
          id="contact-service"
          name="service"
          value={service}
          onChange={(event) => setService(event.target.value)}
          className={`field ${service ? "" : "text-muted"}`}
        >
          <option value="">{labels.serviceChoose}</option>
          {services.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
          <option value={labels.serviceOther}>{labels.serviceOther}</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className="label">
          {labels.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={3}
          maxLength={800}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={labels.messagePlaceholder}
          aria-describedby="contact-note"
          className="field resize-y"
        />
      </div>

      <button type="submit" className="btn btn-green w-full sm:col-span-2">
        <WhatsAppIcon size={24} className="shrink-0" />
        {labels.submit}
        <Icon name="arrowRight" size={20} className="rtl:rotate-180" />
      </button>
      <p id="contact-note" className="text-center text-sm text-muted sm:col-span-2">
        {labels.note}
      </p>
    </form>
  );
}
