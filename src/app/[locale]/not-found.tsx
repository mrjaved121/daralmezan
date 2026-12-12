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
    <section className="bg-surface">
      <div className="wrap flex flex-col items-center py-24 text-center">
        <p aria-hidden="true" className="text-7xl font-bold text-green-ink">
          404
        </p>
        <h1 className="mt-3 text-3xl">{t("h1")}</h1>
        <p className="mt-3 max-w-md text-lg text-muted">{t("text")}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={href(locale)} className="btn btn-green">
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
