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

// Guides are written in English only. /ar/guides sends the visitor to /en/guides.
const TITLE = "Dubai Visa, PRO & Document Guides";
const DESCRIPTION =
  "Plain-English guides to typing centres, PRO services, family and employment visas, visa cancellation and document clearing in Dubai, checked against official UAE sources.";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/guides">): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  const meta = pageMetadata({ locale, path: "/guides", title: TITLE, description: DESCRIPTION });
  const url = absoluteUrl("en", "/guides");
  return { ...meta, alternates: { canonical: url, languages: { en: url, "x-default": url } } };
}

export default async function GuidesPage({ params }: PageProps<"/[locale]/guides">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  if (locale !== "en") permanentRedirect(href("en", "/guides"));

  const guides = getGuides();

  return (
    <>
      <PageHero
        locale={locale}
        title="Guides to visas, PRO work and documents in Dubai"
        sub="Long, simple guides for people and companies in Dubai. Every rule is checked against an official UAE source, and every guide shows the date we checked it."
        crumbs={[{ label: "Guides", path: "/guides" }]}
      />

      <section className="section bg-surface" aria-label="All guides">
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
                    Checked on <time dateTime={guide.updated}>{formatDate(locale, guide.updated)}</time>
                    {" · "}
                    {Math.max(1, Math.round(guide.words / 200))} min read
                  </p>
                  <p className="mt-auto pt-4">
                    <Link
                      href={href(locale, `/guides/${guide.slug}`)}
                      className="link inline-flex min-h-11 items-center"
                      aria-label={`Read the guide: ${guide.h1}`}
                    >
                      Read the guide
                    </Link>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        joined
        locale={locale}
        title="Not sure which guide fits your case?"
        text="Send us one message on WhatsApp. We will tell you the documents you need and the full price before any work starts."
      />

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/guides",
          name: TITLE,
          description: DESCRIPTION,
          type: "CollectionPage",
        })}
      />
      <JsonLd
        data={itemListJsonLd(
          TITLE,
          guides.map((guide) => ({
            name: guide.h1,
            url: absoluteUrl(locale, `/guides/${guide.slug}`),
          })),
        )}
      />
    </>
  );
}
