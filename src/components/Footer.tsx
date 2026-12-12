import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { getFeaturedServices } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { brandName, href, pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import Icon, { WhatsAppIcon } from "@/components/Icon";
import Logo from "@/components/Logo";

const footerLink =
  "inline-flex min-h-[44px] min-w-[44px] items-center text-body underline-offset-4 hover:text-navy hover:underline";

export default async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations("Footer");
  const tn = await getTranslations("Nav");
  const tc = await getTranslations("Common");

  const brand = brandName(locale);
  const address = pick(locale, contact.addressLine, contact.addressLineAr);
  const hours = pick(locale, contact.hours, contact.hoursAr);
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);
  const waHref = buildWhatsAppLink(tc("defaultWhatsApp"), locale);

  const companyLinks = [
    { href: href(locale, "/about"), label: tn("about") },
    { href: href(locale, "/how-it-works"), label: tn("howItWorks") },
    { href: href(locale, "/prices"), label: tn("prices") },
    { href: href(locale, "/contact"), label: tn("contact") },
    { href: href(locale, "/privacy"), label: t("privacy") },
    { href: href(locale, "/terms"), label: t("terms") },
  ];

  return (
    <footer className="border-t-2 border-line bg-cream">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo locale={locale} label={tn("homeLink")} />
          <p className="mt-4 max-w-[38ch]">{t("line")}</p>
          <p className="mt-3 max-w-[38ch] text-[16px] text-muted">{t("notGovernment", { brand })}</p>
        </div>

        <div>
          <h2 className="text-[19px]">{t("contactTitle")}</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${footerLink} gap-2.5 font-bold text-navy`}
              >
                <WhatsAppIcon size={20} className="shrink-0 text-wa" />
                {tc("chatOnWhatsApp")}
              </a>
            </li>
            {contact.phoneHref ? (
              <li>
                <a href={`tel:${contact.phoneHref}`} className={`${footerLink} gap-2.5`}>
                  <Icon name="phone" size={20} className="shrink-0 text-navy" />
                  <span className="sr-only">{t("phone")}: </span>
                  <bdi dir="ltr">{contact.phoneDisplay}</bdi>
                </a>
              </li>
            ) : null}
            {contact.email ? (
              <li>
                <a href={`mailto:${contact.email}`} className={`${footerLink} gap-2.5 break-all`}>
                  <Icon name="mail" size={20} className="shrink-0 text-navy" />
                  <span className="sr-only">{t("email")}: </span>
                  <bdi dir="ltr">{contact.email}</bdi>
                </a>
              </li>
            ) : null}
            {address ? (
              <li className="flex min-h-[44px] items-center gap-2.5">
                <Icon name="mapPin" size={20} className="shrink-0 text-navy" />
                <span>
                  <span className="sr-only">{t("address")}: </span>
                  {address}
                </span>
              </li>
            ) : null}
            {hours ? (
              <li className="flex min-h-[44px] items-center gap-2.5">
                <Icon name="clock" size={20} className="shrink-0 text-navy" />
                <span>
                  <span className="sr-only">{t("hours")}: </span>
                  {hours}
                </span>
              </li>
            ) : null}
          </ul>
        </div>

        <nav aria-label={t("servicesTitle")}>
          <h2 className="text-[19px]">{t("servicesTitle")}</h2>
          <ul className="mt-3">
            {getFeaturedServices().map((service) => (
              <li key={service.slug}>
                <Link href={href(locale, `/services/${service.slug}`)} className={footerLink}>
                  {pick(locale, service.titleEn, service.titleAr)}
                </Link>
              </li>
            ))}
            <li>
              <Link href={href(locale, "/services")} className={`${footerLink} font-bold text-navy`}>
                {t("allServices")}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t("companyTitle")}>
          <h2 className="text-[19px]">{t("companyTitle")}</h2>
          <ul className="mt-3">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t-2 border-line">
        <div className="wrap flex flex-col gap-1 py-5 text-[15px] text-muted md:flex-row md:items-center md:justify-between">
          <p>{t("rights", { brand })}</p>
          {licensedBy || contact.licenceNumber ? (
            <p>
              {licensedBy ? t("licensedBy", { name: licensedBy }) : null}
              {licensedBy && contact.licenceNumber ? " · " : null}
              {contact.licenceNumber ? (
                <span>{t("licenceNo", { number: contact.licenceNumber })}</span>
              ) : null}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
