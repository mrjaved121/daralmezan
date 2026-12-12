import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { formatDate } from "@/lib/format";

/**
 * "Information last checked: 13 December 2026".
 * The date is `lastUpdated` in src/config/site.ts. Hidden when it is not set.
 */
export default async function LastChecked({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  if (!contact.lastUpdated) return null;
  const t = await getTranslations("Common");
  return (
    <p className={className}>
      {t("lastChecked")}{" "}
      <time dateTime={contact.lastUpdated}>{formatDate(locale, contact.lastUpdated)}</time>
    </p>
  );
}
