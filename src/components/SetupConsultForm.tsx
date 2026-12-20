"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { sendGTMEvent } from "@next/third-parties/google";
import type { Locale } from "@/i18n/routing";
import { adReference, openInNewTab } from "@/lib/lead";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon, type IconKey } from "@/components/Icon";

type Props = {
  locale: Locale;
  /** Name sent to Google Tag Manager with the "generate_lead" event. */
  formName: string;
  activities: string[];
  routes: string[];
  labels: {
    title: string;
    name: string;
    phone: string;
    activity: string;
    activityOther: string;
    route: string;
    submit: string;
    note: string;
    /** Message parts. "{name}", "{phone}", "{activity}", "{route}" and "{ref}" are replaced. */
    msgIntro: string;
    msgPhone: string;
    msgActivity: string;
    msgRoute: string;
    msgRef: string;
  };
  /**
   * Optional extra questions as dropdowns, such as the number of visas or when to start.
   * Each answer is added to the WhatsApp message as `msg` with "{answer}" replaced.
   */
  extra?: { id: string; label: string; options: string[]; msg: string; icon?: IconKey }[];
};

/** A field with its icon inside, at the start. The label is read by screen readers. */
function Field({ id, label, icon, children }: { id: string; label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted"
      >
        {icon}
      </span>
      {children}
    </div>
  );
}

/**
 * Consultation form for the business setup landing page. No backend:
 * on submit it opens WhatsApp with the visitor's answers already typed in.
 */
export default function SetupConsultForm({ locale, formName, activities, routes, labels, extra = [] }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [activity, setActivity] = useState("");
  const [route, setRoute] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ref = adReference();
    const lines = [
      labels.msgIntro.replace("{name}", name.trim()),
      labels.msgPhone.replace("{phone}", phone.trim()),
      activity ? labels.msgActivity.replace("{activity}", activity) : "",
      route ? labels.msgRoute.replace("{route}", route) : "",
      ...extra.map((item) => (answers[item.id] ? item.msg.replace("{answer}", answers[item.id]) : "")),
      ref ? labels.msgRef.replace("{ref}", ref) : "",
    ].filter((line) => line !== "");

    // Counts the enquiry in Google Tag Manager. No name, phone or answers are sent.
    sendGTMEvent({ event: "generate_lead", method: "whatsapp_form", form_name: formName });
    openInNewTab(buildWhatsAppLink(lines.join("\n"), locale));
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3.5" aria-labelledby="consult-title">
      <Field id="consult-name" label={labels.name} icon={<Icon name="user" size={20} />}>
        <input
          id="consult-name"
          name="name"
          type="text"
          required
          maxLength={80}
          autoComplete="name"
          placeholder={labels.name}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="field ps-11"
        />
      </Field>

      <Field id="consult-phone" label={labels.phone} icon={<WhatsAppIcon size={19} />}>
        <input
          id="consult-phone"
          name="phone"
          type="tel"
          required
          maxLength={20}
          autoComplete="tel"
          inputMode="tel"
          placeholder={labels.phone}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          className="field ps-11"
        />
      </Field>

      <Field id="consult-activity" label={labels.activity} icon={<Icon name="briefcase" size={20} />}>
        <select
          id="consult-activity"
          name="activity"
          value={activity}
          onChange={(event) => setActivity(event.target.value)}
          className={`field ps-11 ${activity ? "" : "text-muted"}`}
        >
          <option value="">{labels.activity}</option>
          {activities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
          <option value={labels.activityOther}>{labels.activityOther}</option>
        </select>
      </Field>

      {extra.map((item) => (
        <Field
          key={item.id}
          id={`consult-${item.id}`}
          label={item.label}
          icon={<Icon name={item.icon ?? "chevronDown"} size={20} />}
        >
          <select
            id={`consult-${item.id}`}
            name={item.id}
            value={answers[item.id] ?? ""}
            onChange={(event) => setAnswers({ ...answers, [item.id]: event.target.value })}
            className={`field ps-11 ${answers[item.id] ? "" : "text-muted"}`}
          >
            <option value="">{item.label}</option>
            {item.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      ))}

      <fieldset className="pt-1">
        <legend className="label">{labels.route}</legend>
        <div className="grid grid-cols-3 gap-2">
          {routes.map((item) => (
            <label
              key={item}
              className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line px-1.5 text-center text-sm leading-tight font-semibold sm:whitespace-nowrap transition-colors has-[:checked]:border-gold-ink has-[:checked]:bg-gold-soft has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-gold"
            >
              <input
                type="radio"
                name="route"
                value={item}
                checked={route === item}
                onChange={() => setRoute(item)}
                className="size-4 shrink-0 accent-gold-ink focus-visible:outline-none"
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <button type="submit" className="btn btn-gold mt-1 w-full">
        {labels.submit}
        <Icon name="arrowRight" size={20} className="shrink-0 rtl:rotate-180" />
      </button>

      <p className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
        <Icon name="lock" size={18} className="mt-0.5 shrink-0 text-navy" />
        {labels.note}
      </p>
    </form>
  );
}
