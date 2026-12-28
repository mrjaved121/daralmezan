import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { glossary } from "@/data/glossary";
import { getService, servicePath } from "@/data/services";
import { routing } from "@/i18n/routing";
import { href, pick } from "@/lib/format";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import Icon, { type IconKey } from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Steps from "@/components/Steps";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/how-it-works">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: "/how-it-works",
    title: t("howTitle"),
    description: t("howDescription"),
  });
}

export default async function HowItWorksPage({ params }: PageProps<"/[locale]/how-it-works">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("HowPage");
  const th = await getTranslations("Home");
  const tm = await getTranslations("Meta");

  const goodToKnow: { title: string; text: string; icon: IconKey }[] = [
    { title: t("good1Title"), text: t("good1Text"), icon: "receipt" },
    { title: t("good2Title"), text: t("good2Text"), icon: "user" },
    { title: t("good3Title"), text: t("good3Text"), icon: "shield" },
    { title: t("good4Title"), text: t("good4Text"), icon: "clock" },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1")}
        sub={t("intro")}
        crumbs={[{ label: t("h1"), path: "/how-it-works" }]}
      />

      <section className="section">
        <div className="wrap">
          <Steps
            as="h2"
            steps={[
              { title: t("step1Title"), text: t("step1Text"), icon: "chat" },
              { title: t("step2Title"), text: t("step2Text"), icon: "fileText" },
              { title: t("step3Title"), text: t("step3Text"), icon: "send" },
            ]}
          />
        </div>
      </section>

      <section className="section bg-surface" aria-labelledby="good-title">
        <div className="wrap">
          <h2 id="good-title" className="section-title text-center">
            {t("goodTitle")}
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {goodToKnow.map((item) => (
              <li key={item.title} className="card p-6 shadow-card">
                <span aria-hidden="true" className="icon-tile">
                  <Icon name={item.icon} size={24} />
                </span>
                <h3 className="mt-5 text-xl leading-snug">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link
              href={`${href(locale)}#faq`}
              className="link inline-flex min-h-11 items-center gap-1.5"
            >
              {t("faqLink")}
              <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
            </Link>
          </p>
        </div>
      </section>

      {/* Words you will hear: the list is in src/data/glossary.ts */}
      <section id="terms" className="section" aria-labelledby="terms-title">
        <div className="wrap">
          <h2 id="terms-title" className="section-title text-center">
            {t("termsTitle")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted">{t("termsIntro")}</p>
          <dl className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {glossary.map((term) => {
              const name = pick(locale, term.nameEn, term.nameAr);
              const service = term.service ? getService(term.service) : undefined;
              return (
                <div key={term.id} id={`term-${term.id}`} className="card p-6 shadow-card">
                  <dt className="text-xl leading-snug font-bold text-navy">
                    {pick(locale, term.termEn, term.termAr)}
                    {name ? (
                      <span className="mt-1 block text-sm leading-snug font-semibold text-gold-ink">
                        {name}
                      </span>
                    ) : null}
                  </dt>
                  <dd className="mt-3 leading-relaxed text-muted">
                    {pick(locale, term.textEn, term.textAr)}
                    {service ? (
                      <span className="mt-2 block text-sm">
                        {t("termsService")}{" "}
                        <Link
                          href={href(locale, servicePath(service.slug))}
                          className="link inline-flex min-h-11 items-center"
                        >
                          {pick(locale, service.titleEn, service.titleAr)}
                        </Link>
                      </span>
                    ) : null}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <CtaBand locale={locale} title={th("ctaTitle")} text={th("ctaText")} />

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/how-it-works",
          name: tm("howTitle"),
          description: tm("howDescription"),
        })}
      />
    </>
  );
}
