import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Service } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { formatPrice, href, pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";
import { servicePath } from "@/data/services";

/** "From AED X" and "About X days" badges. Each one hides when its value is null. */
export async function ServiceBadges({
  service,
  className = "",
}: {
  service: Service;
  className?: string;
}) {
  const t = await getTranslations("Common");
  if (service.priceFrom === null && service.durationDays === null) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {service.priceFrom !== null ? (
        <li className="badge">{t("fromPrice", { price: formatPrice(service.priceFrom) })}</li>
      ) : null}
      {service.durationDays !== null ? (
        <li className="badge">
          <Icon name="clock" size={14} />
          {t("aboutDays", { days: service.durationDays })}
        </li>
      ) : null}
    </ul>
  );
}

type Props = { service: Service; locale: Locale };

export default async function ServiceCard({ service, locale }: Props) {
  const t = await getTranslations("Common");
  const title = pick(locale, service.titleEn, service.titleAr);
  const short = pick(locale, service.shortEn, service.shortAr);
  const message = pick(locale, service.whatsappMessageEn, service.whatsappMessageAr);

  return (
    <article className="card flex h-full flex-col p-6 shadow-card">
      <span aria-hidden="true" className="icon-tile">
        <Icon name={service.icon} size={24} />
      </span>
      <h3 className="mt-5 text-xl leading-snug">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{short}</p>

      <ServiceBadges service={service} className="mt-4" />

      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6">
        <a
          href={buildWhatsAppLink(message, locale)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("askAbout", { title })}
          className="btn btn-gold btn-sm"
        >
          <WhatsAppIcon size={18} />
          {t("askOnWhatsApp")}
        </a>
        <Link
          href={href(locale, servicePath(service.slug))}
          aria-label={t("detailsFor", { title })}
          className="inline-flex min-h-11 items-center gap-1.5 font-bold hover:text-gold-ink"
        >
          {t("details")}
          <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
}
