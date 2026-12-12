import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { routing } from "@/i18n/routing";
import { brandName, href, languagesList, pick } from "@/lib/format";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import Icon, { type IconKey } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: "/about",
    title: t("aboutTitle"),
    description: t("aboutDescription"),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("AboutPage");
  const tn = await getTranslations("Nav");
  const th = await getTranslations("Home");
  const tm = await getTranslations("Meta");

  const brand = brandName(locale);
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);

  // No invented numbers, years or client counts on this page.
  const howWeWork: { title: string; text: string; icon: IconKey }[] = [
    { title: t("how1Title"), text: t("how1Text"), icon: "receipt" },
    { title: t("how2Title"), text: t("how2Text"), icon: "user" },
    { title: t("how3Title"), text: t("how3Text"), icon: "chat" },
    { title: t("how4Title"), text: t("how4Text"), icon: "shield" },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1", { brand })}
        sub={t("intro", { brand })}
        crumbs={[{ label: tn("about"), path: "/about" }]}
      />

      <section className="section" aria-labelledby="who-title">
        <div className="wrap max-w-3xl">
          <h2 id="who-title" className="section-title">
            {t("whoTitle")}
          </h2>
          <p className="lead mt-4">{t("who1")}</p>
          <p className="lead mt-4">{t("who2")}</p>

          {licensedBy || contact.licenceNumber ? (
            <div className="mt-8 rounded-lg bg-surface p-6">
              <h3 className="text-xl">{t("licenceTitle")}</h3>
              {licensedBy ? <p className="mt-2">{t("licensedBy", { name: licensedBy })}</p> : null}
              {contact.licenceNumber ? (
                <p className="mt-1">{t("licenceNo", { number: contact.licenceNumber })}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="work-title">
        <div className="wrap">
          <h2 id="work-title" className="section-title text-center">
            {t("howTitle")}
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((item) => (
              <li key={item.title} className="card p-6 shadow-card">
                <span aria-hidden="true" className="icon-tile">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3 className="mt-5 text-xl leading-snug">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-6 md:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="icon-tile mb-5"
            >
              <Icon name="languages" size={24} />
            </span>
            <h2 className="text-2xl">{t("langTitle")}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t("langText", { languages: languagesList(locale) })}</p>
          </div>
          <div className="card p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="icon-tile mb-5"
            >
              <Icon name="mapPin" size={24} />
            </span>
            <h2 className="text-2xl">{t("visitTitle")}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t("visitText")}</p>
            <p className="mt-3">
              <Link
                href={href(locale, "/contact")}
                className="link inline-flex min-h-11 items-center gap-1.5"
              >
                {t("contactLink")}
                <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} title={th("ctaTitle")} text={th("ctaText")} />

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/about",
          name: tm("aboutTitle"),
          description: tm("aboutDescription"),
          type: "AboutPage",
        })}
      />
    </>
  );
}
