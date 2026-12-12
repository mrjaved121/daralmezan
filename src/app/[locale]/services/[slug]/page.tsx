import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { defaultSteps, serviceDetails } from "@/data/serviceDetails";
import { categories, getRelatedServices, getService, services } from "@/data/services";
import { routing } from "@/i18n/routing";
import { formatPrice, pick } from "@/lib/format";
import { absoluteUrl, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import CheckList from "@/components/CheckList";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ServiceCard, { ServiceBadges } from "@/components/ServiceCard";
import Steps from "@/components/Steps";
import WhatsAppButton from "@/components/WhatsAppButton";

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
  const th = await getTranslations("Home");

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
        eyebrow={category ? pick(locale, category.titleEn, category.titleAr) : undefined}
        crumbs={[
          { label: tn("services"), path: "/services" },
          { label: title, path },
        ]}
        panel={
          <section
            aria-labelledby="price-title"
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <h2 id="price-title" className="text-2xl">
              {t("priceTitle")}
            </h2>
            <p className="mt-4 leading-relaxed font-semibold">
              {service.priceFrom !== null
                ? t("priceFrom", { price: formatPrice(service.priceFrom) })
                : t("priceAsk")}
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              {service.durationDays !== null
                ? t("timeAbout", { days: service.durationDays })
                : t("timeAsk")}
            </p>
            <WhatsAppButton locale={locale} message={message} className="mt-6 w-full">
              {tc("askOnWhatsApp")}
            </WhatsAppButton>
            <p className="mt-4 text-sm leading-relaxed text-muted">{t("feesNote")}</p>
          </section>
        }
      >
        <ServiceBadges service={service} className="mt-5" />
      </PageHero>

      <div className="section bg-surface">
        <div className="wrap grid gap-5 md:grid-cols-2">
          {/* What it is */}
          <section
            aria-labelledby="what-title"
            className={`card p-6 shadow-card sm:p-8 ${whoFor.length > 0 ? "" : "md:col-span-2"}`}
          >
            <span aria-hidden="true" className="icon-tile">
              <Icon name={service.icon} size={24} />
            </span>
            <h2 id="what-title" className="mt-5 text-2xl">
              {t("whatTitle")}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{about}</p>
          </section>

          {/* Who it is for */}
          {whoFor.length > 0 ? (
            <section aria-labelledby="who-title" className="card p-6 shadow-card sm:p-8">
              <span aria-hidden="true" className="icon-tile">
                <Icon name="user" size={24} />
              </span>
              <h2 id="who-title" className="mt-5 text-2xl">
                {t("whoTitle")}
              </h2>
              <CheckList items={whoFor} className="mt-3" />
            </section>
          ) : null}

          {/* Documents needed */}
          <section aria-labelledby="docs-title" className="card p-6 shadow-card sm:p-8">
            <span aria-hidden="true" className="icon-tile">
              <Icon name="fileText" size={24} />
            </span>
            <h2 id="docs-title" className="mt-5 text-2xl">
              {t("docsTitle")}
            </h2>
            <CheckList items={documents} className="mt-3" />
            <p className="mt-5 rounded-lg bg-surface p-4 text-sm leading-relaxed">{t("docsNote")}</p>
          </section>

          {/* Steps */}
          <section aria-labelledby="steps-title" className="card p-6 shadow-card sm:p-8">
            <span aria-hidden="true" className="icon-tile">
              <Icon name="check" size={24} />
            </span>
            <h2 id="steps-title" className="mt-5 mb-4 text-2xl">
              {t("stepsTitle")}
            </h2>
            <Steps layout="list" steps={steps.map((step) => ({ title: step }))} />
          </section>
        </div>
      </div>

      {/* FAQ */}
      {faqItems.length > 0 ? (
        <section className="section" aria-labelledby="service-faq-title">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div>
              <p className="eyebrow">{th("faqEyebrow")}</p>
              <h2 id="service-faq-title" className="section-title mt-3">
                {t("faqTitle")}
              </h2>
            </div>
            <Faq items={faqItems} openFirst />
          </div>
        </section>
      ) : null}

      {/* Related services */}
      {related.length > 0 ? (
        <section className="section bg-surface" aria-labelledby="related-title">
          <div className="wrap">
            <h2 id="related-title" className="section-title">
              {t("relatedTitle")}
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ServiceCard service={item} locale={locale} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand
        joined={related.length > 0}
        locale={locale}
        title={t("ctaTitle")}
        text={t("ctaText")}
        message={message}
      />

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
