import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { type IconKey } from "@/components/Icon";

type ChoiceKey = "startCompany" | "visaId" | "familyVisa" | "attestation" | "typingPro" | "wps";

/** The six big choices in the hero. Each has its own soft colour tile. */
const choices: { key: ChoiceKey; icon: IconKey; tile: string }[] = [
  { key: "startCompany", icon: "building", tile: "bg-[#FCEFC7] text-[#0E2A47]" },
  { key: "visaId", icon: "idCard", tile: "bg-[#DCEFEC] text-[#0B5F55]" },
  { key: "familyVisa", icon: "users", tile: "bg-[#FBE3D9] text-[#8F3718]" },
  { key: "attestation", icon: "certificate", tile: "bg-[#DDE7F3] text-[#0E2A47]" },
  { key: "typingPro", icon: "fileText", tile: "bg-[#ECE6D2] text-[#5A4A14]" },
  { key: "wps", icon: "wallet", tile: "bg-[#DFF0E1] text-[#1C6230]" },
];

/**
 * Six large buttons. Each one opens WhatsApp with a ready message
 * in the current language.
 */
export default async function ChoiceButtons({ locale }: { locale: Locale }) {
  const t = await getTranslations("Home");

  return (
    <ul aria-label={t("choicesLabel")} className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
      {choices.map((choice) => (
        <li key={choice.key}>
          <a
            href={buildWhatsAppLink(t(`choices.${choice.key}.message`), locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="card card-hover flex h-full min-h-[92px] items-center gap-4 p-4 text-start md:p-5"
          >
            <span
              aria-hidden="true"
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] ${choice.tile}`}
            >
              <Icon name={choice.icon} size={28} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[20px] leading-snug font-extrabold text-navy">
                {t(`choices.${choice.key}.title`)}
              </span>
              <span className="mt-0.5 block text-[16px] leading-snug text-muted">
                {t(`choices.${choice.key}.line`)}
              </span>
            </span>
            <Icon name="arrowRight" className="shrink-0 text-navy rtl:rotate-180" />
          </a>
        </li>
      ))}
    </ul>
  );
}
