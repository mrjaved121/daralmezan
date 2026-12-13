import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";

const styles = {
  // Outlined buttons on the navy footer. WhatsApp and the email address are added at the end.
  footer: {
    list: "flex flex-wrap gap-3",
    link: "inline-flex min-h-11 items-center gap-2 rounded-md border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10",
  },
  // Plain links on a white page.
  contact: {
    list: "flex flex-wrap gap-x-6",
    link: "inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:text-green-ink hover:underline",
  },
};

type SocialLinksProps = {
  locale: Locale;
  variant: keyof typeof styles;
};

/**
 * Links to the public profiles in src/config/site.ts (`profiles`).
 * A profile with no link is left out. On the contact page, nothing is shown
 * when no profile is filled in.
 */
export default async function SocialLinks({ locale, variant }: SocialLinksProps) {
  if (variant === "contact" && contact.social.length === 0) return null;

  const t = await getTranslations("Social");
  const tc = await getTranslations("Common");
  const style = styles[variant];
  const newTab = <span className="sr-only"> ({tc("newTab")})</span>;

  return (
    <ul className={style.list}>
      {contact.social.map((profile) => (
        <li key={profile.id}>
          <a href={profile.url} target="_blank" rel="noopener noreferrer" className={style.link}>
            <Icon name={profile.id} size={20} />
            {t(profile.id)}
            {newTab}
          </a>
        </li>
      ))}
      {variant === "footer" ? (
        <li>
          <a
            href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
            target="_blank"
            rel="noopener noreferrer"
            className={style.link}
          >
            <WhatsAppIcon size={20} />
            {t("whatsapp")}
            {newTab}
          </a>
        </li>
      ) : null}
      {variant === "footer" && contact.email ? (
        <li>
          <a href={`mailto:${contact.email}`} className={style.link}>
            <Icon name="mail" size={20} />
            <bdi dir="ltr">{contact.email}</bdi>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
