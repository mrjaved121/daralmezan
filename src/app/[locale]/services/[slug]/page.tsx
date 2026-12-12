import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { defaultSteps, serviceDetails } from "@/data/serviceDetails";
import { categories, getRelatedServices, getService, services } from "@/data/services";
import { routing } from "@/i18n/routing";
import { formatPrice, pick } from "@/lib/format";
import { absoluteUrl, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon, { WhatsAppIcon } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ServiceCard, { ServiceBadges } from "@/components/ServiceCard";
import Steps from "@/components/Steps";

type Props = PageProps<"/[locale]/services/[slug]">;

// One static page per service, in both languages.
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!hasLocale(routing.locales, locale) || !service) return {};

  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: `/services/${service.slug}`,
    title: t("serviceTitle", { title: pick(locale, service.titleEn, service.titleAr) }),
    description: t("serviceDescription", {
      short: pick(locale, service.shortEn, service.shortAr),
    }),
  });
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const service = getService(slug);
  if (!hasLocale(routing.locales, locale) || !service) notFound();

  const t = await getTranslations("ServicePage");
  const tc = await getTranslations("Common");
  const tn = await getTranslations("Nav");

  const title = pick(locale, service.titleEn, service.titleAr);
  const short = pick(locale, service.shortEn, service.shortAr);
  const message = pick(locale, service.whatsappMessageEn, service.whatsappMessageAr);
  const documents = pick(locale, service.documentsNeeded.en, service.documentsNeeded.ar);
  const category = categories.find((c) => c.id === service.category);
  const path = `/services/${service.slug}`;

  // Longer text is optional. Fall back to the short line and general steps.
  const detail = serviceDetails[service.slug];
  const about = detail ? pick(locale, detail.aboutEn, detail.aboutAr) : short;
  const whoFor = detail ? pick(locale, detail.whoForEn, detail.whoForAr) : [];
  const steps = detail
    ? pick(locale, detail.stepsEn, detail.stepsAr)
    : pick(locale, defaultSteps.en, defaultSteps.ar);
  const faqItems = (detail?.faqs ?? []).map((item) => ({
    question: pick(locale, item.qEn, item.qAr),
    answer: pick(locale, item.aEn, item.aAr),
  }));
  const related = getRelatedServices(service.slug, 3);

  return (
    <>
      <PageHero
        locale={locale}
        title={title}
        sub={short}
        crumbs={[
          { label: tn("services"), path: "/services" },
          { label: title, path },
        ]}
      >
        {category ? (
          <p className="mt-5">
            <span className="badge bg-white">
              {pick(locale, category.titleEn, category.titleAr)}
            </span>
          </p>
        ) : null}
        <ServiceBadges service={service} className="mt-3" />
        <p className="mt-7">
          <a
            href={buildWhatsAppLink(message, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa w-full sm:w-auto sm:px-8"
          >
            <WhatsAppIcon />
            {tc("askOnWhatsApp")}
          </a>
        </p>
      </PageHero>

      <div className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
          <div className="space-y-12">
            {/* What it is */}
            <section aria-labelledby="what-title">
              <h2 id="what-title" className="h2">
                {t("whatTitle")}
              </h2>
              <p className="mt-4 max-w-[70ch]">{about}</p>
            </section>

            {/* Who it is for */}
            {whoFor.length > 0 ? (
              <section aria-labelledby="who-title">
                <h2 id="who-title" className="h2">
                  {t("whoTitle")}
                </h2>
                <ul className="mt-5 space-y-3">
                  {whoFor.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream text-navy"
                      >
                        <Icon name="arrowRight" size={16} strokeWidth={2.6} className="rtl:rotate-180" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* Documents needed */}
            <section aria-labelledby="docs-title">
              <h2 id="docs-title" className="h2">
                {t("docsTitle")}
              </h2>
              <ul className="card card-cream mt-5 space-y-3 p-5 md:p-6">
                {documents.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-gold"
                    >
                      <Icon name="check" size={18} strokeWidth={3} />
                    </span>
                    <span className="font-semibold text-ink">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[16px] text-muted">{t("docsNote")}</p>
            </section>

            {/* Steps */}
            <section aria-labelledby="steps-title">
              <h2 id="steps-title" className="h2">
                {t("stepsTitle")}
              </h2>
              <div className="mt-5">
                <Steps layout="list" steps={steps.map((step) => ({ title: step }))} />
              </div>
            </section>

            {/* FAQ */}
            {faqItems.length > 0 ? (
              <section aria-labelledby="service-faq-title">
                <h2 id="service-faq-title" className="h2">
                  {t("faqTitle")}
                </h2>
                <div className="mt-5">
                  <Faq items={faqItems} />
                </div>
              </section>
            ) : null}
          </div>

          {/* Price and time */}
          <aside aria-labelledby="price-title" className="lg:sticky lg:top-[104px] lg:self-start">
            <div className="card card-cream p-6">
              <h2 id="price-title" className="text-[24px]">
                {t("priceTitle")}
              </h2>
              <p className="mt-4 font-bold text-ink">
                {service.priceFrom !== null
                  ? t("priceFrom", { price: formatPrice(service.priceFrom) })
                  : t("priceAsk")}
              </p>
              <p className="mt-3">
                {service.durationDays !== null
                  ? t("timeAbout", { days: service.durationDays })
                  : t("timeAsk")}
              </p>
              <p className="mt-3 text-[16px] text-muted">{t("feesNote")}</p>
              <a
                href={buildWhatsAppLink(message, locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa mt-6 w-full"
              >
                <WhatsAppIcon />
                {tc("askOnWhatsApp")}
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Related services */}
      {related.length > 0 ? (
        <section className="section border-y-2 border-line bg-cream" aria-labelledby="related-title">
          <div className="wrap">
            <h2 id="related-title" className="h2">
              {t("relatedTitle")}
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ServiceCard service={item} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand locale={locale} title={t("ctaTitle")} text={t("ctaText")} message={message} />

      <JsonLd
        data={serviceJsonLd({
          locale,
          name: title,
          description: about,
          url: absoluteUrl(locale, path),
          priceFrom: service.priceFrom,
        })}
      />
      {faqItems.length > 0 ? <JsonLd data={faqJsonLd(faqItems)} /> : null}
    </>
  );
}
