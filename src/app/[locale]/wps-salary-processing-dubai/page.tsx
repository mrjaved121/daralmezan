import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import dubaiSkyline from "@/assets/images/dubai-skyline.webp";
import { landingWps, wpsGuidePath, wpsOfficialUrls } from "@/data/landingWps";
import { getService } from "@/data/services";
import { routing } from "@/i18n/routing";
import { brandName, formatPrice, href, pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  faqJsonLd,
  landingServiceJsonLd,
  pageMetadata,
  webPageJsonLd,
} from "@/lib/seo";
import CheckList from "@/components/CheckList";
import Faq from "@/components/Faq";
import Icon, { WhatsAppIcon } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import LastChecked from "@/components/LastChecked";
import SetupConsultForm from "@/components/SetupConsultForm";
import WhatsAppButton from "@/components/WhatsAppButton";

/**
 * Landing page: "WPS salary processing in Dubai".
 * Made for search (Google and AI assistants) and usable as an advert address.
 * It keeps the site menus, so visitors can move on to other services.
 * The service page /services/wps-payroll links here. The long guide about
 * WPS in the whole UAE is /guides/wps-uae-wage-protection-system.
 * All of its text is in src/data/landingWps.ts.
 */
const PATH = "/wps-salary-processing-dubai";

/** Services shown near the end of the page, in this order. */
const RELATED = [
  "pro-services",
  "employment-visa",
  "visa-renewal-cancellation",
  "accounts-auditing",
  "bank-account-opening",
  "business-setup",
];

type Props = PageProps<"/[locale]/wps-salary-processing-dubai">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const copy = landingWps[locale];
  return pageMetadata({
    locale,
    path: PATH,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

function GreenBar({ center = false }: { center?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-4 block h-1 w-14 rounded-full bg-green ${center ? "mx-auto" : ""}`}
    />
  );
}

function Heading({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {text ? <p className="mt-3 text-lg leading-relaxed text-muted">{text}</p> : null}
      <GreenBar center />
    </div>
  );
}

function HeroTitle({ title, mark }: { title: string; mark: string }) {
  const start = title.lastIndexOf(mark);
  if (start === -1) return title;
  return (
    <>
      {title.slice(0, start)}
      <span className="text-green-bright">{mark}</span>
    </>
  );
}

export default async function WpsLandingPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const copy = landingWps[locale];
  const tService = await getTranslations("ServicePage");
  const tCommon = await getTranslations("Common");

  const brand = brandName(locale);
  const fill = (text: string) => text.replaceAll("{brand}", brand);
  const service = getService("wps-payroll");
  const documents = service ? service.documentsNeeded[locale] : [];
  const faqItems = copy.faq.map((item) => ({ question: fill(item.question), answer: fill(item.answer) }));

  const related = RELATED.flatMap((slug) => {
    const item = getService(slug);
    if (!item) return [];
    return [{ slug, icon: item.icon, title: pick(locale, item.titleEn, item.titleAr), text: pick(locale, item.shortEn, item.shortAr) }];
  });

  return (
    <div data-page="wps-salary-processing-dubai">
      {/* 1. Offer and consultation form */}
      <section className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
        <div aria-hidden="true" className="absolute inset-0 -z-10 rtl:-scale-x-100">
          <Image
            src={dubaiSkyline}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[62%_35%]"
          />
          <div className="absolute inset-0 bg-navy/85 lg:bg-transparent lg:bg-linear-to-r lg:from-navy lg:from-30% lg:via-navy/80 lg:via-55% lg:to-navy/10" />
        </div>

        <div className="wrap grid gap-x-12 gap-y-8 pt-10 pb-16 lg:grid-cols-[minmax(0,1fr)_27rem] lg:pt-16 lg:pb-24">
          <div className="lg:self-center">
            <p className="flex items-center gap-4 text-sm font-bold tracking-[0.2em] uppercase rtl:tracking-normal">
              {copy.eyebrow}
              <span aria-hidden="true" className="h-0.5 w-14 shrink-0 rounded-full bg-green" />
            </p>
            <h1 id="hero-title" className="h-hero mt-5 max-w-2xl lg:text-[3.25rem]">
              <HeroTitle title={copy.heroTitle} mark={copy.heroMark} />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl">{copy.heroSub}</p>
            <ul className="mt-8 grid max-w-xl gap-4 sm:grid-cols-3 sm:gap-0">
              {copy.heroTrust.map((item, index) => (
                <li
                  key={item.text}
                  className={`flex items-center gap-3 text-sm leading-snug font-semibold sm:px-4 sm:first:ps-0 ${index > 0 ? "sm:border-s sm:border-white/25" : ""}`}
                >
                  <Icon name={item.icon} size={28} strokeWidth={1.75} className="shrink-0 text-green-bright" />
                  {item.text}
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppLink(copy.whatsappMessage, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-8 border border-white/40 text-white transition-colors hover:border-white hover:bg-white/10 max-sm:hidden"
            >
              <WhatsAppIcon size={22} className="shrink-0 text-green-bright" />
              {tCommon("chatOnWhatsApp")}
              <span className="sr-only"> ({tCommon("newTab")})</span>
            </a>
          </div>

          <div id="quote" className="rounded-2xl bg-white p-6 text-navy shadow-2xl sm:p-8 lg:self-center">
            <h2 id="consult-title" className="text-2xl leading-snug">
              {copy.formTitle}
            </h2>
            <GreenBar />
            <div className="mt-6">
              <SetupConsultForm
                locale={locale}
                formName="wps_dubai"
                activities={copy.staffOptions}
                routes={copy.needOptions}
                labels={{
                  title: copy.formTitle,
                  name: copy.formName,
                  phone: copy.formPhone,
                  activity: copy.formStaff,
                  activityOther: copy.staffOther,
                  route: copy.needLabel,
                  submit: copy.formSubmit,
                  note: copy.formNote,
                  msgIntro: copy.msgIntro,
                  msgPhone: copy.msgPhone,
                  msgActivity: copy.msgStaff,
                  msgRoute: copy.msgNeed,
                  msgRef: copy.msgRef,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What WPS is, with the key rules */}
      <section className="section bg-white" aria-labelledby="about-title">
        <div className="wrap">
          <Heading id="about-title" title={copy.aboutTitle} text={copy.aboutSub} />
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed">{copy.about}</p>

          <div className="card mx-auto mt-10 max-w-4xl overflow-hidden shadow-card">
            <h3 className="bg-navy px-5 py-3 text-lg font-bold text-white">{copy.factsTitle}</h3>
            <dl className="divide-y divide-line">
              {copy.facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[14rem_1fr] sm:gap-4">
                  <dt className="font-bold">{fact.label}</dt>
                  <dd className="leading-relaxed text-muted">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted">{copy.factsNote}</p>
        </div>
      </section>

      {/* 3. Late salary timeline */}
      <section className="section bg-surface" aria-labelledby="timeline-title">
        <div className="wrap">
          <Heading id="timeline-title" title={copy.timelineTitle} text={copy.timelineSub} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {copy.timeline.map((item) => (
              <li key={item.day} className="card flex flex-col p-5 shadow-card">
                <span className="inline-flex w-fit rounded-full bg-green-ink px-3 py-1 text-sm font-bold text-white">
                  {item.day}
                </span>
                <h3 className="mt-4 text-lg leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-muted">
            {copy.timelineNote}
          </p>
          <div className="mt-8 flex justify-center">
            <WhatsAppButton locale={locale} message={copy.whatsappMessage} className="w-full sm:w-auto">
              <span className="sm:hidden">{copy.ctaShort}</span>
              <span className="max-sm:hidden">{copy.cta}</span>
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* 4. What we do */}
      <section className="bg-white" aria-labelledby="included-title">
        <div className="grid lg:grid-cols-2">
          <div className="split-start flex flex-col justify-center bg-navy py-14 text-white lg:py-24">
            <p className="eyebrow eyebrow-dark">{copy.includedEyebrow}</p>
            <h2 id="included-title" className="section-title mt-3">
              {copy.includedTitle}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-on-navy">{copy.includedText}</p>
          </div>
          <ul className="split-end grid content-center gap-4 py-14 sm:grid-cols-2 lg:py-24">
            {copy.included.map((item) => (
              <li key={item.title} className="card flex items-start gap-3 p-5">
                <span aria-hidden="true" className="icon-tile shrink-0">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 className="text-base leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. Steps */}
      <section className="section bg-green-soft/45" aria-labelledby="steps-title">
        <div className="wrap">
          <Heading id="steps-title" title={copy.stepsTitle} text={copy.stepsSub} />
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                <div className="relative mx-auto grid size-20 place-items-center rounded-full bg-white text-green-ink shadow-card">
                  <Icon name={step.icon} size={34} strokeWidth={1.6} />
                  <span
                    aria-hidden="true"
                    className="absolute -start-1.5 -top-1.5 grid size-8 place-items-center rounded-full bg-green-ink text-sm font-bold text-white ring-4 ring-white"
                  >
                    {index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-lg leading-snug">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-60 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Who it is for, and areas */}
      <section className="section bg-white" aria-labelledby="who-title">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="who-title" className="text-3xl">
              {copy.whoTitle}
            </h2>
            <GreenBar />
            <CheckList items={copy.who} className="mt-7" />
          </div>
          <div className="card p-6 shadow-card sm:p-8">
            <span aria-hidden="true" className="icon-tile">
              <Icon name="mapPin" size={24} />
            </span>
            <h2 className="mt-5 text-2xl">{copy.areasTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted">{copy.areasText}</p>
          </div>
        </div>
      </section>

      {/* 7. Documents and cost, then questions */}
      <div className="section bg-white pt-0 lg:pt-0">
        <div className="wrap grid gap-14 border-t border-line pt-16 lg:grid-cols-2 lg:gap-0 lg:pt-24">
          <div className="lg:pe-12">
            <section aria-labelledby="docs-title">
              <h2 id="docs-title" className="text-3xl">
                {copy.docsTitle}
              </h2>
              <GreenBar />
              <ul className="card mt-7 divide-y divide-line shadow-card">
                {documents.map((item) => (
                  <li key={item} className="flex items-center gap-3.5 px-5 py-3.5">
                    <span
                      aria-hidden="true"
                      className="grid size-6 shrink-0 place-items-center rounded-full bg-green-ink text-white"
                    >
                      <Icon name="check" size={14} strokeWidth={3.5} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">{copy.docsNote}</p>
            </section>

            <section aria-labelledby="cost-title" className="card mt-10 p-6 shadow-card sm:p-8">
              <span aria-hidden="true" className="icon-tile">
                <Icon name="receipt" size={24} />
              </span>
              <h2 id="cost-title" className="mt-5 text-2xl">
                {copy.costTitle}
              </h2>
              {/* The starting fee shows only when `priceFrom` is set for "wps-payroll". */}
              {service && service.priceFrom !== null ? (
                <p className="mt-3 text-lg font-bold text-green-ink">
                  {tService("priceFrom", { price: formatPrice(service.priceFrom) })}
                </p>
              ) : null}
              <p className="mt-3 leading-relaxed text-muted">{copy.costText}</p>
              <p className="mt-4 font-semibold">{copy.costListTitle}</p>
              <CheckList items={copy.costList} className="mt-3" />
              <WhatsAppButton locale={locale} message={copy.whatsappMessage} size="sm" className="mt-6 w-full sm:w-auto">
                {copy.costCta}
              </WhatsAppButton>
            </section>
          </div>

          <section aria-labelledby="wps-faq-title" className="lg:border-s lg:border-line lg:ps-12">
            <h2 id="wps-faq-title" className="text-3xl">
              {copy.faqTitle}
            </h2>
            <GreenBar />
            <div className="mt-7">
              <Faq items={faqItems} openFirst />
            </div>
          </section>
        </div>
      </div>

      {/* 8. The long guide, and other services */}
      <section className="section bg-surface" aria-labelledby="related-title">
        <div className="wrap">
          <div className="card mx-auto mb-12 flex max-w-4xl flex-col gap-4 p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
            <span aria-hidden="true" className="icon-tile shrink-0">
              <Icon name="fileText" size={24} />
            </span>
            <div className="flex-1">
              <h2 className="text-xl">{copy.guideTitle}</h2>
              <p className="mt-2 leading-relaxed text-muted">{copy.guideText}</p>
            </div>
            <Link
              href={href("en", wpsGuidePath)}
              hrefLang="en"
              className="btn btn-green shrink-0"
            >
              {copy.guideLink}
              <Icon name="arrowRight" size={20} className="shrink-0 rtl:rotate-180" />
            </Link>
          </div>

          <Heading id="related-title" title={copy.relatedTitle} text={copy.relatedText} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={href(locale, `/services/${item.slug}`)}
                  className="card group flex h-full items-start gap-4 p-5 transition-colors hover:border-green-ink"
                >
                  <span aria-hidden="true" className="icon-tile">
                    <Icon name={item.icon} size={22} />
                  </span>
                  <span>
                    <span className="block leading-snug font-bold underline-offset-4 group-hover:underline">
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted">{item.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Who we are and the official sources */}
      <section className="bg-white py-12" aria-labelledby="note-title">
        <div className="wrap">
          <div className="flex max-w-3xl gap-4">
            <Icon name="shield" size={26} className="mt-0.5 shrink-0 text-green-ink" />
            <div>
              <h2 id="note-title" className="text-xl">
                {copy.noteTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{fill(copy.notePrivate)}</p>
              <p className="mt-3 leading-relaxed text-muted">
                {copy.noteOfficial}{" "}
                <a href={wpsOfficialUrls.resolution} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
                  {copy.noteRulesLabel}
                </a>
                {" · "}
                <a href={wpsOfficialUrls.mohre} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
                  {copy.noteWpsLabel}
                </a>
              </p>
              <LastChecked locale={locale} className="mt-3 text-sm leading-relaxed text-muted" />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Last call to action */}
      <section className="border-b border-white/15 bg-navy text-white" aria-labelledby="end-title">
        <div className="wrap flex flex-col items-center gap-8 py-12 text-center lg:flex-row lg:gap-10 lg:py-16 lg:text-start">
          <div className="flex-1">
            <h2 id="end-title" className="text-2xl sm:text-3xl">
              {copy.endTitle}
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-on-navy">{copy.endText}</p>
          </div>
          <WhatsAppButton locale={locale} message={copy.whatsappMessage} variant="bright" className="w-full shrink-0 sm:w-auto">
            {copy.endCta}
          </WhatsAppButton>
        </div>
      </section>

      {/* Structured data for search engines and AI assistants */}
      <JsonLd
        data={webPageJsonLd({
          locale,
          path: PATH,
          name: copy.metaTitle,
          description: copy.metaDescription,
          mainEntityId: `${absoluteUrl(locale, PATH)}#service`,
        })}
      />
      <JsonLd
        data={landingServiceJsonLd({
          locale,
          path: PATH,
          name: copy.pageName,
          description: copy.metaDescription,
          options: copy.included.map((item) => ({ name: item.title, description: item.text })),
          priceFrom: service ? service.priceFrom : null,
          area: "dubai",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: brand, url: absoluteUrl(locale, "/") },
          { name: copy.pageName, url: absoluteUrl(locale, PATH) },
        ])}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
    </div>
  );
}
