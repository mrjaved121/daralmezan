import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import dubaiSkyline from "@/assets/images/dubai-skyline.webp";
import { contact } from "@/config/site";
import { landingBusinessSetup } from "@/data/landingBusinessSetup";
import { routing } from "@/i18n/routing";
import { brandName } from "@/lib/format";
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
import MobileChatBar from "@/components/MobileChatBar";
import QuickQuote from "@/components/QuickQuote";
import SetupConsultForm from "@/components/SetupConsultForm";
import WhatsAppButton from "@/components/WhatsAppButton";

/**
 * Landing page: "Business setup in Dubai".
 * Use /en/business-setup-uae or /ar/business-setup-uae as the address of your adverts.
 * The page is also open to search engines: it is in the sitemap and has its own
 * structured data. It targets Dubai first: Al Qusais, Deira and Business Bay.
 * Owner's rules (20 Dec 2026): no prices at all, no links to other websites.
 * All of its text is in src/data/landingBusinessSetup.ts.
 */
const PATH = "/business-setup-uae";

type Props = PageProps<"/[locale]/business-setup-uae">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const copy = landingBusinessSetup[locale];

  return pageMetadata({
    locale,
    path: PATH,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

/** Short gold line under a heading. */
function GreenBar({ center = false }: { center?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-4 block h-1 w-14 rounded-full bg-gold ${center ? "mx-auto" : ""}`}
    />
  );
}

/** Centred section heading: title, one line of text, gold line. */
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

/** The hero title, with its last words in gold and a swoosh under them. */
function HeroTitle({ title, mark }: { title: string; mark: string }) {
  const start = title.lastIndexOf(mark);
  if (start === -1) return title;
  return (
    <>
      {title.slice(0, start)}
      <span className="relative inline-block text-gold-bright ltr:italic">
        {mark}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 12"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-1 h-2.5 w-full text-gold rtl:-scale-x-100"
        >
          <path d="M2 9 C 60 2, 140 2, 198 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </span>
    </>
  );
}

export default async function BusinessSetupLandingPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const copy = landingBusinessSetup[locale];
  const tCommon = await getTranslations("Common");

  const brand = brandName(locale);
  const isAr = locale === "ar";
  const fill = (text: string) =>
    text
      .replaceAll("{brand}", brand)
      .replaceAll("{address}", isAr ? contact.addressLineAr : contact.addressLine);

  const faqItems = copy.faq.map((item) => ({
    question: fill(item.question),
    answer: fill(item.answer),
  }));

  /** The main green WhatsApp button, short text on phones. */
  const mainCta = (
    <WhatsAppButton locale={locale} message={copy.whatsappMessage} className="w-full sm:w-auto">
      <span className="sm:hidden">{copy.ctaShort}</span>
      <span className="max-sm:hidden">{copy.cta}</span>
    </WhatsAppButton>
  );

  return (
    <div data-landing="business-setup-uae">
      {/* 1. Dubai photo, offer and consultation form */}
      <section className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
        {/* In Arabic the photo and the shading are mirrored, so the text side stays dark. */}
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
          <div className="absolute inset-0 bg-navy/80 lg:bg-transparent lg:bg-linear-to-r lg:from-navy lg:from-25% lg:via-navy/75 lg:via-50% lg:to-navy/5" />
        </div>

        {/* Phones: text, form, then the three promises. Wide screens: text and promises left, form right. */}
        <div className="wrap grid gap-x-12 gap-y-8 pt-10 pb-20 lg:grid-cols-[minmax(0,1fr)_27rem] lg:grid-rows-[1fr_auto] lg:pt-16 lg:pb-28">
          <div className="lg:self-end">
            <p className="flex items-center gap-4 text-sm font-bold tracking-[0.25em] uppercase rtl:tracking-normal">
              {copy.eyebrow}
              <span aria-hidden="true" className="h-0.5 w-14 shrink-0 rounded-full bg-gold" />
            </p>
            <h1 id="hero-title" className="h-hero mt-5 max-w-xl lg:text-[3.5rem]">
              <HeroTitle title={copy.heroTitle} mark={copy.heroMark} />
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90 sm:text-xl">{copy.heroSub}</p>
            {/* Second way in, on every screen size. */}
            <a
              href={buildWhatsAppLink(copy.whatsappMessage, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-7 w-full bg-[#25D366] text-white shadow-lg transition-colors hover:bg-[#1ebe5a] sm:w-auto"
            >
              <WhatsAppIcon size={24} className="shrink-0" />
              {tCommon("chatOnWhatsApp")}
              <span className="sr-only"> ({tCommon("newTab")})</span>
            </a>
          </div>

          <ul className="grid max-w-xl gap-4 self-start sm:grid-cols-3 sm:gap-0 lg:row-start-2">
            {copy.heroTrust.map((item, index) => (
              <li
                key={item.text}
                className={`flex items-center gap-3 text-sm leading-snug font-semibold sm:px-4 sm:first:ps-0 ${index > 0 ? "sm:border-s sm:border-white/25" : ""}`}
              >
                <Icon name={item.icon} size={30} strokeWidth={1.75} className="shrink-0 text-gold-bright" />
                {item.text}
              </li>
            ))}
          </ul>

          <div
            id="quote"
            className="rounded-2xl bg-white p-6 text-navy shadow-2xl sm:p-8 max-lg:row-start-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <h2 id="consult-title" className="text-2xl leading-snug">
              {copy.formTitle}
            </h2>
            <GreenBar />
            <div className="mt-6">
              <SetupConsultForm
                locale={locale}
                formName="business_setup_uae"
                activities={copy.activityOptions}
                routes={copy.routeOptions}
                labels={{
                  title: copy.formTitle,
                  name: copy.formName,
                  phone: copy.formPhone,
                  activity: copy.formActivity,
                  activityOther: copy.activityOther,
                  route: copy.routeLabel,
                  submit: copy.formSubmit,
                  note: copy.formNote,
                  msgIntro: copy.msgIntro,
                  msgPhone: copy.msgPhone,
                  msgActivity: copy.msgActivity,
                  msgRoute: copy.msgRoute,
                  msgRef: copy.msgRef,
                }}
                extra={[
                  { id: "visas", label: copy.formVisas, options: copy.visaOptions, msg: copy.msgVisas, icon: "passport" },
                  { id: "start", label: copy.formStart, options: copy.startOptions, msg: copy.msgStart, icon: "clock" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* Wave at the bottom edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="absolute inset-x-0 -bottom-px h-10 w-full rtl:-scale-x-100 lg:h-16"
        >
          <path d="M0 52 C 360 98, 860 0, 1440 34 L1440 90 L0 90 Z" fill="#0060c0" />
          <path d="M0 66 C 380 104, 880 22, 1440 54 L1440 90 L0 90 Z" fill="#ffffff" />
        </svg>
      </section>

      {/* 2. The short answer first: readers, Google and AI assistants all start here */}
      <section id="about" className="section bg-white" aria-labelledby="intro-title">
        <div className="wrap">
          <Heading id="intro-title" title={copy.introTitle} />
          <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-lg leading-relaxed">
            {copy.intro.map((paragraph, index) => (
              <p key={index}>{fill(paragraph)}</p>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            {mainCta}
          </div>
        </div>
      </section>

      {/* 3. Why Dubai */}
      <section className="section bg-surface" aria-labelledby="why-dubai-title">
        <div className="wrap">
          <Heading id="why-dubai-title" title={copy.whyDubaiTitle} text={copy.whyDubaiSub} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.whyDubai.map((card) => (
              <li key={card.title} className="card p-6 text-center shadow-card">
                <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-full bg-gold-soft text-gold-ink">
                  <Icon name={card.icon} size={30} strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 text-lg leading-snug">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Licence types */}
      <section className="section bg-white" aria-labelledby="licences-title">
        <div className="wrap">
          <Heading id="licences-title" title={copy.licencesTitle} text={copy.licencesSub} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.licences.map((card) => (
              <li key={card.title} className="card flex flex-col p-6 shadow-card">
                <span aria-hidden="true" className="icon-tile">
                  <Icon name={card.icon} size={24} />
                </span>
                <h3 className="mt-4 text-lg leading-snug">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. The three routes, with a jump menu */}
      <section className="bg-navy py-12 text-white" aria-labelledby="routes-title">
        <div className="wrap text-center">
          <h2 id="routes-title" className="section-title">
            {copy.routesTitle}
          </h2>
          <p className="mt-3 text-lg text-on-navy">{copy.routesSub}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {copy.routes.map((route) => (
              <li key={route.id}>
                <a
                  href={`#${route.id}`}
                  className="btn w-full border border-white/40 text-white hover:bg-white/10"
                >
                  <Icon name={route.icon} size={22} className="shrink-0 text-gold-bright" />
                  {route.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {copy.routes.map((route, routeIndex) => (
        <section
          key={route.id}
          id={route.id}
          className={`section scroll-mt-20 ${routeIndex % 2 === 0 ? "bg-white" : "bg-surface"}`}
          aria-labelledby={`${route.id}-title`}
        >
          <div className="wrap">
            <div className="mx-auto max-w-3xl text-center">
              <span aria-hidden="true" className="mx-auto grid size-16 place-items-center rounded-full bg-navy text-gold-bright">
                <Icon name={route.icon} size={30} strokeWidth={1.6} />
              </span>
              <h2 id={`${route.id}-title`} className="section-title mt-4">
                {route.title}
              </h2>
              <p className="mt-2 font-semibold text-gold-ink">{route.sub}</p>
              <GreenBar center />
              <p className="mt-6 text-lg leading-relaxed text-muted">{route.description}</p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
              <div className="card p-6 shadow-card sm:p-8">
                <h3 className="text-xl">{route.benefitsTitle}</h3>
                <CheckList items={route.benefits} className="mt-4" />
              </div>
              <div className="card p-6 shadow-card sm:p-8">
                <h3 className="text-xl">{route.stepsTitle}</h3>
                <ol className="mt-5 space-y-4">
                  {route.steps.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span
                        aria-hidden="true"
                        className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-gold-bright"
                      >
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-bold leading-snug text-navy">{step.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="card mt-6 p-6 shadow-card sm:p-8">
              <h3 className="text-xl">{route.docsTitle}</h3>
              <div className={`mt-5 grid gap-6 ${route.docs.length === 3 ? "md:grid-cols-3" : route.docs.length === 2 ? "md:grid-cols-2" : ""}`}>
                {route.docs.map((group) => (
                  <div key={group.group}>
                    <p className="font-semibold text-navy">{group.group}</p>
                    <CheckList items={group.items} className="mt-3 text-sm" />
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">{route.docsNote}</p>
            </div>

            {route.id === "mainland" ? (
              /* The three busy Dubai areas the page targets first. The office is in Al Qusais only. */
              <div id="areas" className="mt-12 scroll-mt-20">
                <h3 className="text-center text-2xl">{copy.areasTitle}</h3>
                <p className="mx-auto mt-3 max-w-3xl text-center leading-relaxed text-muted">{copy.areasSub}</p>
                <ul className="mt-8 grid gap-6 md:grid-cols-3">
                  {copy.areas.map((area) => (
                    <li key={area.name} className="card flex flex-col p-6 shadow-card">
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="icon-tile">
                          <Icon name="mapPin" size={22} />
                        </span>
                        <h4 className="text-xl">{area.name}</h4>
                      </div>
                      <p className="mt-3 mb-4 text-sm leading-relaxed text-muted">{area.text}</p>
                      <p className="mb-6 text-sm">
                        <span className="font-semibold">{copy.areasMetroLabel}:</span> {area.metro}
                      </p>
                      <WhatsAppButton locale={locale} message={area.message} variant="outline" className="mt-auto w-full">
                        {area.cta}
                      </WhatsAppButton>
                    </li>
                  ))}
                </ul>
                <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-muted">{copy.areasNote}</p>
              </div>
            ) : (
              <div className="mt-12">
                <h3 className="text-center text-2xl">{route.optionsTitle}</h3>
                <ul className={`mt-8 grid gap-6 sm:grid-cols-2 ${route.options.length > 2 ? "lg:grid-cols-4" : ""}`}>
                  {route.options.map((option) => (
                    <li key={option.name} className="card flex flex-col p-6 shadow-card">
                      <h4 className="text-lg">{option.name}</h4>
                      <p className="mt-2 mb-6 text-sm leading-relaxed text-muted">{option.text}</p>
                      {/* No link to the free zone's own website: the page keeps its visitors. */}
                      <WhatsAppButton locale={locale} message={option.message} variant="outline" size="sm" className="mt-auto w-full">
                        {copy.optionCta}
                      </WhatsAppButton>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 flex justify-center">
              <WhatsAppButton locale={locale} message={route.message} className="w-full sm:w-auto">
                {route.cta}
              </WhatsAppButton>
            </div>
          </div>
        </section>
      ))}

      {/* 6. Side by side: one card per option on phones, a table from tablets up */}
      <section className="section bg-white" aria-labelledby="compare-title">
        <div className="wrap">
          <Heading id="compare-title" title={copy.compareTitle} />
          <div className="mt-8 grid gap-4 md:hidden">
            {copy.compareColumns.map((column, columnIndex) => (
              <div key={column} className="card overflow-hidden shadow-card">
                <h3 className="bg-navy px-5 py-3 text-lg font-bold text-white">{column}</h3>
                <dl className="divide-y divide-line">
                  {copy.compareRows.map((row) => (
                    <div key={row.label} className="px-5 py-3">
                      <dt className="text-sm font-bold text-muted">{row.label}</dt>
                      <dd className="mt-1 leading-relaxed">{row.values[columnIndex]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div
            role="region"
            aria-labelledby="compare-title"
            tabIndex={0}
            className="card mt-8 hidden overflow-x-auto shadow-card md:block"
          >
            <table className="w-full min-w-[44rem] border-collapse text-start">
              <thead>
                <tr className="bg-navy text-white">
                  <th scope="col" className="p-4 text-start">
                    {copy.compareFeature}
                  </th>
                  {copy.compareColumns.map((column) => (
                    <th key={column} scope="col" className="p-4 text-start">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {copy.compareRows.map((row) => (
                  <tr key={row.label} className="border-t border-line align-top even:bg-surface/60">
                    <th scope="row" className="w-1/5 p-4 text-start">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={copy.compareColumns[index]} className="p-4 leading-relaxed">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted">{copy.compareNote}</p>
        </div>
      </section>

      {/* 7. Cost: no figures on this page (owner, 20 Dec 2026). The visitor asks for a quote. */}
      <section id="cost" className="section bg-gold-soft/45" aria-labelledby="cost-title">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="cost-title" className="section-title">
              {copy.costTitle}
            </h2>
            <GreenBar />
            <div className="mt-6 space-y-4 text-lg leading-relaxed">
              {copy.costText.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="card p-6 shadow-card sm:p-8">
            <span aria-hidden="true" className="icon-tile">
              <Icon name="receipt" size={24} />
            </span>
            <h3 className="mt-4 text-xl">{copy.costFactorsTitle}</h3>
            <CheckList items={copy.costFactors} className="mt-4" />
            <WhatsAppButton locale={locale} message={copy.costMessage} className="mt-6 w-full">
              {copy.costCta}
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* 8. Why us: true points only */}
      <section className="section bg-white" aria-labelledby="why-us-title">
        <div className="wrap">
          <Heading id="why-us-title" title={fill(copy.whyUsTitle)} text={copy.whyUsSub} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {copy.whyUs.map((card) => (
              <li key={card.title} className="card flex items-start gap-4 p-6">
                <span aria-hidden="true" className="icon-tile">
                  <Icon name={card.icon} size={22} />
                </span>
                <div>
                  <h3 className="text-lg leading-snug">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{card.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. "Help me choose": three taps, no typing */}
      <section id="help" className="section bg-surface" aria-labelledby="quick-title">
        <div className="wrap">
          <Heading id="quick-title" title={copy.quickTitle} text={copy.quickText} />
          <div className="mt-10">
            <QuickQuote
              locale={locale}
              formName="business_setup_quick"
              questions={copy.quickQuestions}
              labels={{
                intro: copy.quickIntro,
                outro: copy.quickOutro,
                submit: copy.quickCta,
                note: copy.quickNote,
                ref: copy.msgRef,
              }}
            />
          </div>
        </div>
      </section>

      {/* 10. Questions */}
      <section className="section bg-white" aria-labelledby="landing-faq-title">
        <div className="wrap max-w-4xl">
          <Heading id="landing-faq-title" title={copy.faqTitle} />
          <div className="mt-8">
            <Faq items={faqItems} openFirst />
          </div>
          <div className="mt-10 flex justify-center">
            {mainCta}
          </div>
        </div>
      </section>

      {/* 11. Who we are, in plain words. Advertising platforms expect this on the page. */}
      <section className="border-t border-line bg-white py-12" aria-labelledby="note-title">
        <div className="wrap">
          <div className="flex max-w-3xl gap-4">
            <Icon name="shield" size={26} className="mt-0.5 shrink-0 text-gold-ink" />
            <div>
              <h2 id="note-title" className="text-xl">
                {copy.noteTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{fill(copy.notePrivate)}</p>
              <p className="mt-3 leading-relaxed text-muted">{copy.noteDirect}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Last call to action, on the skyline */}
      <section
        className="relative isolate overflow-hidden border-b border-white/15 bg-navy text-white"
        aria-labelledby="end-title"
      >
        <div
          aria-hidden="true"
          className="absolute inset-y-0 end-0 -z-10 w-full opacity-35 [mask-image:linear-gradient(to_right,transparent,black_70%)] md:w-1/2 rtl:-scale-x-100"
        >
          <Image src={dubaiSkyline} alt="" fill sizes="50vw" className="object-cover object-[50%_30%]" />
        </div>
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

      {/* Tablets and computers: a round WhatsApp button that stays in the corner */}
      <a
        href={buildWhatsAppLink(copy.whatsappMessage, locale)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed end-6 bottom-6 z-30 hidden items-center gap-2.5 rounded-full bg-[#25D366] py-3 ps-3.5 pe-5 font-bold text-white shadow-2xl transition-transform hover:scale-105 md:flex"
      >
        <WhatsAppIcon size={30} className="shrink-0" />
        {copy.ctaShort}
        <span className="sr-only"> ({tCommon("newTab")})</span>
      </a>

      {/* Phones: the bar at the bottom opens WhatsApp with this page's message */}
      <MobileChatBar locale={locale} message={copy.whatsappMessage} />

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
          options: copy.routes.map((route) => ({ name: route.title, description: route.description })),
          priceFrom: null, // no prices on this page (owner, 20 Dec 2026)
          area: "dubai",
          places: ["Al Qusais", "Deira", "Business Bay"],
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
