import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { legalLastUpdated, type LegalDoc } from "@/data/legal";
import type { Locale } from "@/i18n/routing";
import { brandName, href } from "@/lib/format";
import PageHero from "@/components/PageHero";

type Props = {
  locale: Locale;
  title: string;
  /** Path without the language, e.g. "/privacy". */
  path: string;
  doc: LegalDoc;
};

/** Shared layout for the Privacy Policy and Terms of Service pages. */
export default async function LegalPage({ locale, title, path, doc }: Props) {
  const t = await getTranslations("Legal");
  const brand = brandName(locale);
  const fill = (text: string) => text.replaceAll("{brand}", brand);

  const date = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${legalLastUpdated}T00:00:00Z`));

  return (
    <>
      <PageHero
        locale={locale}
        title={title}
        sub={t("lastUpdated", { date })}
        crumbs={[{ label: title, path }]}
      />

      <section className="section bg-white">
        <div className="wrap prose-simple max-w-[820px]">
          <p className="lead">{fill(doc.intro)}</p>
          {doc.sections.map((section) => (
            <section key={section.title} className="prose-simple">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{fill(paragraph)}</p>
              ))}
            </section>
          ))}
          <p className="!mt-10">
            <Link href={href(locale, "/contact")} className="link inline-flex min-h-[48px] items-center">
              {t("questions")}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
