import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { categories, getServicesByCategory } from "@/data/services";
import { routing } from "@/i18n/routing";
import { formatPrice, href, pick } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import CtaBand from "@/components/CtaBand";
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

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1")}
        sub={t("sub")}
        crumbs={[{ label: tn("prices"), path: "/prices" }]}
      />

      <section className="section bg-white">
        <div className="wrap max-w-[980px]">
          <p className="card card-cream p-5 font-semibold text-ink md:p-6">{t("note")}</p>

          <div className="card mt-8 overflow-hidden">
            <table className="w-full border-collapse text-start">
              <caption className="sr-only">{t("tableCaption")}</caption>
              <thead>
                <tr className="bg-navy text-white">
                  <th scope="col" className="px-4 py-4 text-start font-extrabold md:px-6">
                    {t("colService")}
                  </th>
                  <th scope="col" className="px-3 py-4 text-start font-extrabold md:px-6">
                    {t("colPrice")}
                  </th>
                  <th scope="col" className="px-3 py-4 text-start font-extrabold md:px-6">
                    {t("colTime")}
                  </th>
                </tr>
              </thead>
              {categories.map((category) => (
                <tbody key={category.id}>
                  <tr className="border-t-2 border-line bg-cream">
                    <th
                      scope="colgroup"
                      colSpan={3}
                      className="px-4 py-3 text-start text-[19px] font-extrabold text-navy md:px-6"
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
                      <tr key={service.slug} className="border-t-2 border-line align-top">
                        <th scope="row" className="px-4 py-3 text-start font-bold md:px-6">
                          <Link
                            href={href(locale, `/services/${service.slug}`)}
                            className="link inline-flex min-h-[44px] items-center"
                          >
                            {title}
                          </Link>
                        </th>
                        <td className="px-3 py-3 md:px-6">
                          {service.priceFrom !== null ? (
                            <span className="inline-flex min-h-[44px] items-center font-extrabold text-ink">
                              {formatPrice(service.priceFrom)}
                            </span>
                          ) : (
                            <a
                              href={buildWhatsAppLink(message, locale)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={t("askPriceFor", { title })}
                              className="link inline-flex min-h-[44px] items-center text-[#0B5F55]"
                            >
                              {t("askPrice")}
                            </a>
                          )}
                        </td>
                        <td className="px-3 py-3 md:px-6">
                          <span className="inline-flex min-h-[44px] items-center">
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
        </div>
      </section>

      <CtaBand locale={locale} title={t("ctaTitle")} text={t("ctaText")} />
    </>
  );
}
