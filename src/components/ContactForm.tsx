"use client";

import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  services: string[];
  labels: {
    name: string;
    phone: string;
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
  };
};

/**
 * Simple contact form with no backend. On submit it opens WhatsApp
 * with the visitor's details already typed in.
 */
export default function ContactForm({ locale, services, labels }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      labels.msgIntro.replace("{name}", name.trim()),
      labels.msgPhone.replace("{phone}", phone.trim()),
      service ? labels.msgService.replace("{service}", service) : "",
      message.trim(),
    ].filter((line) => line !== "");

    const url = buildWhatsAppLink(lines.join("\n"), locale);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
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
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="field text-start"
        />
      </div>

      <div>
        <label htmlFor="contact-service" className="label">
          {labels.service}
        </label>
        <select
          id="contact-service"
          name="service"
          value={service}
          onChange={(event) => setService(event.target.value)}
          className="field"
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

      <div>
        <label htmlFor="contact-message" className="label">
          {labels.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          maxLength={800}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={labels.messagePlaceholder}
          aria-describedby="contact-note"
          className="field"
        />
      </div>

      <button type="submit" className="btn btn-wa w-full sm:w-auto sm:px-8">
        <WhatsAppIcon />
        {labels.submit}
      </button>
      <p id="contact-note" className="text-[15px] text-muted">
        {labels.note}
      </p>
    </form>
  );
}
