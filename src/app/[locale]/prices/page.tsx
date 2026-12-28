import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { categories, getServicesByCategory, servicePath } from "@/data/services";
import { routing } from "@/i18n/routing";
import { formatPrice, href, pick } from "@/lib/format";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import LastChecked from "@/components/LastChecked";
import PageHero from "@/components/PageHero";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/prices">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: "/prices",
    title: t("pricesTitle"),
    description: t("pricesDescription"),
  });
}

export default async function PricesPage({ params }: PageProps<"/[locale]/prices">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("PricesPage");
  const tn = await getTranslations("Nav");
  const tm = await getTranslations("Meta");

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1")}
        sub={t("sub")}
        crumbs={[{ label: tn("prices"), path: "/prices" }]}
      />

      <section className="section">
        <div className="wrap max-w-5xl">
          <p className="rounded-lg bg-surface p-5 leading-relaxed font-semibold">{t("note")}</p>

          <div className="card mt-6 overflow-hidden shadow-card">
            <table className="w-full border-collapse text-start max-[389px]:text-sm">
              <caption className="sr-only">{t("tableCaption")}</caption>
              <thead>
                <tr className="bg-navy text-white">
                  <th scope="col" className="px-4 py-4 text-start text-sm font-bold md:px-6">
                    {t("colService")}
                  </th>
                  <th scope="col" className="px-2 py-4 sm:px-3 text-start text-sm font-bold md:px-6">
                    {t("colPrice")}
                  </th>
                  <th scope="col" className="px-2 py-4 sm:px-3 text-start text-sm font-bold md:px-6">
                    {t("colTime")}
                  </th>
                </tr>
              </thead>
              {categories.map((category) => (
                <tbody key={category.id}>
                  <tr className="border-t border-line bg-surface">
                    <th
                      scope="colgroup"
                      colSpan={3}
                      className="px-4 py-3 text-start font-bold text-gold-ink md:px-6"
                    >
                      {pick(locale, category.titleEn, category.titleAr)}
                    </th>
                  </tr>
                  {getServicesByCategory(category.id).map((service) => {
                    const title = pick(locale, service.titleEn, service.titleAr);
                    const message = pick(
                      locale,
                      service.whatsappMessageEn,
                      service.whatsappMessageAr,
                    );
                    return (
                      <tr key={service.slug} className="border-t border-line">
                        <th scope="row" className="px-4 py-3 text-start font-semibold md:px-6">
                          <Link
                            href={href(locale, servicePath(service.slug))}
                            className="inline-flex min-h-11 items-center underline-offset-4 hover:text-gold-ink hover:underline"
                          >
                            {title}
                          </Link>
                        </th>
                        <td className="px-2 py-3 sm:px-3 md:px-6">
                          {service.priceFrom !== null ? (
                            <span className="inline-flex min-h-11 items-center font-bold text-navy">
                              {formatPrice(service.priceFrom)}
                            </span>
                          ) : (
                            <a
                              href={buildWhatsAppLink(message, locale)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={t("askPriceFor", { title })}
                              className="link inline-flex min-h-11 items-center"
                            >
                              {t("askPrice")}
                            </a>
                          )}
                        </td>
                        <td className="px-2 py-3 sm:px-3 md:px-6">
                          <span className="inline-flex min-h-11 items-center text-muted">
                            {service.durationDays !== null
                              ? t("days", { days: service.durationDays })
                              : t("timeDepends")}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              ))}
            </table>
          </div>
          <LastChecked locale={locale} className="mt-4 text-sm text-muted" />
        </div>
      </section>

      <CtaBand locale={locale} title={t("ctaTitle")} text={t("ctaText")} />

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/prices",
          name: tm("pricesTitle"),
          description: tm("pricesDescription"),
        })}
      />
    </>
  );
}
