import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { categories, getServicesByCategory, services, servicePath } from "@/data/services";
import { routing } from "@/i18n/routing";
import { pick } from "@/lib/format";
import { absoluteUrl, itemListJsonLd, pageMetadata, webPageJsonLd } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import ServiceFilter from "@/components/ServiceFilter";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: "/services",
    title: t("servicesTitle"),
    description: t("servicesDescription"),
  });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("ServicesPage");
  const tn = await getTranslations("Nav");
  const th = await getTranslations("Home");
  const tm = await getTranslations("Meta");

  const sections = categories.map((category) => ({
    id: category.id,
    content: (
      <section aria-labelledby={`cat-${category.id}`}>
        <h2 id={`cat-${category.id}`} className="section-title">
          {pick(locale, category.titleEn, category.titleAr)}
        </h2>
        <p className="mt-3 text-lg text-muted">{pick(locale, category.introEn, category.introAr)}</p>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {getServicesByCategory(category.id).map((service) => (
            <li key={service.slug}>
              <ServiceCard service={service} locale={locale} />
            </li>
          ))}
        </ul>
      </section>
    ),
  }));

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1")}
        sub={t("sub")}
        crumbs={[{ label: tn("services"), path: "/services" }]}
      />

      <section className="section bg-surface">
        <div className="wrap">
          <ServiceFilter
            label={t("filterLabel")}
            allLabel={t("filterAll")}
            chips={categories.map((category) => ({
              id: category.id,
              label: pick(locale, category.titleEn, category.titleAr),
            }))}
            sections={sections}
          />
        </div>
      </section>

      <CtaBand joined locale={locale} title={th("ctaTitle")} text={th("ctaText")} />

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/services",
          name: tm("servicesTitle"),
          description: tm("servicesDescription"),
          type: "CollectionPage",
        })}
      />
      <JsonLd
        data={itemListJsonLd(
          t("h1"),
          services.map((service) => ({
            name: pick(locale, service.titleEn, service.titleAr),
            url: absoluteUrl(locale, servicePath(service.slug)),
          })),
        )}
      />
    </>
  );
}
