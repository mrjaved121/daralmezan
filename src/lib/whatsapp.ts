import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";

const defaultMessage: Record<Locale, string> = {
  en: "Hello, I need help with a service. Please send me the price and the documents needed.",
  ar: "مرحباً، أحتاج مساعدة في خدمة. أرجو إرسال السعر والمستندات المطلوبة.",
};

/**
 * Builds a WhatsApp chat link with a ready message.
 *
 * - `message`: the text that is pre-filled in WhatsApp.
 * - `locale`: used for the default greeting when no message is given.
 *
 * If the WhatsApp number in `src/config/site.ts` is not set yet, the link
 * still opens WhatsApp with the message, and the visitor picks the contact.
 */
export function buildWhatsAppLink(message: string | undefined, locale: Locale): string {
  const text = (message ?? "").trim() || defaultMessage[locale];
  const base = contact.whatsappNumber
    ? `https://wa.me/${contact.whatsappNumber}`
    : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
