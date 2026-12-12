import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { homeFaq } from "@/data/faq";
import { getFeaturedServices } from "@/data/services";
import { routing } from "@/i18n/routing";
import { href, languagesList, pick } from "@/lib/format";
import { businessJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import AskBox from "@/components/AskBox";
import ChoiceButtons from "@/components/ChoiceButtons";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import ServiceCard from "@/components/ServiceCard";
import Steps from "@/components/Steps";
import TrustStrip from "@/components/TrustStrip";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: "/",
    title: t("homeTitle"),
    description: t("homeDescription"),
    absoluteTitle: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("Home");
  const tm = await getTranslations("Meta");
  const languages = languagesList(locale);

  const faqItems = homeFaq.map((item) => ({
    question: pick(locale, item.qEn, item.qAr),
    answer: pick(locale, item.aEn, item.aAr).replace("{languages}", languages),
  }));

  return (
    <>
      {/* 1. Hero */}
      <section className="border-b-2 border-line bg-cream">
        <div className="wrap py-10 md:py-16">
          <div className="flex flex-col items-center text-center">
            <p className="pill">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-gold"
              >
                <Icon name="user" size={18} strokeWidth={2.4} />
              </span>
              {t("pill")}
            </p>

            <h1 className="h1 mt-5 max-w-[900px]">{t("h1")}</h1>
            <p className="lead mt-4 max-w-[640px]">{t("sub")}</p>
          </div>

          <div className="mt-8 md:mt-10">
            <ChoiceButtons locale={locale} />
          </div>

          <div className="mt-4 md:mt-5">
            <AskBox
              locale={locale}
              labels={{
                label: t("askLabel"),
                placeholder: t("askPlaceholder"),
                send: t("askSend"),
                hint: t("askHint"),
              }}
            />
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip locale={locale} />

      {/* 3. Popular services */}
      <section className="section bg-white" aria-labelledby="popular-title">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="popular-title" className="h2">
                {t("popularTitle")}
              </h2>
              <p className="lead mt-3">{t("popularSub")}</p>
            </div>
            <Link
              href={href(locale, "/services")}
              className="link inline-flex min-h-[48px] items-center gap-2 text-[19px]"
            >
              {t("seeAll")}
              <Icon name="arrowRight" className="rtl:rotate-180" />
            </Link>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {getFeaturedServices().map((service) => (
              <li key={service.slug}>
                <ServiceCard service={service} locale={locale} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="section border-y-2 border-line bg-cream" aria-labelledby="how-title">
        <div className="wrap">
          <h2 id="how-title" className="h2">
            {t("howTitle")}
          </h2>
          <p className="lead mt-3">{t("howSub")}</p>
          <div className="mt-8">
            <Steps
              steps={[
                { title: t("how1Title"), text: t("how1Text") },
                { title: t("how2Title"), text: t("how2Text") },
                { title: t("how3Title"), text: t("how3Text") },
              ]}
            />
          </div>
          <p className="mt-6">
            <Link
              href={href(locale, "/how-it-works")}
              className="link inline-flex min-h-[48px] items-center gap-2"
            >
              {t("howMore")}
              <Icon name="arrowRight" size={20} className="rtl:rotate-180" />
            </Link>
          </p>
        </div>
      </section>

      {/* 5. Why people choose us */}
      <section className="section bg-white" aria-labelledby="why-title">
        <div className="wrap">
          <h2 id="why-title" className="h2">
            {t("whyTitle")}
          </h2>
          <div className="mt-8">
            <Steps
              cream
              steps={[
                { title: t("why1Title"), text: t("why1Text") },
                { title: t("why2Title"), text: t("why2Text") },
                { title: t("why3Title"), text: t("why3Text", { languages }) },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 6. Google reviews: only when switched on in src/config/site.ts. Never invented. */}
      {contact.showReviews ? (
        <section className="section border-t-2 border-line bg-white" aria-labelledby="reviews-title">
          <div className="wrap">
            <div className="card card-cream flex flex-col items-start gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <h2 id="reviews-title" className="h2">
                  {t("reviewsTitle")}
                </h2>
                <p className="lead mt-2">{t("reviewsText")}</p>
              </div>
              <a
                href={contact.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy shrink-0"
              >
                {t("reviewsLink")}
                <Icon name="arrowRight" className="rtl:rotate-180" />
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {/* 7. FAQ */}
      <section
        id="faq"
        className="section border-y-2 border-line bg-cream"
        aria-labelledby="faq-title"
      >
        <div className="wrap max-w-[900px]">
          <h2 id="faq-title" className="h2">
            {t("faqTitle")}
          </h2>
          <div className="mt-8">
            <Faq items={faqItems} />
          </div>
        </div>
      </section>

      {/* 8. CTA band */}
      <CtaBand locale={locale} title={t("ctaTitle")} text={t("ctaText")} />

      <JsonLd data={businessJsonLd(locale, tm("homeDescription"))} />
      <JsonLd data={faqJsonLd(faqItems)} />
    </>
  );
}
