import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { hasLocale } from "next-intl";
import { href } from "@/lib/format";

export default async function NotFound() {
  const current = await getLocale();
  const locale = hasLocale(routing.locales, current) ? current : routing.defaultLocale;
  const t = await getTranslations("NotFound");

  return (
    <section className="bg-cream">
      <div className="wrap py-20 md:py-28">
        <h1 className="h1">{t("h1")}</h1>
        <p className="lead mt-4">{t("text")}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={href(locale)} className="btn btn-navy">
            {t("home")}
          </Link>
          <Link href={href(locale, "/services")} className="btn btn-outline">
            {t("services")}
          </Link>
        </div>
      </div>
    </section>
  );
}
