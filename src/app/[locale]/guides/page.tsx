import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { formatDate, href } from "@/lib/format";
import { getGuides } from "@/lib/guides";
import { absoluteUrl, itemListJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";

// English guides are listed at /en/guides. /ar/guides lists the Arabic guides, and sends the
// visitor to /en/guides while there is no Arabic guide.
const TITLE = "Dubai Visa, PRO & Document Guides";
const DESCRIPTION =
  "Plain-English guides to typing centres, PRO services, visas, visa cancellation and document clearing in Dubai, checked against official UAE sources.";
const TITLE_AR = "أدلة التأشيرات وتعقيب المعاملات في دبي";
const DESCRIPTION_AR =
  "أدلة مفصّلة وبلغة بسيطة عن الإقامات والتأشيرات وإلغاء الإقامة وتعقيب المعاملات وتخليص المستندات في دبي، وكل معلومة فيها تمت مراجعتها من المصادر الرسمية.";

const TEXT = {
  en: {
    title: TITLE,
    description: DESCRIPTION,
    h1: "Guides to visas, PRO work and documents in Dubai",
    sub: "Long, simple guides for people and companies in Dubai. Every rule is checked against an official UAE source, and every guide shows the date we checked it.",
    crumb: "Guides",
    all: "All guides",
    checked: "Checked on",
    minutes: (count: number) => `${count} min read`,
    read: "Read the guide",
    readLabel: (name: string) => `Read the guide: ${name}`,
    english: "",
    ctaTitle: "Not sure which guide fits your case?",
    ctaText:
      "Send us one message on WhatsApp. We will tell you the documents you need and the full price before any work starts.",
  },
  ar: {
    title: TITLE_AR,
    description: DESCRIPTION_AR,
    h1: "أدلة التأشيرات وتعقيب المعاملات والمستندات في دبي",
    sub: "أدلة مفصّلة وبلغة بسيطة للأفراد والشركات في دبي. كل معلومة تمت مراجعتها من مصدر رسمي في دولة الإمارات، وكل دليل يوضّح تاريخ المراجعة.",
    crumb: "الأدلة",
    all: "جميع الأدلة",
    checked: "تمت المراجعة في",
    minutes: (count: number) => `مدة القراءة ${count} دقيقة`,
    read: "اقرأ الدليل",
    readLabel: (name: string) => `اقرأ الدليل: ${name}`,
    english: "أدلة بالإنجليزية",
    ctaTitle: "لست متأكداً أي دليل يناسب حالتك؟",
    ctaText:
      "أرسل لنا رسالة واحدة عبر واتساب، وسنخبرك بالمستندات المطلوبة والسعر الكامل قبل بدء أي عمل.",
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/guides">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const inArabic = getGuides("ar").length > 0;
  if (locale !== "en" && !inArabic) return {};
  const t = TEXT[locale === "ar" ? "ar" : "en"];
  const meta = pageMetadata({ locale, path: "/guides", title: t.title, description: t.description });
  const english = absoluteUrl("en", "/guides");
  return {
    ...meta,
    alternates: {
      canonical: absoluteUrl(locale, "/guides"),
      languages: {
        en: english,
        ...(inArabic ? { ar: absoluteUrl("ar", "/guides") } : {}),
        "x-default": english,
      },
    },
  };
}

export default async function GuidesPage({ params }: PageProps<"/[locale]/guides">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const guides = getGuides(locale);
  if (locale !== "en" && guides.length === 0) permanentRedirect(href("en", "/guides"));

  const t = TEXT[locale === "ar" ? "ar" : "en"];
  // On the Arabic list: the English guides that have no Arabic version yet.
  const englishOnly =
    locale === "ar" ? getGuides("en").filter((item) => !guides.some((guide) => guide.slug === item.slug)) : [];

  return (
    <>
      <PageHero
        locale={locale}
        title={t.h1}
        sub={t.sub}
        crumbs={[{ label: t.crumb, path: "/guides" }]}
      />

      <section className="section bg-surface" aria-label={t.all}>
        <div className="wrap">
          <ul className="grid gap-5 md:grid-cols-2">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <article className="card flex h-full flex-col p-6 shadow-card sm:p-8">
                  <h2 className="text-2xl">
                    <Link
                      href={href(locale, `/guides/${guide.slug}`)}
                      className="underline-offset-4 hover:underline"
                    >
                      {guide.h1}
                    </Link>
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">{guide.summary}</p>
                  <p className="mt-4 text-sm text-muted">
                    {t.checked} <time dateTime={guide.updated}>{formatDate(locale, guide.updated)}</time>
                    {" · "}
                    {t.minutes(Math.max(1, Math.round(guide.words / 200)))}
                  </p>
                  <p className="mt-auto pt-4">
                    <Link
                      href={href(locale, `/guides/${guide.slug}`)}
                      className="link inline-flex min-h-11 items-center"
                      aria-label={t.readLabel(guide.h1)}
                    >
                      {t.read}
                    </Link>
                  </p>
                </article>
              </li>
            ))}
          </ul>
          {englishOnly.length > 0 ? (
            <div className="mt-12">
              <h2 className="text-2xl">{t.english}</h2>
              <ul className="mt-4 list-disc space-y-2 ps-6" lang="en" dir="ltr">
                {englishOnly.map((item) => (
                  <li key={item.slug}>
                    <Link href={href("en", `/guides/${item.slug}`)} hrefLang="en" className="link">
                      {item.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <CtaBand
        joined
        locale={locale}
        title={t.ctaTitle}
        text={t.ctaText}
      />

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/guides",
          name: t.title,
          description: t.description,
          type: "CollectionPage",
        })}
      />
      <JsonLd
        data={itemListJsonLd(
          t.title,
          guides.map((guide) => ({
            name: guide.h1,
            url: absoluteUrl(locale, `/guides/${guide.slug}`),
          })),
        )}
      />
    </>
  );
}
