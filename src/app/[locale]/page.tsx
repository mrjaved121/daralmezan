import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact, site } from "@/config/site";
import { homeFaq } from "@/data/faq";
import { serviceDetails } from "@/data/serviceDetails";
import { getFeaturedServices } from "@/data/services";
import { routing } from "@/i18n/routing";
import { brandName, formatPrice, href, languagesList, pick } from "@/lib/format";
import { faqJsonLd, pageMetadata, serviceCatalogJsonLd, webPageJsonLd } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import AllServices from "@/components/AllServices";
import AskBox from "@/components/AskBox";
import CheckList from "@/components/CheckList";
import ChoiceButtons from "@/components/ChoiceButtons";
import ContactDetails from "@/components/ContactDetails";
import LocalGuideLinks from "@/components/LocalGuideLinks";
import CtaBand from "@/components/CtaBand";
import EnquiryCard from "@/components/EnquiryCard";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";
import SkylinePanel from "@/components/SkylinePanel";
import Steps from "@/components/Steps";
import WhatsAppButton from "@/components/WhatsAppButton";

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

/** Hero background: true = the navy of the logo, false = white. */
const HERO_NAVY = true;

/** Page title with a gold line under its last words. */
function HeroTitle({
  title,
  mark,
  markClass = "underline-gold",
}: {
  title: string;
  mark: string;
  markClass?: string;
}) {
  const start = title.lastIndexOf(mark);
  if (start === -1) return title;
  return (
    <>
      {title.slice(0, start)}
      <span className={markClass}>{mark}</span>
      {title.slice(start + mark.length)}
    </>
  );
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("Home");
  // "2,200" when a starting fee is set in src/config/site.ts, "" when it is 0.
  const offerPrice = site.setupFeeFrom > 0 ? formatPrice(site.setupFeeFrom) : "";
  const tm = await getTranslations("Meta");
  const tc = await getTranslations("Common");
  const tn = await getTranslations("Nav");
  const tf = await getTranslations("Footer");
  const ts = await getTranslations("ServicesPage");
  const tHow = await getTranslations("HowPage");
  const tAbout = await getTranslations("AboutPage");
  const tContact = await getTranslations("ContactPage");
  const languages = languagesList(locale);
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);

  // Fills in the tokens used in src/data/faq.ts
  const fill = (text: string) =>
    text.replaceAll("{languages}", languages).replaceAll("{brand}", brandName(locale));
  const faqItems = homeFaq.map((item) => ({
    question: fill(pick(locale, item.qEn, item.qAr)),
    answer: fill(pick(locale, item.aEn, item.aAr)),
  }));

  const trust = [
    // The quote slip in the hero already says this when the offer is shown.
    ...(offerPrice ? [] : [t("trustFees")]),
    t("trustUpdates"),
    t("pill"),
    t("trustOffice"),
    // Hidden until `licensedBy` is filled in src/config/site.ts
    ...(licensedBy ? [t("trustLicensed", { name: licensedBy })] : []),
  ];

  const reasons = [
    { title: t("why1Title"), text: t("why1Text") },
    { title: t("why2Title"), text: t("why2Text") },
    { title: t("why3Title"), text: t("why3Text", { languages }) },
    { title: tAbout("how4Title"), text: tAbout("how4Text") },
  ];

  const goodToKnow = [
    { title: tHow("good1Title"), text: tHow("good1Text") },
    { title: tHow("good2Title"), text: tHow("good2Text") },
    { title: tHow("good3Title"), text: tHow("good3Text") },
    { title: tHow("good4Title"), text: tHow("good4Text") },
  ];

  return (
    <>
      {/* 1. Hero: the offer and a short quote slip on one side, the enquiry form on the other.
          HERO_NAVY picks the background: the navy of the logo, or white. */}
      <section
        className={`hero border-b border-line ${HERO_NAVY ? "hero-navy panel-navy" : "bg-white"}`}
        aria-labelledby="hero-title"
      >
        <div className="grid lg:grid-cols-2">
          <div className="split-start flex flex-col justify-center py-12 lg:py-16">
            {/* The H1 says what we do and where. The offer comes after it. */}
            <h1 id="hero-title" className={`eyebrow ${HERO_NAVY ? "eyebrow-dark" : ""}`}>
              {t("h1Keyword")}
            </h1>
            {offerPrice ? (
              <>
                {/* Company setup offer. The price is `setupFeeFrom` in src/config/site.ts. */}
                <p className="h-hero hero-title mt-4">
                  <HeroTitle
                    title={t("offerH1", { price: offerPrice })}
                    mark={t("offerH1Mark", { price: offerPrice })}
                    markClass="price-mark"
                  />
                </p>
                <p className="hero-line mt-5">{t("heroLine")}</p>
                {/* The quote slip: how the bill is built, in three lines. */}
                <dl className="quote-slip mt-6" aria-label={t("slipLabel")}>
                  <div>
                    <dt>{t("slipFee")}</dt>
                    <dd>{t("slipFeeValue", { price: offerPrice })}</dd>
                  </div>
                  <div>
                    <dt>{t("slipGov")}</dt>
                    <dd>{t("slipGovValue")}</dd>
                  </div>
                  <div>
                    <dt>{t("slipTotal")}</dt>
                    <dd>{t("slipTotalValue")}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <>
                <p className="h-hero hero-title mt-4">
                  <HeroTitle title={t("h1")} mark={t("h1Mark")} />
                </p>
                <p className="hero-line mt-5">{t("heroLine")}</p>
                <p className="lead hero-lead mt-3">{t("sub")}</p>
              </>
            )}
            <div className="mt-8 flex flex-col gap-x-5 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
              {/* Quiet button: the form's "Send on WhatsApp" is the one blue button of this screen. */}
              <WhatsAppButton
                locale={locale}
                variant={HERO_NAVY ? "ghost" : "outline"}
                message={offerPrice ? t("offerMessage", { price: offerPrice }) : undefined}
              />
              <a href="#services" className="hero-more">
                {t("seeAll")}
                <Icon name="arrowRight" size={18} className="rtl:rotate-180" />
              </a>
            </div>
            <ul aria-label={t("trustLabel")} className="hero-trust mt-9">
              {trust.map((item) => (
                <li key={item}>
                  <Icon name="check" size={16} strokeWidth={3} className="shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <SkylinePanel>
            <EnquiryCard locale={locale} />
          </SkylinePanel>
        </div>
      </section>

      {/* 2. Every service */}
      <section id="services" className="section bg-surface" aria-labelledby="services-title">
        <div className="wrap">
          <SectionHeading
            id="services-title"
            eyebrow={t("servicesEyebrow")}
            title={ts("h1")}
            subtitle={ts("sub")}
          />
          <AllServices locale={locale} />
          <div className="mt-12">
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

      {/* 3. Why people choose us */}
      <section className="bg-white" aria-labelledby="why-title">
        <div className="grid lg:grid-cols-2">
          <div className="split-start panel-navy flex flex-col justify-center py-14 lg:py-24">
            <p className="eyebrow eyebrow-dark">{t("whyEyebrow")}</p>
            <h2 id="why-title" className="section-title mt-3">
              {t("whyTitle")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-on-navy">{tf("line")}</p>
            <p className="mt-4 leading-relaxed text-on-navy">
              {tf("notGovernment", { brand: brandName(locale) })}
            </p>
            <WhatsAppButton
              locale={locale}
              variant="bright"
              className="mt-8 w-full sm:w-auto sm:self-start"
            />
          </div>
          <ul className="split-end grid content-center gap-4 py-14 sm:grid-cols-2 lg:py-24">
            {reasons.map((reason) => (
              <li key={reason.title} className="card flex items-start gap-3 p-5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-navy text-gold-bright"
                >
                  <Icon name="check" size={16} strokeWidth={3.5} />
                </span>
                <div>
                  <h3 className="text-base leading-snug">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{reason.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Quick choices: each tile opens WhatsApp with a ready message */}
      <section className="section bg-surface" aria-labelledby="choices-title">
        <div className="wrap">
          <SectionHeading
            id="choices-title"
            eyebrow={t("choicesEyebrow")}
            title={t("choicesLabel")}
            subtitle={t("choicesSub")}
          />
          <ChoiceButtons locale={locale} />
        </div>
      </section>

      {/* 5. How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="wrap">
          <SectionHeading
            id="how-title"
            eyebrow={t("howEyebrow")}
            title={t("howTitle")}
            subtitle={t("howSub")}
          />
          <div className="mt-12">
            <Steps
              steps={[
                { title: t("how1Title"), text: t("how1Text"), icon: "chat" },
                { title: t("how2Title"), text: t("how2Text"), icon: "fileText" },
                { title: t("how3Title"), text: t("how3Text"), icon: "send" },
              ]}
            />
          </div>
          <p className="mt-8 text-center">
            <Link
              href={href(locale, "/how-it-works")}
              className="link inline-flex min-h-11 items-center gap-1.5"
            >
              {t("howMore")}
              <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Service guide: services with `featured: true` in src/data/services.ts */}
      <section className="section bg-surface" aria-labelledby="guide-title">
        <div className="wrap">
          <SectionHeading
            id="guide-title"
            eyebrow={t("popularEyebrow")}
            title={t("popularTitle")}
            subtitle={t("popularSub")}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {getFeaturedServices().map((service) => {
              const detail = serviceDetails[service.slug];
              const title = pick(locale, service.titleEn, service.titleAr);
              return (
                <article key={service.slug} className="card flex flex-col p-6 shadow-card sm:p-8">
                  <span aria-hidden="true" className="icon-tile">
                    <Icon name={service.icon} size={24} />
                  </span>
                  <h3 className="mt-5 text-xl">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">
                    {detail
                      ? pick(locale, detail.aboutEn, detail.aboutAr)
                      : pick(locale, service.shortEn, service.shortAr)}
                  </p>
                  <CheckList
                    items={detail ? pick(locale, detail.whoForEn, detail.whoForAr) : []}
                    className="mt-4 mb-5"
                  />
                  <Link
                    href={href(locale, `/services/${service.slug}`)}
                    aria-label={tc("detailsFor", { title })}
                    className="link mt-auto inline-flex min-h-11 items-center gap-1.5 self-start"
                  >
                    {tc("details")}
                    <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
                  </Link>
                </article>
              );
            })}
          </div>

          <article className="card mt-5 p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-lg bg-navy text-white"
              >
                <Icon name="receipt" size={24} />
              </span>
              <h3 className="text-2xl">{tHow("goodTitle")}</h3>
            </div>
            <dl className="mt-6 grid gap-4 md:grid-cols-2">
              {goodToKnow.map((item) => (
                <div key={item.title} className="rounded-lg bg-surface p-5">
                  <dt className="font-bold text-gold-ink">{item.title}</dt>
                  <dd className="mt-2 leading-relaxed">{item.text}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>

      {/* 7. Call to action */}
      <CtaBand variant="navy" locale={locale} title={t("ctaTitle")} text={t("ctaText")} />

      {/* 8. FAQ */}
      <section id="faq" className="section bg-surface" aria-labelledby="faq-title">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <p className="eyebrow">{t("faqEyebrow")}</p>
            <h2 id="faq-title" className="section-title mt-3">
              {t("faqTitle")}
            </h2>
            <p className="mt-4 text-lg text-muted">
              {t("faqMore")}{" "}
              <a
                href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-block"
              >
                {tc("askOnWhatsApp")}
              </a>
            </p>
          </div>
          <Faq items={faqItems} openFirst />
        </div>
      </section>

      {/* 9. Google reviews: only when switched on in src/config/site.ts. Never invented. */}
      {contact.showReviews ? (
        <section className="pt-16 lg:pt-24" aria-labelledby="reviews-title">
          <div className="wrap">
            <div className="card flex flex-col items-start gap-5 p-6 shadow-card md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <h2 id="reviews-title" className="text-2xl">
                  {t("reviewsTitle")}
                </h2>
                <p className="mt-1.5 text-muted">{t("reviewsText")}</p>
              </div>
              <a
                href={contact.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold shrink-0"
              >
                {t("reviewsLink")}
                <Icon name="arrowRight" size={18} className="rtl:rotate-180" />
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {/* 10. Contact */}
      <section id="contact" className="section" aria-labelledby="contact-title">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">{tn("contact")}</p>
            <h2 id="contact-title" className="section-title mt-3 mb-8">
              {tContact("detailsTitle")}
            </h2>
            <ContactDetails locale={locale} />
            <p className="mt-6 leading-relaxed text-muted">{tc("areaText")}</p>
            <LocalGuideLinks locale={locale} className="mt-2" />
          </div>
          <div className="flex flex-col justify-center rounded-lg bg-navy p-8 text-white sm:p-10">
            <h3 className="text-2xl sm:text-3xl">{tContact("formTitle")}</h3>
            <p className="mt-4 text-lg leading-relaxed text-on-navy">{tContact("sub")}</p>
            <WhatsAppButton
              locale={locale}
              variant="bright"
              className="mt-7 w-full sm:w-auto sm:self-start"
            />
          </div>
        </div>
      </section>

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/",
          name: tm("homeTitle"),
          description: tm("homeDescription"),
        })}
      />
      <JsonLd data={serviceCatalogJsonLd(locale, t("catalogName"))} />
      <JsonLd data={faqJsonLd(faqItems)} />
    </>
  );
}
