import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { href } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import Icon from "@/components/Icon";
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

  const goodToKnow = [
    { title: t("good1Title"), text: t("good1Text") },
    { title: t("good2Title"), text: t("good2Text") },
    { title: t("good3Title"), text: t("good3Text") },
    { title: t("good4Title"), text: t("good4Text") },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1")}
        sub={t("intro")}
        crumbs={[{ label: t("h1"), path: "/how-it-works" }]}
      />

      <section className="section bg-white">
        <div className="wrap">
          <Steps
            as="h2"
            cream
            steps={[
              { title: t("step1Title"), text: t("step1Text") },
              { title: t("step2Title"), text: t("step2Text") },
              { title: t("step3Title"), text: t("step3Text") },
            ]}
          />
        </div>
      </section>

      <section className="section border-y-2 border-line bg-cream" aria-labelledby="good-title">
        <div className="wrap">
          <h2 id="good-title" className="h2">
            {t("goodTitle")}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 md:gap-5">
            {goodToKnow.map((item) => (
              <li key={item.title} className="card p-6">
                <h3 className="card-title">{item.title}</h3>
                <p className="mt-2">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link
              href={`${href(locale)}#faq`}
              className="link inline-flex min-h-[48px] items-center gap-2"
            >
              {t("faqLink")}
              <Icon name="arrowRight" size={20} className="rtl:rotate-180" />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand locale={locale} title={th("ctaTitle")} text={th("ctaText")} />
    </>
  );
}
