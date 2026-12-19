import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  /** Ready WhatsApp message. Uses the general greeting when not set. */
  message?: string;
  /**
   * "gold" is the main button (one per screen). "outline" is the quieter button on white,
   * "ghost" the quieter button on navy. "bright" is an old name for "gold".
   */
  variant?: "gold" | "bright" | "outline" | "ghost";
  size?: "sm" | "lg";
  className?: string;
  /** Button text. "Chat on WhatsApp" when not set. */
  children?: ReactNode;
};

const VARIANT_CLASS = {
  gold: "btn-gold",
  bright: "btn-bright",
  outline: "btn-outline",
  ghost: "btn-ghost",
} as const;

/** The main action of the site: opens WhatsApp with the first message already typed. */
export default async function WhatsAppButton({
  locale,
  message,
  variant = "gold",
  size = "lg",
  className = "",
  children,
}: Props) {
  const t = await getTranslations("Common");

  return (
    <a
      href={buildWhatsAppLink(message ?? t("defaultWhatsApp"), locale)}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${VARIANT_CLASS[variant]} ${size === "sm" ? "btn-sm" : ""} ${className}`}
    >
      <WhatsAppIcon size={size === "lg" ? 24 : 18} className="shrink-0" />
      <span>{children ?? t("chatOnWhatsApp")}</span>
      <span className="sr-only"> ({t("newTab")})</span>
    </a>
  );
}
