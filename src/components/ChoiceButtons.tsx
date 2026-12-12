import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon, type IconKey } from "@/components/Icon";

type ChoiceKey = "startCompany" | "visaId" | "familyVisa" | "attestation" | "typingPro" | "wps";

const choices: { key: ChoiceKey; icon: IconKey }[] = [
  { key: "typingPro", icon: "briefcase" },
  { key: "startCompany", icon: "building" },
  { key: "visaId", icon: "idCard" },
  { key: "familyVisa", icon: "users" },
  { key: "attestation", icon: "certificate" },
  { key: "wps", icon: "wallet" },
];

/** Tiles that each open WhatsApp with a ready message in the current language. */
export default async function ChoiceButtons({ locale }: { locale: Locale }) {
  const t = await getTranslations("Home");
  const tc = await getTranslations("Common");

  return (
    <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
      {choices.map((choice) => {
        const title = t(`choices.${choice.key}.title`);
        return (
          <li key={choice.key}>
            <a
              href={buildWhatsAppLink(t(`choices.${choice.key}.message`), locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="card group flex h-full flex-col items-start p-4 transition-colors hover:border-green-ink sm:p-5"
            >
              <span aria-hidden="true" className="flex w-full items-start justify-between">
                <span className="icon-tile">
                  <Icon name={choice.icon} size={22} />
                </span>
                <WhatsAppIcon size={22} className="text-green-ink" />
              </span>
              <span className="mt-3 leading-snug font-bold underline-offset-4 group-hover:underline">
                {title}
              </span>
              <span className="mt-1.5 text-sm leading-relaxed text-muted">
                {t(`choices.${choice.key}.line`)}
              </span>
              <span className="sr-only"> ({tc("newTab")})</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
