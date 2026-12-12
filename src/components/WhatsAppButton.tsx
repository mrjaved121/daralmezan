import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";

type Props = {
  locale: Locale;
  /** Ready WhatsApp message. Uses the general greeting when not set. */
  message?: string;
  /** "green" for white and grey backgrounds, "bright" for navy backgrounds. */
  variant?: "green" | "bright";
  size?: "sm" | "lg";
  className?: string;
  /** Button text. "Chat on WhatsApp" when not set. */
  children?: ReactNode;
};

/** The main action of the site: opens WhatsApp with the first message already typed. */
export default async function WhatsAppButton({
  locale,
  message,
  variant = "green",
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
      className={`btn ${variant === "green" ? "btn-green" : "btn-bright"} ${size === "sm" ? "btn-sm" : ""} ${className}`}
    >
      <WhatsAppIcon size={size === "lg" ? 24 : 18} className="shrink-0" />
      <span>{children ?? t("chatOnWhatsApp")}</span>
      <span className="sr-only"> ({t("newTab")})</span>
    </a>
  );
}
