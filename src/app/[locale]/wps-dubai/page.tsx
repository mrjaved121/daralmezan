import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { landingWps, wpsOfficialUrls } from "@/data/landingWps";
import { landingWpsAd, wpsAdFaq, wpsKeyDays } from "@/data/landingWpsAd";
import { routing } from "@/i18n/routing";
import { brandName } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/seo";
import CheckList from "@/components/CheckList";
import Faq from "@/components/Faq";
import Icon, { WhatsAppIcon } from "@/components/Icon";
import LastChecked from "@/components/LastChecked";
import MobileChatBar from "@/components/MobileChatBar";
import SetupConsultForm from "@/components/SetupConsultForm";
import WhatsAppButton from "@/components/WhatsAppButton";

/**
 * Advertising page: "WPS in Dubai".
 * Use /en/wps-dubai or /ar/wps-dubai as the address of your adverts.
 *
 * It has no site menu and one action, a WhatsApp enquiry (button, form and the
 * bar at the bottom of phones). Search engines are asked not to list it: the
 * page made for search is /wps-salary-processing-dubai, and two pages for the
 * same search would compete. It is not in the sitemap for the same reason.
 *
 * New text is in src/data/landingWpsAd.ts. The rules, the form labels, the
 * cost text and the questions come from src/data/landingWps.ts.
 */
const PATH = "/wps-dubai";

type Props = PageProps<"/[locale]/wps-dubai">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const ad = landingWpsAd[locale];
  return {
    ...pageMetadata({ locale, path: PATH, title: ad.metaTitle, description: ad.metaDescription }),
    robots: { index: false, follow: true },
  };
}

function Heading({
  id,
  title,
  text,
  onNavy = false,
}: {
  id: string;
  title: string;
  text?: string;
  onNavy?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <span aria-hidden="true" className="rule-gold" />
      <h2 id={id} className="section-title mt-5">
        {title}
      </h2>
      {text ? (
        <p className={`mt-3 text-lg leading-relaxed ${onNavy ? "text-on-navy" : "text-muted"}`}>{text}</p>
      ) : null}
    </div>
  );
}

function HeroTitle({ title, mark }: { title: string; mark: string }) {
  const start = title.lastIndexOf(mark);
  if (start === -1) return title;
  return (
    <>
      {title.slice(0, start)}
      <span className="text-gold-bright">{mark}</span>
    </>
  );
}

const DAYS = Array.from({ length: 21 }, (_, index) => index + 1);
const DAY_COLUMNS = { gridTemplateColumns: "repeat(21, minmax(0, 1fr))" };

export default async function WpsAdPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const ad = landingWpsAd[locale];
  const copy = landingWps[locale];
  const tCommon = await getTranslations("Common");

  const brand = brandName(locale);
  const fill = (text: string) => text.replaceAll("{brand}", brand);
  const faqItems = wpsAdFaq.flatMap((position) => {
    const item = copy.faq[position];
    return item ? [{ question: fill(item.question), answer: fill(item.answer) }] : [];
  });
  const lateDays = [{ day: ad.dueDay, title: ad.dueTitle, text: ad.dueText }, ...copy.timeline];

  return (
    <div data-landing="wps-dubai">
      {/* 1. Offer, main button and the short form */}
      <section className="panel-navy" aria-labelledby="hero-title">
        <div className="wrap grid gap-x-12 gap-y-9 pt-9 pb-14 lg:grid-cols-[minmax(0,1fr)_27rem] lg:pt-16 lg:pb-20">
          <div className="lg:self-center">
            <div className="flex items-center gap-4">
              {/* Calendar leaf: salaries are due on day 1 */}
              <span
                aria-hidden="true"
                className="grid w-[5.5rem] shrink-0 overflow-hidden rounded-lg bg-white text-center whitespace-nowrap text-navy shadow-lift"
              >
                <span className="bg-gold py-1 text-xs leading-none font-bold tracking-[0.12em] uppercase rtl:tracking-normal">
                  {ad.leafTop}
                </span>
                <span className="font-display pt-1.5 text-[2.5rem] leading-none font-bold">1</span>
                <span className="pt-0.5 pb-2 text-xs leading-none font-semibold text-muted">{ad.leafBottom}</span>
              </span>
              <p className="text-sm leading-snug font-bold tracking-[0.14em] text-gold-bright uppercase rtl:tracking-normal">
                {ad.eyebrow}
              </p>
            </div>

            <h1 id="hero-title" className="h-hero mt-6 max-w-2xl">
              <HeroTitle title={ad.heroTitle} mark={ad.heroMark} />
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-navy sm:text-xl">{ad.heroSub}</p>

            <ul className="mt-7 space-y-3">
              {ad.heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 font-semibold">
                  <span
                    aria-hidden="true"
                    className="grid size-6 shrink-0 place-items-center rounded-full bg-gold text-navy"
                  >
                    <Icon name="check" size={14} strokeWidth={3.5} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            {/* Phones use the bar fixed to the bottom of the screen instead. */}
            <WhatsAppButton
              locale={locale}
              message={ad.whatsappMessage}
              variant="bright"
              className="mt-9 max-md:hidden"
            >
              {ad.cta}
            </WhatsAppButton>
          </div>

          <div id="quote" className="rounded-2xl border-t-4 border-gold bg-white p-6 text-navy shadow-lift sm:p-8 lg:self-center">
            <h2 id="consult-title" className="text-2xl leading-snug">
              {copy.formTitle}
            </h2>
            <div className="mt-6">
              <SetupConsultForm
                locale={locale}
                formName="wps_dubai_ad"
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

      {/* 2. Four plain facts about us */}
      <section className="border-b border-line bg-white" aria-label={copy.noteTitle}>
        <ul className="wrap grid gap-x-8 gap-y-4 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {ad.trust.map((item) => (
            <li key={item.text} className="flex items-start gap-3 text-sm leading-snug font-semibold">
              <Icon name={item.icon} size={22} strokeWidth={1.75} className="shrink-0 text-gold-ink" />
              {item.text}
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Three common cases. Each opens WhatsApp with its own first message. */}
      <section className="section bg-surface" aria-labelledby="cases-title">
        <div className="wrap">
          <Heading id="cases-title" title={ad.casesTitle} text={ad.casesSub} />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {ad.cases.map((item) => (
              <li key={item.title}>
                <a
                  href={buildWhatsAppLink(item.message, locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card group flex h-full flex-col p-6 shadow-card transition-colors hover:border-gold sm:p-7"
                >
                  <span aria-hidden="true" className="icon-tile">
                    <Icon name={item.icon} size={24} />
                  </span>
                  <h3 className="mt-5 text-xl leading-snug">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{item.text}</p>
                  <span className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-gold-ink underline-offset-4 group-hover:underline">
                    <WhatsAppIcon size={20} className="shrink-0" />
                    {ad.caseCta}
                    <span className="sr-only"> ({tCommon("newTab")})</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Late salary, day by day: the official count */}
      <section className="panel-navy" aria-labelledby="late-title">
        <div className="wrap py-16 lg:py-24">
          <Heading id="late-title" title={ad.timelineTitle} text={ad.timelineSub} onNavy />

          {/* Row of day marks, 1 to 21. The days with a measure stand out. */}
          <div role="img" aria-label={ad.rulerLabel} className="mt-10">
            <div className="grid items-end border-b border-white/25" style={DAY_COLUMNS}>
              {DAYS.map((day) => (
                <span
                  key={day}
                  className={`mx-auto ${wpsKeyDays.includes(day) ? "h-9 w-0.5 bg-gold-bright" : "h-3 w-px bg-white/30"}`}
                />
              ))}
            </div>
            <div className="mt-2 grid" style={DAY_COLUMNS}>
              {DAYS.map((day) => (
                <span key={day} className="font-display text-center text-sm font-bold text-gold-bright sm:text-lg">
                  {wpsKeyDays.includes(day) ? day : ""}
                </span>
              ))}
            </div>
          </div>

          {/* Phones: one compact list. Wider screens: one card for each day. */}
          <ol className="mt-8 divide-y divide-white/15 rounded-xl border border-white/15 bg-white/5 sm:grid sm:grid-cols-2 sm:gap-4 sm:divide-y-0 sm:rounded-none sm:border-0 sm:bg-transparent lg:grid-cols-3">
            {lateDays.map((item, index) => (
              <li
                key={item.day}
                className="px-4 py-4 sm:rounded-xl sm:border sm:border-white/15 sm:bg-white/5 sm:p-5"
              >
                <div className="flex items-center gap-3 sm:block">
                  <span
                    className={`inline-flex shrink-0 rounded-full px-3 py-1 text-sm font-bold ${index === 0 ? "bg-gold text-navy" : "border border-gold-bright/50 text-gold-bright"}`}
                  >
                    {item.day}
                  </span>
                  <h3 className="text-lg leading-snug sm:mt-4">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-on-navy">{item.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-on-navy">{copy.timelineNote}</p>
          <WhatsAppButton
            locale={locale}
            message={ad.whatsappMessage}
            variant="bright"
            className="mt-8 w-full sm:w-auto"
          >
            {ad.cta}
          </WhatsAppButton>
        </div>
      </section>

      {/* 5. What we do */}
      <section className="section bg-white" aria-labelledby="included-title">
        <div className="wrap">
          <Heading id="included-title" title={ad.includedTitle} text={ad.includedSub} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {copy.included.map((item) => (
              <li key={item.title} className="card flex items-start gap-4 p-5">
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

      {/* 6. Three steps */}
      <section className="section bg-gold-soft/45" aria-labelledby="steps-title">
        <div className="wrap">
          <Heading id="steps-title" title={ad.stepsTitle} text={ad.stepsSub} />
          <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-10">
            {ad.steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-gold pt-5">
                <span aria-hidden="true" className="font-display text-5xl leading-none font-bold text-gold-ink">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-xl leading-snug">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Cost and who we are, then the questions */}
      <div className="section bg-white">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-0">
          <div className="lg:pe-12">
            <section aria-labelledby="cost-title" className="card p-6 shadow-card sm:p-8">
              <span aria-hidden="true" className="icon-tile">
                <Icon name="receipt" size={24} />
              </span>
              <h2 id="cost-title" className="mt-5 text-2xl">
                {copy.costTitle}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{copy.costText}</p>
              <p className="mt-4 font-semibold">{copy.costListTitle}</p>
              <CheckList items={copy.costList} className="mt-3" />
              <WhatsAppButton locale={locale} message={ad.whatsappMessage} size="sm" className="mt-6 w-full sm:w-auto">
                {copy.costCta}
              </WhatsAppButton>
            </section>

            <section aria-labelledby="note-title" className="mt-10 flex gap-4">
              <Icon name="shield" size={26} className="mt-0.5 shrink-0 text-gold-ink" />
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
            </section>
          </div>

          <section aria-labelledby="wps-faq-title" className="lg:border-s lg:border-line lg:ps-12">
            <h2 id="wps-faq-title" className="text-3xl">
              {ad.faqTitle}
            </h2>
            <span aria-hidden="true" className="rule-gold mt-4" />
            <div className="mt-7">
              <Faq items={faqItems} openFirst />
            </div>
          </section>
        </div>
      </div>

      {/* 8. Last call to action */}
      <section className="panel-navy border-b border-white/15" aria-labelledby="end-title">
        <div className="wrap flex flex-col items-center gap-8 py-12 text-center lg:flex-row lg:gap-10 lg:py-16 lg:text-start">
          <div className="flex-1">
            <h2 id="end-title" className="text-2xl sm:text-3xl">
              {copy.endTitle}
            </h2>
            <p className="mt-2 text-lg leading-relaxed text-on-navy">{copy.endText}</p>
          </div>
          <WhatsAppButton locale={locale} message={ad.whatsappMessage} variant="bright" className="w-full shrink-0 sm:w-auto">
            {ad.cta}
          </WhatsAppButton>
        </div>
      </section>

      {/* Phones: WhatsApp bar fixed to the bottom, with this page's message */}
      <MobileChatBar locale={locale} message={ad.whatsappMessage} label={copy.ctaShort} />
    </div>
  );
}
