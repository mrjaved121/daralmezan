import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { routing } from "@/i18n/routing";
import { brandName, href, languagesList, pick } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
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

  const brand = brandName(locale);
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);

  // No invented numbers, years or client counts on this page.
  const howWeWork = [
    { title: t("how1Title"), text: t("how1Text") },
    { title: t("how2Title"), text: t("how2Text") },
    { title: t("how3Title"), text: t("how3Text") },
    { title: t("how4Title"), text: t("how4Text") },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1", { brand })}
        sub={t("intro", { brand })}
        crumbs={[{ label: tn("about"), path: "/about" }]}
      />

      <section className="section bg-white" aria-labelledby="who-title">
        <div className="wrap max-w-[900px]">
          <h2 id="who-title" className="h2">
            {t("whoTitle")}
          </h2>
          <p className="mt-4">{t("who1")}</p>
          <p className="mt-4">{t("who2")}</p>

          {licensedBy || contact.licenceNumber ? (
            <div className="card card-cream mt-8 p-6">
              <h3 className="card-title">{t("licenceTitle")}</h3>
              {licensedBy ? <p className="mt-2">{t("licensedBy", { name: licensedBy })}</p> : null}
              {contact.licenceNumber ? (
                <p className="mt-1">{t("licenceNo", { number: contact.licenceNumber })}</p>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className="section border-y-2 border-line bg-cream" aria-labelledby="work-title">
        <div className="wrap">
          <h2 id="work-title" className="h2">
            {t("howTitle")}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5">
            {howWeWork.map((item) => (
              <li key={item.title} className="card flex items-start gap-4 p-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-gold"
                >
                  <Icon name="check" size={20} strokeWidth={3} />
                </span>
                <div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="mt-2">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap grid gap-5 md:grid-cols-2">
          <div className="card card-cream p-6 md:p-8">
            <h2 className="text-[24px] md:text-[28px]">{t("langTitle")}</h2>
            <p className="mt-3">{t("langText", { languages: languagesList(locale) })}</p>
          </div>
          <div className="card card-cream p-6 md:p-8">
            <h2 className="text-[24px] md:text-[28px]">{t("visitTitle")}</h2>
            <p className="mt-3">{t("visitText")}</p>
            <p className="mt-3">
              <Link
                href={href(locale, "/contact")}
                className="link inline-flex min-h-[48px] items-center gap-2"
              >
                {t("contactLink")}
                <Icon name="arrowRight" size={20} className="rtl:rotate-180" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} title={th("ctaTitle")} text={th("ctaText")} />
    </>
  );
}
