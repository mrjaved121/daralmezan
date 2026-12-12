import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/format";
import Icon from "@/components/Icon";

/** A row of short trust points with check marks. */
export default async function TrustStrip({ locale }: { locale: Locale }) {
  const t = await getTranslations("Home");
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);

  const items = [
    // Hidden until `licensedBy` is filled in src/config/site.ts
    licensedBy ? t("trustLicensed", { name: licensedBy }) : null,
    t("trustFees"),
    t("trustUpdates"),
    t("trustOffice"),
  ].filter((item): item is string => item !== null);

  return (
    <section aria-label={t("trustLabel")} className="border-b-2 border-line bg-white">
      <ul className="wrap flex flex-col gap-x-8 gap-y-3 py-6 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-between">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-[17px] font-bold text-navy">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-gold"
            >
              <Icon name="check" size={18} strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
