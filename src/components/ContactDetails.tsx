import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";
import SocialLinks from "@/components/SocialLinks";

function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="relative min-h-12 ps-16">
      <dt className="text-sm font-bold tracking-wider text-muted uppercase">
        <span aria-hidden="true" className="icon-tile absolute start-0 top-0">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="text-lg font-bold">{children}</dd>
    </div>
  );
}

const detailLink = "underline-offset-4 hover:text-gold-ink hover:underline";

/** Phone, WhatsApp, email, address, hours and social profiles. Empty values in src/config/site.ts are hidden. */
export default async function ContactDetails({ locale }: { locale: Locale }) {
  const t = await getTranslations("ContactPage");
  const tc = await getTranslations("Common");
  const address = pick(locale, contact.addressLine, contact.addressLineAr);
  const hours = pick(locale, contact.hours, contact.hoursAr);

  return (
    <dl className="space-y-5">
      {address ? (
        <DetailRow icon={<Icon name="mapPin" size={22} />} label={t("address")}>
          <span className="block">{address}</span>
          {contact.googleMapsLinkUrl ? (
            <a
              href={contact.googleMapsLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-11 items-center text-base"
            >
              {t("openMap")}
            </a>
          ) : null}
        </DetailRow>
      ) : null}

      <DetailRow icon={<WhatsAppIcon size={22} />} label={t("whatsapp")}>
        <a
          href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
          target="_blank"
          rel="noopener noreferrer"
          className={detailLink}
        >
          {t("whatsappText")}
          {contact.whatsappDisplay ? (
            <>
              {" · "}
              <bdi dir="ltr">{contact.whatsappDisplay}</bdi>
            </>
          ) : null}
        </a>
      </DetailRow>

      {contact.phoneHref ? (
        <DetailRow icon={<Icon name="phone" size={22} />} label={t("phone")}>
          <a href={`tel:${contact.phoneHref}`} className={detailLink}>
            <bdi dir="ltr">{contact.phoneDisplay}</bdi>
          </a>
        </DetailRow>
      ) : null}

      {contact.email ? (
        <DetailRow icon={<Icon name="mail" size={22} />} label={t("email")}>
          <a href={`mailto:${contact.email}`} className={`${detailLink} break-all`}>
            <bdi dir="ltr">{contact.email}</bdi>
          </a>
        </DetailRow>
      ) : null}

      {hours ? (
        <DetailRow icon={<Icon name="clock" size={22} />} label={t("hours")}>
          {hours}
        </DetailRow>
      ) : null}

      {contact.social.length > 0 ? (
        <DetailRow icon={<Icon name="users" size={22} />} label={t("social")}>
          <SocialLinks locale={locale} variant="contact" />
        </DetailRow>
      ) : null}
    </dl>
  );
}
