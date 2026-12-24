import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { landingBusinessSetup } from "@/data/landingBusinessSetup";
import { landingWps } from "@/data/landingWps";
import { defaultSteps, serviceDetails } from "@/data/serviceDetails";
import { serviceSeo } from "@/data/serviceSeo";
import { categories, getRelatedServices, getService, services } from "@/data/services";
import { getGuides, guideFor } from "@/lib/guides";
import { getServiceText } from "@/lib/serviceText";
import { routing } from "@/i18n/routing";
import { formatDate, formatPrice, href, pick } from "@/lib/format";
import { faqJsonLd, pageMetadata, serviceId, serviceJsonLd, webPageJsonLd } from "@/lib/seo";
import CheckList from "@/components/CheckList";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import GuideBody from "@/components/GuideBody";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import LastChecked from "@/components/LastChecked";
import LocalGuideLinks, { isAreaGuide } from "@/components/LocalGuideLinks";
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

  // Search title and description from src/data/serviceSeo.ts.
  // A service without an entry there uses its name and one-line summary.
  const seo = serviceSeo[service.slug];
  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: `/services/${service.slug}`,
    title: seo
      ? pick(locale, seo.titleEn, seo.titleAr)
      : t("serviceTitle", { title: pick(locale, service.titleEn, service.titleAr) }),
    description: seo
      ? pick(locale, seo.descriptionEn, seo.descriptionAr)
      : t("serviceDescription", { short: pick(locale, service.shortEn, service.shortAr) }),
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
  const tm = await getTranslations("Meta");

  const title = pick(locale, service.titleEn, service.titleAr);
  const short = pick(locale, service.shortEn, service.shortAr);
  const isBusinessSetup = service.slug === "business-setup";
  const message = pick(locale, service.whatsappMessageEn, service.whatsappMessageAr);
  const documents = pick(locale, service.documentsNeeded.en, service.documentsNeeded.ar);
  const category = categories.find((c) => c.id === service.category);
  const categoryName = category ? pick(locale, category.titleEn, category.titleAr) : undefined;
  const path = `/services/${service.slug}`;
  const seo = serviceSeo[service.slug];

  // Longer text is optional. Fall back to the short line and general steps.
  const detail = serviceDetails[service.slug];
  const about = detail ? pick(locale, detail.aboutEn, detail.aboutAr) : short;
  const whoFor = detail ? pick(locale, detail.whoForEn, detail.whoForAr) : [];
  const steps = detail
    ? pick(locale, detail.stepsEn, detail.stepsAr)
    : pick(locale, defaultSteps.en, defaultSteps.ar);
  // The long text (content/services). Its questions replace the short ones.
  const longText = getServiceText(service.slug, locale);
  const faqItems = longText?.faqs.length
    ? longText.faqs
    : (detail?.faqs ?? []).map((item) => ({
        question: pick(locale, item.qEn, item.qAr),
        answer: pick(locale, item.aEn, item.aAr),
      }));
  const related = getRelatedServices(service.slug, 3);
  // Long guides written for this service (content/guides, "service:" line). Guides are in English only.
  const serviceGuides = getGuides().filter((guide) => guide.service === service.slug);
  // Guides about the other services of the same group, so that visa pages link to visa guides and so on.
  const topicGuides = getGuides()
    .filter(
      (guide) =>
        guide.service !== service.slug &&
        !isAreaGuide(guide.slug) &&
        getService(guide.service)?.category === service.category,
    )
    .slice(0, 5);

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1", { title })}
        sub={short}
        eyebrow={categoryName}
        crumbs={[
          { label: tn("services"), path: "/services" },
          { label: title, path },
        ]}
        panel={
          <section
            aria-labelledby="service-action-title"
            className="w-full max-w-md rounded-xl border border-t-[3px] border-line border-t-blue bg-white p-6 shadow-lift sm:p-8"
          >
            <h2 id="service-action-title" className="text-2xl">
              {isBusinessSetup ? t("consultationTitle") : t("priceTitle", { title })}
            </h2>
            <p className="mt-4 leading-relaxed font-semibold">
              {isBusinessSetup
                ? t("consultationText")
                : service.priceFrom !== null
                  ? t("priceFrom", { price: formatPrice(service.priceFrom) })
                  : t("priceAsk")}
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              {service.durationDays !== null
                ? t("timeAbout", { days: service.durationDays })
                : t("timeAsk")}
            </p>
            <WhatsAppButton locale={locale} message={message} className="mt-6 w-full">
              {isBusinessSetup ? t("consultationButton") : tc("askOnWhatsApp")}
            </WhatsAppButton>
            <p className="mt-4 text-sm leading-relaxed text-muted">{t("feesNote")}</p>
            <LastChecked locale={locale} className="mt-2 text-sm leading-relaxed text-muted" />
          </section>
        }
      >
        <ServiceBadges service={service} className="mt-5" />
        {isBusinessSetup ? (
          <p className="mt-5">
            <Link
              href={href(locale, "/business-setup-uae")}
              className="link inline-flex min-h-11 items-center"
            >
              {landingBusinessSetup[locale].fromService}
            </Link>
          </p>
        ) : null}
        {service.slug === "wps-payroll" ? (
          <p className="mt-5">
            <Link
              href={href(locale, "/wps-salary-processing-dubai")}
              className="link inline-flex min-h-11 items-center"
            >
              {landingWps[locale].fromService}
            </Link>
          </p>
        ) : null}
        {serviceGuides.map((item) => {
          const { guide, locale: guideLocale } = guideFor(item, locale);
          return (
            <p key={guide.slug} className="mt-3">
              <Link
                href={href(guideLocale, `/guides/${guide.slug}`)}
                className="link inline-flex min-h-11 items-center"
              >
                {locale !== "ar"
                  ? `Read the full guide: ${guide.h1}`
                  : guideLocale === "ar"
                    ? `اقرأ الدليل الكامل: ${guide.h1}`
                    : `اقرأ الدليل الكامل (بالإنجليزية): ${guide.h1}`}
              </Link>
            </p>
          );
        })}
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
              {t("whatTitle", { title })}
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
                {t("whoTitle", { title })}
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
              {t("docsTitle", { title })}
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
              {t("stepsTitle", { title })}
            </h2>
            <Steps layout="list" steps={steps.map((step) => ({ title: step }))} />
          </section>

          {/* More guides: links to the long guides */}
          <section aria-labelledby="guides-title" className="card p-6 shadow-card sm:p-8 md:col-span-2">
            <span aria-hidden="true" className="icon-tile">
              <Icon name="fileText" size={24} />
            </span>
            <h2 id="guides-title" className="mt-5 text-2xl">
              {tc("guidesTitle")}
            </h2>
            {topicGuides.length > 0 ? (
              <ul className="mt-3">
                {topicGuides.map((item) => {
                  const { guide, locale: guideLocale } = guideFor(item, locale);
                  return (
                    <li key={guide.slug}>
                      <Link
                        href={href(guideLocale, `/guides/${guide.slug}`)}
                        className="link inline-flex min-h-11 items-center"
                      >
                        {locale !== "ar"
                          ? `Guide: ${guide.h1}`
                          : guideLocale === "ar"
                            ? `دليل: ${guide.h1}`
                            : `دليل (بالإنجليزية): ${guide.h1}`}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : null}
            <LocalGuideLinks locale={locale} className={topicGuides.length > 0 ? "" : "mt-3"} />
          </section>
        </div>
      </div>

      {/* The long text */}
      {longText ? (
        <article className="section">
          <div className="wrap max-w-3xl">
            <p className="mb-8 text-sm text-muted">
              {t("longChecked")}{" "}
              <time dateTime={longText.updated}>{formatDate(locale, longText.updated)}</time>
            </p>
            <nav aria-labelledby="toc-title" className="card mb-10 p-6 sm:p-8">
              <h2 id="toc-title" className="text-xl">
                {t("longToc")}
              </h2>
              <ol className="mt-4 list-decimal space-y-2 ps-6">
                {longText.blocks.map((block) =>
                  block.type === "h2" ? (
                    <li key={block.id}>
                      <a href={`#${block.id}`} className="link">
                        {block.text}
                      </a>
                    </li>
                  ) : null,
                )}
              </ol>
            </nav>
            <GuideBody blocks={longText.blocks} locale={locale} />
            {longText.sources.length > 0 ? (
              <section aria-labelledby="sources-title" className="mt-12 rounded-lg bg-surface p-6 sm:p-8">
                <h2 id="sources-title" className="text-xl">
                  {t("longSources")}
                </h2>
                <ul className="mt-4 list-disc space-y-2 ps-6">
                  {longText.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer" className="link">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-muted">{t("longNote")}</p>
              </section>
            ) : null}
          </div>
        </article>
      ) : null}

      {/* FAQ */}
      {faqItems.length > 0 ? (
        <section className="section" aria-labelledby="service-faq-title">
          <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div>
              <p className="eyebrow">{th("faqEyebrow")}</p>
              <h2 id="service-faq-title" className="section-title mt-3">
                {t("faqTitle", { title })}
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
        title={isBusinessSetup ? t("consultationCtaTitle") : t("ctaTitle")}
        text={isBusinessSetup ? t("consultationText") : t("ctaText")}
        message={message}
        buttonLabel={isBusinessSetup ? t("consultationButton") : undefined}
      />

      <JsonLd
        data={webPageJsonLd({
          locale,
          path,
          name: seo
            ? pick(locale, seo.titleEn, seo.titleAr)
            : tm("serviceTitle", { title }),
          description: seo ? pick(locale, seo.descriptionEn, seo.descriptionAr) : short,
          mainEntityId: serviceId(locale, service.slug),
        })}
      />
      <JsonLd
        data={serviceJsonLd({
          locale,
          slug: service.slug,
          name: title,
          description: about,
          category: categoryName,
          priceFrom: service.priceFrom,
        })}
      />
      {faqItems.length > 0 ? <JsonLd data={faqJsonLd(faqItems)} /> : null}
    </>
  );
}
