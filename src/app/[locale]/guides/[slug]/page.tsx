import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { hasLocale } from "next-intl";
import { contact } from "@/config/site";
import { getService } from "@/data/services";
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

// Guides are written in English only. The /ar address of a guide sends the visitor to /en.
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getGuides().map((guide) => ({ locale, slug: guide.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (locale !== "en" || !guide) return {};

  const path = `/guides/${guide.slug}`;
  const url = absoluteUrl("en", path);
  const meta = pageMetadata({ locale, path, title: guide.title, description: guide.description });
  return {
    ...meta,
    alternates: { canonical: url, languages: { en: url, "x-default": url } },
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
  const guide = getGuide(slug);
  if (!hasLocale(routing.locales, locale) || !guide) notFound();
  if (locale !== "en") permanentRedirect(href("en", `/guides/${guide.slug}`));

  const brand = brandName(locale);
  const path = `/guides/${guide.slug}`;
  const url = absoluteUrl(locale, path);
  const service = getService(guide.service);
  const sections = guide.blocks.filter((block) => block.type === "h2");
  const others = getGuides().filter((item) => item.slug !== guide.slug);

  return (
    <>
      <PageHero
        locale={locale}
        title={guide.h1}
        sub={guide.summary}
        eyebrow="Guide"
        crumbs={[
          { label: "Guides", path: "/guides" },
          { label: guide.h1, path },
        ]}
      >
        <p className="mt-5 text-sm text-on-navy">
          By the {brand} team · Checked against official sources on{" "}
          <time dateTime={guide.updated}>{formatDate(locale, guide.updated)}</time> ·{" "}
          {Math.max(1, Math.round(guide.words / 200))} min read
        </p>
      </PageHero>

      <article className="section">
        <div className="wrap max-w-3xl">
          <nav aria-labelledby="toc-title" className="card mb-10 p-6 sm:p-8">
            <h2 id="toc-title" className="text-xl">
              In this guide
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
                    Common questions
                  </a>
                </li>
              ) : null}
            </ol>
          </nav>

          <GuideBody blocks={guide.blocks} />

          {guide.faqs.length > 0 ? (
            <section aria-labelledby="questions" className="mt-12">
              <h2 id="questions" className="mb-6 scroll-mt-24 text-[1.625rem] leading-snug">
                Common questions about {guide.keyword}
              </h2>
              <Faq items={guide.faqs} openFirst />
            </section>
          ) : null}

          {guide.sources.length > 0 ? (
            <section aria-labelledby="sources-title" className="mt-12 rounded-lg bg-surface p-6 sm:p-8">
              <h2 id="sources-title" className="text-xl">
                Official sources we checked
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
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Rules and government fees change. {brand} is a private company, not a government
                office. Please confirm your own case with the authority or ask us before you pay
                anything.
              </p>
            </section>
          ) : null}

          {service ? (
            <p className="mt-10 text-lg leading-relaxed">
              Need this done for you?{" "}
              <Link href={href(locale, `/services/${service.slug}`)} className="link">
                See our {service.titleEn} service
              </Link>
              .
            </p>
          ) : null}

          {others.length > 0 ? (
            <section aria-labelledby="more-title" className="mt-12">
              <h2 id="more-title" className="text-xl">
                More guides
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
        </div>
      </article>

      <CtaBand
        locale={locale}
        title={`Need help with ${guide.keyword}?`}
        text="Send us one message on WhatsApp. We will reply with the documents you need and the full price before any work starts."
        message={`Hello, I read your guide about ${guide.keyword}. Please send me the documents needed and the price.`}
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
          inLanguage: "en",
          datePublished: guide.published,
          // A guide can be checked before the day it goes live.
          dateModified: guide.updated > guide.published ? guide.updated : guide.published,
          wordCount: guide.words,
          image: `${contact.siteUrl}/en/opengraph-image`,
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
