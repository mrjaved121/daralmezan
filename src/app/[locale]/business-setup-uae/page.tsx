import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { landingBusinessSetup, officialBusinessUrl } from "@/data/landingBusinessSetup";
import { getService } from "@/data/services";
import { routing } from "@/i18n/routing";
import { brandName, formatPrice, href, languagesList, pick } from "@/lib/format";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  faqJsonLd,
  landingServiceJsonLd,
  pageMetadata,
  webPageJsonLd,
} from "@/lib/seo";
import CheckList from "@/components/CheckList";
import ContactForm from "@/components/ContactForm";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import LastChecked from "@/components/LastChecked";
import MobileChatBar from "@/components/MobileChatBar";
import QuickQuote from "@/components/QuickQuote";
import SectionHeading from "@/components/SectionHeading";
import SkylinePanel from "@/components/SkylinePanel";
import Steps from "@/components/Steps";
import WhatsAppButton from "@/components/WhatsAppButton";

/**
 * Landing page: "Business setup in the UAE".
 * Use /en/business-setup-uae or /ar/business-setup-uae as the address of your adverts.
 * The page is also open to search engines: it is in the sitemap and has its own
 * structured data. It is about the whole UAE. The service page
 * /services/business-setup is about Dubai, so the two do not compete.
 * All of its text is in src/data/landingBusinessSetup.ts.
 */
const PATH = "/business-setup-uae";

/** Services shown near the end of the page, in this order. */
const RELATED = [
  "business-setup",
  "employment-visa",
  "golden-visa",
  "bank-account-opening",
  "vat-corporate-tax",
  "pro-services",
];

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

/** Puts the green underline under the last words of the title. */
function MarkedTitle({ title, mark }: { title: string; mark: string }) {
  const start = title.lastIndexOf(mark);
  if (start === -1) return title;
  return (
    <>
      {title.slice(0, start)}
      <span className="underline-green">{mark}</span>
    </>
  );
}

export default async function BusinessSetupLandingPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const copy = landingBusinessSetup[locale];
  const tContact = await getTranslations("ContactPage");
  const tService = await getTranslations("ServicePage");
  const tFooter = await getTranslations("Footer");

  const brand = brandName(locale);
  const fill = (text: string) => text.replaceAll("{brand}", brand);
  const service = getService("business-setup");
  const documents = service ? service.documentsNeeded[locale] : [];
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);

  // Button text: the short form on narrow phones, the full form from 640px up.
  const ctaText = (
    <>
      <span className="sm:hidden">{copy.ctaShort}</span>
      <span className="max-sm:hidden">{copy.cta}</span>
    </>
  );

  const faqItems = copy.faq.map((item) => ({
    question: fill(item.question),
    answer: fill(item.answer),
  }));

  const related = RELATED.flatMap((slug) => {
    const item = getService(slug);
    if (!item) return [];
    return [
      {
        slug,
        icon: item.icon,
        // The service page is about Dubai, so the link says so.
        title:
          slug === "business-setup"
            ? copy.relatedDubai
            : pick(locale, item.titleEn, item.titleAr),
        text: pick(locale, item.shortEn, item.shortAr),
      },
    ];
  });

  const trust = [
    ...copy.trust,
    copy.languagesLine.replace("{languages}", languagesList(locale)),
    ...(licensedBy ? [tFooter("licensedBy", { name: licensedBy })] : []),
  ];

  return (
    <div data-landing="business-setup-uae">
      {/* 1. Offer on one side, quote form on the Dubai photo */}
      <section className="bg-white" aria-labelledby="hero-title">
        <div className="grid lg:grid-cols-2">
          <div className="split-start flex flex-col justify-center py-12 lg:py-14">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 id="hero-title" className="h-hero mt-4">
              <MarkedTitle title={copy.h1} mark={copy.h1Mark} />
            </h1>
            <p className="mt-6 text-xl font-bold text-green-ink sm:text-2xl">{copy.heroLine}</p>
            <p className="lead mt-5">{copy.lead}</p>
            <div className="mt-8 flex flex-col gap-x-4 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
              <WhatsAppButton locale={locale} message={copy.whatsappMessage}>
                {ctaText}
              </WhatsAppButton>
              <a
                href="#steps"
                className="inline-flex min-h-11 items-center justify-center gap-2 px-1 font-bold hover:text-green-ink"
              >
                {copy.secondary}
                <Icon name="arrowRight" size={18} className="rtl:rotate-180" />
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              {trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Icon name="check" size={18} strokeWidth={3} className="shrink-0 text-green-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <SkylinePanel>
            <div id="quote" className="w-full max-w-lg rounded-xl bg-white p-5 shadow-2xl sm:p-7">
              <h2 className="text-2xl">{copy.formTitle}</h2>
              <p className="mt-1.5 mb-5 text-muted">{copy.formIntro}</p>
              <ContactForm
                locale={locale}
                formName="business_setup_uae"
                services={copy.typeOptions}
                labels={{
                  name: tContact("name"),
                  phone: tContact("phoneField"),
                  service: copy.typeLabel,
                  serviceChoose: copy.typeChoose,
                  serviceOther: copy.typeOther,
                  message: copy.messageLabel,
                  messagePlaceholder: copy.messagePlaceholder,
                  submit: tContact("submit"),
                  note: tContact("formNote"),
                  msgIntro: copy.msgIntro,
                  msgPhone: copy.msgPhone,
                  msgService: copy.msgType,
                  msgRef: copy.msgRef,
                }}
              />
            </div>
          </SkylinePanel>
        </div>
      </section>

      {/* 2. Mainland, free zone or offshore */}
      <section className="section bg-surface" aria-labelledby="types-title">
        <div className="wrap">
          <SectionHeading
            id="types-title"
            eyebrow={copy.typesEyebrow}
            title={copy.typesTitle}
            subtitle={copy.typesSub}
          />
          <p className="mx-auto mt-6 max-w-3xl text-center leading-relaxed">{fill(copy.about)}</p>
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {copy.types.map((type) => (
              <li key={type.title} className="card flex flex-col p-6 shadow-card sm:p-8">
                <span aria-hidden="true" className="icon-tile">
                  <Icon name={type.icon} size={24} />
                </span>
                <h3 className="mt-5 text-2xl">{type.title}</h3>
                <p className="mt-3 leading-relaxed font-semibold">{type.bestFor}</p>
                <CheckList items={type.points} className="mt-4 mb-6" />
                <WhatsAppButton
                  locale={locale}
                  message={type.message}
                  size="sm"
                  className="mt-auto w-full"
                >
                  {type.cta}
                </WhatsAppButton>
              </li>
            ))}
          </ul>

          {/* The same facts as a table. Phones scroll it sideways inside its box. */}
          <h3 id="compare-title" className="mt-14 text-center text-2xl">
            {copy.compareTitle}
          </h3>
          <div
            role="region"
            aria-labelledby="compare-title"
            tabIndex={0}
            className="card mt-6 overflow-x-auto shadow-card"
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
                  <tr key={row.label} className="border-t border-line align-top">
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
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted">
            {copy.compareNote}
          </p>
        </div>
      </section>

      {/* 2b. Three taps, no typing: the fastest way to ask */}
      <section className="section bg-white" aria-labelledby="quick-title">
        <div className="wrap">
          <SectionHeading
            id="quick-title"
            eyebrow={copy.quickEyebrow}
            title={copy.quickTitle}
            subtitle={copy.quickText}
          />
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

      {/* 3. What we do for the client */}
      <section className="bg-white" aria-labelledby="included-title">
        <div className="grid lg:grid-cols-2">
          <div className="split-start flex flex-col justify-center bg-navy py-14 text-white lg:py-24">
            <p className="eyebrow eyebrow-dark">{copy.includedEyebrow}</p>
            <h2 id="included-title" className="section-title mt-3">
              {copy.includedTitle}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-on-navy">{copy.includedText}</p>
            <WhatsAppButton
              locale={locale}
              message={copy.whatsappMessage}
              variant="bright"
              className="mt-8 w-full sm:w-auto sm:self-start"
            >
              {ctaText}
            </WhatsAppButton>
          </div>
          <ul className="split-end grid content-center gap-4 py-14 sm:grid-cols-2 lg:py-24">
            {copy.included.map((item) => (
              <li key={item.title} className="card flex items-start gap-3 p-5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-green-ink text-white"
                >
                  <Icon name="check" size={16} strokeWidth={3.5} />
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

      {/* 4. Steps */}
      <section id="steps" className="section bg-surface" aria-labelledby="steps-title">
        <div className="wrap">
          <SectionHeading
            id="steps-title"
            eyebrow={copy.stepsEyebrow}
            title={copy.stepsTitle}
            subtitle={copy.stepsSub}
          />
          <div className="mt-10">
            <Steps steps={copy.steps} />
          </div>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton
              locale={locale}
              message={copy.whatsappMessage}
              className="w-full sm:w-auto"
            >
              {ctaText}
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* 5. Documents and cost */}
      <div className="section">
        <div className="wrap grid gap-5 md:grid-cols-2">
          <section aria-labelledby="docs-title" className="card p-6 shadow-card sm:p-8">
            <span aria-hidden="true" className="icon-tile">
              <Icon name="fileText" size={24} />
            </span>
            <h2 id="docs-title" className="mt-5 text-2xl">
              {copy.docsTitle}
            </h2>
            <CheckList items={documents} className="mt-3" />
            <p className="mt-5 rounded-lg bg-surface p-4 text-sm leading-relaxed">
              {tService("docsNote")}
            </p>
          </section>

          <section aria-labelledby="cost-title" className="card p-6 shadow-card sm:p-8">
            <span aria-hidden="true" className="icon-tile">
              <Icon name="receipt" size={24} />
            </span>
            <h2 id="cost-title" className="mt-5 text-2xl">
              {copy.costTitle}
            </h2>
            {/* The starting fee shows only when `priceFrom` is set for "business-setup". */}
            {service && service.priceFrom !== null ? (
              <p className="mt-3 text-lg font-bold text-green-ink">
                {tService("priceFrom", { price: formatPrice(service.priceFrom) })}
              </p>
            ) : null}
            <p className="mt-3 leading-relaxed text-muted">{copy.costText}</p>
            <p className="mt-4 font-semibold">{copy.costListTitle}</p>
            <CheckList items={copy.costList} className="mt-3" />
            <p className="mt-5 rounded-lg bg-surface p-4 text-sm leading-relaxed">{copy.costEnd}</p>
            <WhatsAppButton
              locale={locale}
              message={copy.whatsappMessage}
              className="mt-6 w-full sm:w-auto"
            >
              {copy.costCta}
            </WhatsAppButton>
          </section>
        </div>
      </div>

      {/* 6. Questions */}
      <section className="section bg-surface" aria-labelledby="landing-faq-title">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div>
            <p className="eyebrow">{copy.faqEyebrow}</p>
            <h2 id="landing-faq-title" className="section-title mt-3">
              {copy.faqTitle}
            </h2>
          </div>
          <Faq items={faqItems} openFirst />
        </div>
      </section>

      {/* 7. Other services: links into the rest of the site */}
      <section className="section bg-white" aria-labelledby="related-title">
        <div className="wrap">
          <SectionHeading
            id="related-title"
            eyebrow={copy.relatedEyebrow}
            title={copy.relatedTitle}
            subtitle={copy.relatedText}
          />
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
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                      {item.text}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Who we are, in plain words. Advertising platforms expect this on the page. */}
      <section className="bg-surface py-12" aria-labelledby="note-title">
        <div className="wrap">
          <div className="max-w-3xl">
            <h2 id="note-title" className="text-xl">
              {copy.noteTitle}
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{fill(copy.notePrivate)}</p>
            <p className="mt-3 leading-relaxed text-muted">
              {copy.noteDirect}{" "}
              <a
                href={officialBusinessUrl[locale]}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex min-h-11 items-center"
              >
                {copy.noteLinkLabel}
              </a>
            </p>
            <p className="mt-3 leading-relaxed text-muted">{copy.noteFees}</p>
            <LastChecked locale={locale} className="mt-3 text-sm leading-relaxed text-muted" />
          </div>
        </div>
      </section>

      {/* 9. Last call to action */}
      <CtaBand
        locale={locale}
        variant="navy"
        title={copy.endTitle}
        text={copy.endText}
        message={copy.whatsappMessage}
      />

      {/* Phones: the bar at the bottom opens WhatsApp with this page's message */}
      <MobileChatBar locale={locale} message={copy.whatsappMessage} label={copy.ctaShort} />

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
          name: copy.h1,
          description: copy.metaDescription,
          options: copy.types.map((type) => ({ name: type.title, description: type.bestFor })),
          priceFrom: service ? service.priceFrom : null,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: brand, url: absoluteUrl(locale, "/") },
          { name: copy.h1, url: absoluteUrl(locale, PATH) },
        ])}
      />
      <JsonLd data={faqJsonLd(faqItems)} />
    </div>
  );
}
