import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  title: string;
  text: string;
  /** Ready WhatsApp message. Uses the general greeting when not set. */
  message?: string;
};

/** Navy band with a short line and a green WhatsApp button. */
export default async function CtaBand({ locale, title, text, message }: Props) {
  const t = await getTranslations("Common");

  return (
    <section className="section bg-white">
      <div className="wrap">
        <div className="on-navy flex flex-col items-start gap-6 rounded-[18px] bg-navy px-6 py-10 md:flex-row md:items-center md:justify-between md:gap-10 md:px-12 md:py-14">
          <div className="max-w-[640px]">
            <h2 className="h2 text-white">{title}</h2>
            <p className="mt-3 text-[19px] text-[#F6F3EE] md:text-[20px]">{text}</p>
          </div>
          <a
            href={buildWhatsAppLink(message ?? t("defaultWhatsApp"), locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa min-h-[60px] w-full shrink-0 px-8 text-[20px] md:w-auto"
          >
            <WhatsAppIcon size={26} />
            {t("chatOnWhatsApp")}
          </a>
        </div>
      </div>
    </section>
  );
}
