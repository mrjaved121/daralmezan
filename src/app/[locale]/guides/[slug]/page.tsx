import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { hasLocale } from "next-intl";
import { contact } from "@/config/site";
import { getService, servicePath } from "@/data/services";
import { routing } from "@/i18n/routing";
import { brandName, formatDate, href } from "@/lib/format";
import { getGuide, getGuides } from "@/lib/guides";
import { absoluteUrl, faqJsonLd, pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import GuideBody from "@/components/GuideBody";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";

type Props = PageProps<"/[locale]/guides/[slug]">;

// English guides are in content/guides, Arabic guides in content/guides-ar. When a guide
// does not exist in the language of the address, the visitor is sent to the language it has.
export function generateStaticParams() {
  const slugs = new Set([...getGuides("en"), ...getGuides("ar")].map((guide) => guide.slug));
  return routing.locales.flatMap((locale) => [...slugs].map((slug) => ({ locale, slug })));
}

/** The fixed words of the page in each language. */
const TEXT = {
  en: {
    guide: "Guide",
    guides: "Guides",
    byline: (brand: string) => `By the ${brand} team · Checked against official sources on`,
    minutes: (count: number) => `${count} min read`,
    inThisGuide: "In this guide",
    questions: "Common questions",
    questionsAbout: (keyword: string) => `Common questions about ${keyword}`,
    sources: "Official sources we checked",
    note: (brand: string) =>
      `Rules and government fees change. ${brand} is a private company, not a government office. Please confirm your own case with the authority or ask us before you pay anything.`,
    needThis: "Need this done for you?",
    seeService: (service: string) => `See our ${service} service`,
    otherLanguage: "اقرأ هذا الدليل بالعربية",
    more: "More guides",
    moreOtherLanguage: "",
    ctaTitle: (keyword: string) => `Need help with ${keyword}?`,
    ctaText:
      "Send us one message on WhatsApp. We will reply with the documents you need and the full price before any work starts.",
    ctaMessage: (keyword: string) =>
      `Hello, I read your guide about ${keyword}. Please send me the documents needed and the price.`,
  },
  ar: {
    guide: "دليل",
    guides: "الأدلة",
    byline: (brand: string) => `إعداد فريق ${brand} · تمت المراجعة من المصادر الرسمية في`,
    minutes: (count: number) => `مدة القراءة ${count} دقيقة`,
    inThisGuide: "في هذا الدليل",
    questions: "أسئلة شائعة",
    questionsAbout: (keyword: string) => `أسئلة شائعة عن ${keyword}`,
    sources: "المصادر الرسمية التي راجعناها",
    note: (brand: string) =>
      `قد تتغيّر الأنظمة والرسوم الحكومية. ${brand} شركة خاصة وليست جهة حكومية. يُرجى التأكد من حالتك لدى الجهة المختصة أو سؤالنا قبل دفع أي مبلغ.`,
    needThis: "هل تريد أن ننجز هذه المعاملة عنك؟",
    seeService: (service: string) => `تعرّف على خدمة ${service}`,
    otherLanguage: "Read this guide in English",
    more: "أدلة أخرى",
    moreOtherLanguage: "أدلة بالإنجليزية",
    ctaTitle: (keyword: string) => `هل تحتاج إلى مساعدة في ${keyword}؟`,
    ctaText:
      "أرسل لنا رسالة واحدة عبر واتساب، وسنرد عليك بالمستندات المطلوبة والسعر الكامل قبل بدء أي عمل.",
    ctaMessage: (keyword: string) =>
      `مرحباً، قرأت دليلكم عن ${keyword}. أرجو إرسال المستندات المطلوبة والسعر.`,
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const guide = getGuide(slug, locale);
  if (!guide) return {};

  const path = `/guides/${guide.slug}`;
  const inEnglish = Boolean(getGuide(slug, "en"));
  const inArabic = Boolean(getGuide(slug, "ar"));
  const meta = pageMetadata({ locale, path, title: guide.title, description: guide.description });
  return {
    ...meta,
    alternates: {
      canonical: absoluteUrl(locale, path),
      languages: {
        ...(inEnglish ? { en: absoluteUrl("en", path) } : {}),
        ...(inArabic ? { ar: absoluteUrl("ar", path) } : {}),
        "x-default": absoluteUrl(inEnglish ? "en" : "ar", path),
      },
    },
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated > guide.published ? guide.updated : guide.published,
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const other = locale === "ar" ? "en" : "ar";
  const guide = getGuide(slug, locale);
  if (!guide) {
    if (getGuide(slug, other)) permanentRedirect(href(other, `/guides/${slug}`));
    notFound();
  }

  const t = TEXT[locale === "ar" ? "ar" : "en"];
  const brand = brandName(locale);
  const path = `/guides/${guide.slug}`;
  const url = absoluteUrl(locale, path);
  const service = getService(guide.service);
  const sections = guide.blocks.filter((block) => block.type === "h2");
  const translated = Boolean(getGuide(slug, other));
  const others = getGuides(locale).filter((item) => item.slug !== guide.slug);
  // On an Arabic guide: the English guides that have no Arabic version yet.
  const englishOnly =
    locale === "ar" ? getGuides("en").filter((item) => !getGuide(item.slug, "ar")) : [];

  return (
    <>
      <PageHero
        locale={locale}
        title={guide.h1}
        sub={guide.summary}
        eyebrow={t.guide}
        crumbs={[
          { label: t.guides, path: "/guides" },
          { label: guide.h1, path },
        ]}
      >
        <p className="mt-5 text-sm text-muted">
          {t.byline(brand)} <time dateTime={guide.updated}>{formatDate(locale, guide.updated)}</time>{" "}
          · {t.minutes(Math.max(1, Math.round(guide.words / 200)))}
        </p>
        {translated ? (
          <p className="mt-3">
            <Link
              href={href(other, path)}
              hrefLang={other}
              lang={other}
              dir={other === "ar" ? "rtl" : "ltr"}
              className="link inline-flex min-h-11 items-center"
            >
              {t.otherLanguage}
            </Link>
          </p>
        ) : null}
      </PageHero>

      <article className="section">
        <div className="wrap max-w-3xl">
          <nav aria-labelledby="toc-title" className="card mb-10 p-6 sm:p-8">
            <h2 id="toc-title" className="text-xl">
              {t.inThisGuide}
            </h2>
            <ol className="mt-4 list-decimal space-y-2 ps-6">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="link">
                    {section.text}
                  </a>
                </li>
              ))}
              {guide.faqs.length > 0 ? (
                <li>
                  <a href="#questions" className="link">
                    {t.questions}
                  </a>
                </li>
              ) : null}
            </ol>
          </nav>

          <GuideBody blocks={guide.blocks} locale={locale} />

          {guide.faqs.length > 0 ? (
            <section aria-labelledby="questions" className="mt-12">
              <h2 id="questions" className="mb-6 scroll-mt-24 text-[1.625rem] leading-snug">
                {t.questionsAbout(guide.keyword)}
              </h2>
              <Faq items={guide.faqs} openFirst />
            </section>
          ) : null}

          {guide.sources.length > 0 ? (
            <section aria-labelledby="sources-title" className="mt-12 rounded-lg bg-surface p-6 sm:p-8">
              <h2 id="sources-title" className="text-xl">
                {t.sources}
              </h2>
              <ul className="mt-4 list-disc space-y-2 ps-6">
                {guide.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="link">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted">{t.note(brand)}</p>
            </section>
          ) : null}

          {service ? (
            <p className="mt-10 text-lg leading-relaxed">
              {t.needThis}{" "}
              <Link href={href(locale, servicePath(service.slug))} className="link">
                {t.seeService(locale === "ar" ? service.titleAr : service.titleEn)}
              </Link>
              .
            </p>
          ) : null}

          {others.length > 0 ? (
            <section aria-labelledby="more-title" className="mt-12">
              <h2 id="more-title" className="text-xl">
                {t.more}
              </h2>
              <ul className="mt-4 list-disc space-y-2 ps-6">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link href={href(locale, `/guides/${item.slug}`)} className="link">
                      {item.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {englishOnly.length > 0 ? (
            <section aria-labelledby="more-english-title" className="mt-12">
              <h2 id="more-english-title" className="text-xl">
                {t.moreOtherLanguage}
              </h2>
              <ul className="mt-4 list-disc space-y-2 ps-6" lang="en" dir="ltr">
                {englishOnly.map((item) => (
                  <li key={item.slug}>
                    <Link href={href("en", `/guides/${item.slug}`)} hrefLang="en" className="link">
                      {item.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>

      <CtaBand
        locale={locale}
        title={t.ctaTitle(guide.keyword)}
        text={t.ctaText}
        message={t.ctaMessage(guide.keyword)}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          mainEntityOfPage: url,
          url,
          headline: guide.h1,
          description: guide.description,
          inLanguage: locale,
          datePublished: guide.published,
          // A guide can be checked before the day it goes live.
          dateModified: guide.updated > guide.published ? guide.updated : guide.published,
          wordCount: guide.words,
          image: `${contact.siteUrl}/${locale}/opengraph-image`,
          author: { "@type": "Organization", "@id": `${contact.siteUrl}/#business`, name: brand },
          publisher: { "@id": `${contact.siteUrl}/#business` },
          isPartOf: { "@id": `${contact.siteUrl}/#website` },
          about: guide.keyword,
          citation: guide.sources.map((source) => source.url),
        }}
      />
      {guide.faqs.length > 0 ? <JsonLd data={faqJsonLd(guide.faqs)} /> : null}
    </>
  );
}
