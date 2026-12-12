import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { href } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import CtaBand from "@/components/CtaBand";
import Icon, { type IconKey } from "@/components/Icon";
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

      <CtaBand joined locale={locale} title={th("ctaTitle")} text={th("ctaText")} />
    </>
  );
}
