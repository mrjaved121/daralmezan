import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import dubaiSkyline from "@/assets/images/dubai-skyline.webp";
import { contact, site } from "@/config/site";
import { landingBusinessSetup } from "@/data/landingBusinessSetup";
import {
  dmccSetupTotal,
  freeZoneSteps,
  mainlandSteps,
  stepsCheckedOn,
  type SetupStep,
} from "@/data/setupSteps";
import { getService } from "@/data/services";
import {
  emirateNames,
  emirateOrder,
  freeZonePrices,
  mainlandPrices,
  noPublishedPrice,
  type PriceRow,
} from "@/data/setupPrices";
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
import MobileChatBar from "@/components/MobileChatBar";
import QuickQuote from "@/components/QuickQuote";
import SetupConsultForm from "@/components/SetupConsultForm";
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
  const tService = await getTranslations("ServicePage");
  const tCommon = await getTranslations("Common");

  const brand = brandName(locale);
  const fill = (text: string) => text.replaceAll("{brand}", brand);
  const service = getService("business-setup");
  const documents = service ? service.documentsNeeded[locale] : [];
  const [mainland, freeZone, offshore] = copy.types;

  // Prices: the cards and the complete list are built from src/data/setupPrices.ts.
  const showPackages = site.setupFeeFrom > 0;
  const isAr = locale === "ar";
  const fee = formatPrice(site.setupFeeFrom);
  const money = (text: string) => text.replaceAll("{fee}", fee);
  const say = (text: string | { en: string; ar: string }) =>
    typeof text === "string" ? text : pick(locale, text.en, text.ar);

  /** "from AED 4,444 a year" or "ابتداءً من 4,444 درهماً سنوياً". */
  const priceText = (row: PriceRow) => {
    if (row.amount === null) return copy.setByActivity;
    const usd = row.currency === "USD";
    const figure = Array.isArray(row.amount)
      ? `${formatPrice(row.amount[0])} ${isAr ? "إلى" : "to"} ${formatPrice(row.amount[1])}`
      : formatPrice(row.amount);
    const period = {
      year: isAr ? " سنوياً" : " a year",
      "first-year": isAr ? " للسنة الأولى" : " first year",
      "two-years": isAr ? " لسنتين" : " for 2 years",
    };
    const tail = row.per ? period[row.per] : "";
    if (isAr) return `${row.from ? "ابتداءً من " : ""}${figure} ${usd ? "دولار" : "درهم"}${tail}`;
    return `${row.from ? "from " : ""}${usd ? "USD" : "AED"} ${figure}${tail}`;
  };
  /** The small line under a name: package, visa count and note. */
  const detailText = (row: PriceRow) =>
    [
      say(row.pkg),
      row.visa === 0 ? copy.visaNone : row.visa === 1 ? copy.visaOne : "",
      row.note ? say(row.note) : "",
    ]
      .filter(Boolean)
      .join(isAr ? "، " : ", ");
  const lowest = (rows: PriceRow[]) =>
    Math.min(
      ...rows.flatMap((row) =>
        row.card && typeof row.amount === "number" && row.currency !== "USD" ? [row.amount] : [],
      ),
    );
  const byPrice = (rows: PriceRow[]) =>
    [...rows].sort((one, two) => {
      // Dirham prices first, cheapest first; prices in dollars and "set by activity" last.
      const value = (row: PriceRow) => {
        if (row.amount === null) return Infinity;
        const figure = Array.isArray(row.amount) ? row.amount[0] : row.amount;
        return row.currency === "USD" ? 1e9 + figure : figure;
      };
      return value(one) - value(two);
    });
  const dubaiZoneLow = Math.min(
    ...freeZonePrices.flatMap((row) =>
      row.emirate === "dubai" && row.visa === 0 && typeof row.amount === "number" && row.per === "year" && row.amount > 10000
        ? [row.amount]
        : [],
    ),
  );
  // Numbers for the short answer, the key facts and the questions, taken from the same data
  // as the price list, so the page never says two different things.
  const dmccPackage = freeZonePrices.find((row) => row.name.en === "DMCC");
  const number = (value: number) => (Number.isFinite(value) ? formatPrice(value) : "");
  const fillAll = (text: string) =>
    fill(text)
      .replaceAll("{fee}", fee)
      .replaceAll("{fzLow}", number(lowest(freeZonePrices)))
      .replaceAll("{dubaiLow}", number(dubaiZoneLow))
      .replaceAll("{dmcc}", formatPrice(dmccSetupTotal))
      .replaceAll("{total}", formatPrice(dmccSetupTotal))
      .replaceAll(
        "{dmccPkg}",
        dmccPackage && typeof dmccPackage.amount === "number" ? formatPrice(dmccPackage.amount) : "",
      )
      .replaceAll("{address}", isAr ? contact.addressLineAr : contact.addressLine)
      .replaceAll("{date}", say(stepsCheckedOn));
  const stepLists: { id: string; title: string; sub: string; sum: string; steps: SetupStep[] }[] = [
    {
      id: "steps-mainland",
      title: copy.stepsMainlandTitle,
      sub: copy.stepsMainlandSub,
      sum: fillAll(copy.stepsMainlandSum),
      steps: mainlandSteps,
    },
    {
      id: "steps-free-zone",
      title: copy.stepsFreeZoneTitle,
      sub: copy.stepsFreeZoneSub,
      sum: fillAll(copy.stepsFreeZoneSum),
      steps: freeZoneSteps,
    },
  ];

  // One card for the mainland, one for the free zones, in the order of copy.packages.
  const cards = [
    { rows: byPrice(mainlandPrices.filter((row) => row.card)), low: lowest(mainlandPrices), extraRow: null },
    {
      rows: byPrice(freeZonePrices.filter((row) => row.card)),
      low: lowest(freeZonePrices),
      extraRow: {
        label: copy.dubaiZonesLabel,
        value: isAr ? `ابتداءً من ${formatPrice(dubaiZoneLow)} درهم سنوياً` : `from AED ${formatPrice(dubaiZoneLow)} a year`,
      },
    },
  ];
  const priceGroups = [
    { title: copy.listFreeZones, rows: freeZonePrices },
    { title: copy.listMainland, rows: mainlandPrices },
  ];

  const faqItems = copy.faq.map((item) => ({
    question: fillAll(item.question),
    answer: fillAll(item.answer),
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
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90 sm:text-xl">
              {copy.heroSub}
            </p>
            {/* Second way in. Phones have the WhatsApp bar at the bottom instead. */}
            <a
              href={buildWhatsAppLink(copy.whatsappMessage, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-7 border border-white/40 text-white transition-colors hover:border-white hover:bg-white/10 max-sm:hidden"
            >
              <WhatsAppIcon size={22} className="shrink-0 text-gold-bright" />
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
              />
            </div>
          </div>
        </div>

        {/* Green wave at the bottom edge */}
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

      {/* Short answer first: what it costs, in a few lines, for readers and AI assistants */}
      <section className="bg-white pt-14 pb-4 lg:pt-20" aria-labelledby="answer-title">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <h2 id="answer-title" className="section-title">
              {copy.quickTitle2}
            </h2>
            <GreenBar />
            <p className="mt-6 text-lg leading-relaxed">{fillAll(copy.quickAnswer)}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#quote" className="btn btn-gold w-full sm:w-auto">
                {copy.formSubmit}
                <Icon name="arrowRight" size={20} className="shrink-0 rtl:rotate-180" />
              </a>
              <a href="#steps" className="btn border border-line text-navy hover:bg-surface w-full sm:w-auto">
                {copy.stepsTitle}
              </a>
            </div>
          </div>
          <div className="card p-6 shadow-card sm:p-7">
            <h3 className="text-lg">{copy.keyFactsTitle}</h3>
            <CheckList items={copy.keyFacts.map(fillAll)} className="mt-4 text-sm" />
          </div>
        </div>
      </section>

      {/* Prices: two summary cards, then the complete list by emirate */}
      {showPackages ? (
        <section id="packages" className="section bg-surface" aria-labelledby="packages-title">
          <div className="wrap">
            <Heading id="packages-title" title={copy.packagesTitle} text={copy.packagesSub} />
            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {copy.packages.map((item, index) => {
                const card = cards[index];
                return (
                  <li key={item.title} className="card flex flex-col p-6 shadow-card sm:p-8">
                    <div className="flex items-center gap-4">
                      <span aria-hidden="true" className="icon-tile">
                        <Icon name={item.icon} size={24} />
                      </span>
                      <h3 className="text-2xl">{item.title}</h3>
                    </div>
                    <p className="mt-3 leading-relaxed text-muted">{item.forWho}</p>

                    <p className="mt-6 text-sm font-semibold text-muted">{item.priceLabel}</p>
                    <p className="package-price">
                      {isAr ? `${formatPrice(card.low)} درهم` : `AED ${formatPrice(card.low)}`}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{money(item.priceNote)}</p>

                    <dl className="quote-slip slip-marked mt-5 max-w-none!">
                      {card.rows.map((row) => (
                        <div
                          key={row.name.en}
                          className={row.amount === card.low ? "is-strong" : undefined}
                        >
                          <dt>{say(row.name)}</dt>
                          <dd>{priceText(row)}</dd>
                        </div>
                      ))}
                      {card.extraRow ? (
                        <div>
                          <dt>{card.extraRow.label}</dt>
                          <dd>{card.extraRow.value}</dd>
                        </div>
                      ) : null}
                      <div>
                        <dt>{copy.feeLabel}</dt>
                        <dd>{isAr ? `ابتداءً من ${fee} درهم` : `from AED ${fee}`}</dd>
                      </div>
                    </dl>

                    <p className="mt-6 font-semibold">{copy.packagesIncludesTitle}</p>
                    <CheckList items={item.includes} className="mt-3 text-sm" />
                    <p className="mt-4 mb-6 text-sm leading-relaxed text-muted">{item.extra}</p>

                    <WhatsAppButton
                      locale={locale}
                      variant="outline"
                      message={item.message}
                      className="mt-auto w-full"
                    >
                      {item.cta}
                    </WhatsAppButton>
                  </li>
                );
              })}
            </ul>

            {/* The complete list: every authority we checked, by emirate */}
            <div className="mx-auto mt-14 max-w-3xl text-center">
              <h3 className="text-2xl">{copy.listTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted">{copy.listSub}</p>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-start">
              {priceGroups.map((group) => (
                <div key={group.title} className="card p-5 shadow-card sm:p-7">
                  <h4 className="text-xl">{group.title}</h4>
                  {emirateOrder.map((emirate) => {
                    const rows = byPrice(group.rows.filter((row) => row.emirate === emirate));
                    if (rows.length === 0) return null;
                    return (
                      <div key={emirate} className="mt-5">
                        <p className="eyebrow">{say(emirateNames[emirate])}</p>
                        <ul className="price-list mt-2">
                          {rows.map((row) => (
                            <li key={row.name.en}>
                              <div>
                                {/* Plain text on purpose: this page is for adverts, so it sends no visitor away. */}
                                <p className="font-semibold text-navy">{say(row.name)}</p>
                                <p className="mt-0.5 text-sm leading-relaxed text-muted">{detailText(row)}</p>
                              </div>
                              <p className="price-list-amount">{priceText(row)}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="card mx-auto mt-6 max-w-5xl p-5 sm:p-7">
              <h4 className="text-lg">{copy.listNoPriceTitle}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">{say(noPublishedPrice)}</p>
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted">
              {copy.packagesNote}
            </p>
            <div className="mt-8 flex justify-center">
              <WhatsAppButton locale={locale} message={copy.whatsappMessage} className="w-full sm:w-auto">
                <span className="sm:hidden">{copy.ctaShort}</span>
                <span className="max-sm:hidden">{copy.cta}</span>
              </WhatsAppButton>
            </div>
          </div>
        </section>
      ) : null}

      {/* 2. Mainland or free zone */}
      <section className="section bg-white" aria-labelledby="types-title">
        <div className="wrap">
          <Heading id="types-title" title={copy.typesTitle} text={copy.typesSub} />
          <p className="mx-auto mt-6 max-w-3xl text-center leading-relaxed text-muted">
            {fill(copy.about)}
          </p>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {[mainland, freeZone].map((type) => (
              <li
                key={type.title}
                className="card relative flex flex-col gap-5 overflow-hidden p-6 shadow-card sm:flex-row sm:p-8"
              >
                {/* Green corner, as in the brand artwork */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 48"
                  className="absolute start-0 top-0 h-12 w-40 text-gold rtl:-scale-x-100"
                >
                  <path d="M0 0 H160 C 96 4, 36 16, 0 48 Z" fill="currentColor" />
                </svg>
                <span aria-hidden="true" className="relative mt-4 shrink-0 text-gold-ink sm:mt-6">
                  <Icon name={type.icon} size={72} strokeWidth={1.4} />
                </span>
                <div className="sm:border-s sm:border-line sm:ps-6">
                  <h3 className="text-2xl">{type.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{type.summary}</p>
                  <CheckList items={type.points} className="mt-4 text-sm" />
                </div>
              </li>
            ))}
          </ul>

          {/* The third option, for holding companies */}
          <div className="card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
            <span aria-hidden="true" className="icon-tile">
              <Icon name={offshore.icon} size={24} />
            </span>
            <div className="flex-1">
              <h3 className="text-lg">{offshore.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{offshore.summary}</p>
            </div>
            <WhatsAppButton
              locale={locale}
              message={offshore.message}
              size="sm"
              variant="gold"
              className="shrink-0 bg-white! text-gold-ink! ring-1 ring-gold-ink hover:bg-gold-soft!"
            >
              {offshore.cta}
            </WhatsAppButton>
          </div>

          <div className="mt-10 flex justify-center">
            <a href="#help" className="btn btn-gold w-full px-10 sm:w-auto">
              {copy.routesCta}
              <Icon name="arrowRight" size={20} className="shrink-0 rtl:rotate-180" />
            </a>
          </div>

          {/* The same facts side by side: one card per option on phones, a table from tablets up. */}
          <h3 id="compare-title" className="mt-16 text-center text-2xl">
            {copy.compareTitle}
          </h3>
          <div className="mt-6 grid gap-4 md:hidden">
            {copy.compareColumns.map((column, columnIndex) => (
              <div key={column} className="card overflow-hidden shadow-card">
                <h4 className="bg-navy px-5 py-3 text-lg font-bold text-white">{column}</h4>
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
            className="card mt-6 hidden overflow-x-auto shadow-card md:block"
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
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted">
            {copy.compareNote}
          </p>
        </div>
      </section>

      {/* 3. "Help me choose": three taps, no typing */}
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

      {/* 4. Steps with the government fee for each, mainland and free zone (src/data/setupSteps.ts) */}
      <section id="steps" className="section bg-gold-soft/45" aria-labelledby="steps-title">
        <div className="wrap">
          <Heading id="steps-title" title={copy.stepsTitle} text={copy.stepsSub} />
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted">
            {fillAll(copy.stepsChecked)}
          </p>
          <div className="mt-10 grid gap-10 xl:grid-cols-2 xl:items-start">
            {stepLists.map((list) => (
              <section key={list.id} aria-labelledby={list.id} className="card p-5 shadow-card sm:p-7">
                <h3 id={list.id} className="text-2xl">
                  {list.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{list.sub}</p>
                <ol className="mt-6 divide-y divide-line">
                  {list.steps.map((step, index) => (
                    <li key={step.title.en} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                      <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-gold-bright"
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-lg leading-snug">{say(step.title)}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{say(step.text)}</p>
                        <dl className="mt-3 grid gap-x-4 gap-y-1 rounded-lg bg-surface p-3 text-sm sm:grid-cols-[auto_minmax(0,1fr)]">
                          <dt className="font-semibold text-muted">{copy.stepsPaidTo}</dt>
                          <dd>{say(step.authority)}</dd>
                          <dt className="font-semibold text-muted">{copy.stepsFee}</dt>
                          <dd className="font-semibold text-navy">{say(step.fee)}</dd>
                          <dt className="font-semibold text-muted">{copy.stepsSource}</dt>
                          {/* Named, not linked: the page keeps its visitors. */}
                          <dd className="text-muted">{say(step.source)}</dd>
                        </dl>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 rounded-lg border border-gold/40 bg-gold-soft/40 p-4 text-sm leading-relaxed">
                  {list.sum}
                </p>
              </section>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <WhatsAppButton locale={locale} message={copy.whatsappMessage} className="w-full sm:w-auto">
              <span className="sm:hidden">{copy.ctaShort}</span>
              <span className="max-sm:hidden">{copy.cta}</span>
            </WhatsAppButton>
          </div>
        </div>
      </section>

      {/* 5. What we do for the client */}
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
                <span
                  aria-hidden="true"
                  className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-navy text-gold-bright"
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

      {/* 6. Documents and cost on one side, questions on the other */}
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
                      className="grid size-6 shrink-0 place-items-center rounded-full bg-navy text-gold-bright"
                    >
                      <Icon name="check" size={14} strokeWidth={3.5} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">{tService("docsNote")}</p>
            </section>

            <section aria-labelledby="cost-title" className="card mt-10 p-6 shadow-card sm:p-8">
              <span aria-hidden="true" className="icon-tile">
                <Icon name="receipt" size={24} />
              </span>
              <h2 id="cost-title" className="mt-5 text-2xl">
                {copy.costTitle}
              </h2>
              {/* The starting fee shows only when `priceFrom` is set for "business-setup". */}
              {service && service.priceFrom !== null ? (
                <p className="mt-3 text-lg font-bold text-gold-ink">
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
                size="sm"
                className="mt-6 w-full sm:w-auto"
              >
                {copy.costCta}
              </WhatsAppButton>
            </section>
          </div>

          <section aria-labelledby="landing-faq-title" className="lg:border-s lg:border-line lg:ps-12">
            <h2 id="landing-faq-title" className="text-3xl">
              {copy.faqTitle}
            </h2>
            <GreenBar />
            <div className="mt-7">
              <Faq items={faqItems} openFirst />
            </div>
          </section>
        </div>
      </div>

      {/* 7. Other services: links into the rest of the site */}
      <section className="section bg-surface" aria-labelledby="related-title">
        <div className="wrap">
          <Heading id="related-title" title={copy.relatedTitle} text={copy.relatedText} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={href(locale, `/services/${item.slug}`)}
                  className="card group flex h-full items-start gap-4 p-5 transition-colors hover:border-gold"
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
      <section className="bg-white py-12" aria-labelledby="note-title">
        <div className="wrap">
          <div className="flex max-w-3xl gap-4">
            <Icon name="shield" size={26} className="mt-0.5 shrink-0 text-gold-ink" />
            <div>
              <h2 id="note-title" className="text-xl">
                {copy.noteTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{fill(copy.notePrivate)}</p>
              <p className="mt-3 leading-relaxed text-muted">
                {copy.noteDirect} {copy.noteLinkLabel}.
              </p>
              <p className="mt-3 leading-relaxed text-muted">
                {copy.noteGuide} {copy.noteGuideLabel}.
              </p>
              <p className="mt-3 leading-relaxed text-muted">{copy.noteFees}</p>
              <LastChecked locale={locale} className="mt-3 text-sm leading-relaxed text-muted" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Last call to action, on the skyline. The footer below starts with a line. */}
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
          <WhatsAppButton
            locale={locale}
            message={copy.whatsappMessage}
            variant="bright"
            className="w-full shrink-0 sm:w-auto"
          >
            {copy.endCta}
          </WhatsAppButton>
        </div>
      </section>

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
          options: copy.types.map((type) => ({ name: type.title, description: type.summary })),
          priceFrom: service ? service.priceFrom : null,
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
