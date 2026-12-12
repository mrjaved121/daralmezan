import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import Icon from "@/components/Icon";
import WhatsAppButton from "@/components/WhatsAppButton";

/** Phones only: WhatsApp button fixed to the bottom, plus a call button once a number is set. */
export default async function MobileChatBar({ locale }: { locale: Locale }) {
  const t = await getTranslations("Common");

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <WhatsAppButton locale={locale} className="flex-1" />
      {contact.phoneHref ? (
        <a
          href={`tel:${contact.phoneHref}`}
          aria-label={t("callUs")}
          className="btn btn-outline shrink-0 px-4"
        >
          <Icon name="phone" size={22} />
        </a>
      ) : null}
    </div>
  );
}
