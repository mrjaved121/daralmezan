import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";

/**
 * Phones only: a bar fixed to the bottom of the screen with a big green
 * WhatsApp button and a round "Call us" button.
 */
export default async function MobileChatBar({ locale }: { locale: Locale }) {
  const t = await getTranslations("Common");

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-white px-4 pt-3 md:hidden"
      style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center gap-3">
        <a
          href={buildWhatsAppLink(t("defaultWhatsApp"), locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-wa min-h-[56px] flex-1"
        >
          <WhatsAppIcon size={26} />
          {t("chatOnWhatsApp")}
        </a>
        {contact.phoneHref ? (
          <a
            href={`tel:${contact.phoneHref}`}
            aria-label={t("callUs")}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-navy-dark"
          >
            <Icon name="phone" size={26} />
          </a>
        ) : null}
      </div>
    </div>
  );
}
