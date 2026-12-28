import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { categories, getServicesByCategory, servicePath } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { href, pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon from "@/components/Icon";

/**
 * Every service as a numbered card, in the order of the service groups.
 * The last tile is navy and opens WhatsApp for anything that is not listed.
 */
export default async function AllServices({ locale }: { locale: Locale }) {
  const t = await getTranslations("Home");
  const tc = await getTranslations("Common");
  const items = categories.flatMap((category) =>
    getServicesByCategory(category.id).map((service) => ({ service, category })),
  );

  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
      {items.map(({ service, category }, index) => (
        <li key={service.slug}>
          <Link
            href={href(locale, servicePath(service.slug))}
            className="card group relative flex h-full gap-4 p-5 shadow-card transition-colors hover:border-gold sm:block sm:p-6"
          >
            <span
              aria-hidden="true"
              className="absolute end-0 top-0 rounded-se-[7px] rounded-es-lg bg-navy px-3 py-1.5 text-xs leading-4 font-bold text-white"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="icon-tile">
              <Icon name={service.icon} size={24} />
            </span>
            <div className="min-w-0">
              <p className="pe-8 text-xs font-bold text-gold-ink sm:mt-5 sm:pe-0">
                {pick(locale, category.titleEn, category.titleAr)}
              </p>
              <h3 className="mt-1 text-lg leading-snug underline-offset-4 group-hover:underline">
                {pick(locale, service.titleEn, service.titleAr)}
              </h3>
              <p className="mt-2 leading-relaxed text-muted sm:mt-3">
                {pick(locale, service.shortEn, service.shortAr)}
              </p>
            </div>
          </Link>
        </li>
      ))}
      <li className="flex flex-col justify-center gap-3 rounded-lg bg-navy p-6 text-white">
        <p className="text-lg leading-snug font-bold">{t("notListed")}</p>
        <a
          href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 self-start font-bold text-gold-bright underline underline-offset-4"
        >
          {tc("askOnWhatsApp")}
          <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
        </a>
      </li>
    </ul>
  );
}
