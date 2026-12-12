import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { Service } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { formatPrice, href, pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";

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
          <Icon name="clock" size={16} />
          {t("aboutDays", { days: service.durationDays })}
        </li>
      ) : null}
    </ul>
  );
}

type Props = {
  service: Service;
  locale: Locale;
  /** Heading level for the card title. Defaults to h3. */
  as?: "h2" | "h3" | "h4";
};

export default async function ServiceCard({ service, locale, as: Heading = "h3" }: Props) {
  const t = await getTranslations("Common");
  const title = pick(locale, service.titleEn, service.titleAr);
  const short = pick(locale, service.shortEn, service.shortAr);
  const message = pick(locale, service.whatsappMessageEn, service.whatsappMessageAr);
  const detailsHref = href(locale, `/services/${service.slug}`);

  return (
    <article className="card card-hover flex h-full flex-col p-5 md:p-6">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border-2 border-line bg-cream text-navy"
        >
          <Icon name={service.icon} size={26} />
        </span>
        <Heading className="card-title pt-1.5">{title}</Heading>
      </div>

      <p className="mt-3">{short}</p>

      <ServiceBadges service={service} className="mt-4" />

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
        <a
          href={buildWhatsAppLink(message, locale)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("askAbout", { title })}
          className="btn btn-wa min-w-[210px] flex-1 px-4"
        >
          <WhatsAppIcon size={22} />
          {t("askOnWhatsApp")}
        </a>
        <Link
          href={detailsHref}
          aria-label={t("detailsFor", { title })}
          className="link inline-flex min-h-[48px] items-center gap-1.5 px-1"
        >
          {t("details")}
          <Icon name="arrowRight" size={20} className="rtl:rotate-180" />
        </Link>
      </div>
    </article>
  );
}
