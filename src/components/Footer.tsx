import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { landingBusinessSetup } from "@/data/landingBusinessSetup";
import { landingWps } from "@/data/landingWps";
import { categories, getServicesByCategory, servicePath } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { brandName, href, pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import LanguageSwitch from "@/components/LanguageSwitch";
import { guideSlugs } from "@/lib/guides";
import Logo from "@/components/Logo";
import SocialLinks from "@/components/SocialLinks";

const footerLink = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

/** Navy footer: logo and page links, every service, social and contact links, then the legal lines. */
export default async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations("Footer");
  const tn = await getTranslations("Nav");
  const ts = await getTranslations("Social");
  const tq = await getTranslations("Consult");
  const tc = await getTranslations("Common");

  const brand = brandName(locale);
  const address = pick(locale, contact.addressLine, contact.addressLineAr);
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);

  const pages = [
    { href: href(locale, "/services"), label: t("allServices") },
    { href: href(locale, "/business-setup-uae"), label: landingBusinessSetup[locale].pageName },
    { href: href(locale, "/wps-salary-processing-dubai"), label: landingWps[locale].pageName },
    { href: href(locale, "/prices"), label: tn("prices") },
    { href: href(locale, "/how-it-works"), label: tn("howItWorks") },
    { href: href(locale, "/about"), label: tn("about") },
    // Guides are in English only.
    ...(locale === "en" ? [{ href: href(locale, "/guides"), label: tn("guides") }] : []),
    { href: href(locale, "/contact"), label: tn("contact") },
  ];

  return (
    <footer className="border-t-2 border-gold bg-navy-deep pb-28 text-on-navy md:pb-0">
      <div className="wrap py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Logo locale={locale} onDark label={tn("homeLink")} />
          {/* data-site-nav: hidden on advertising landing pages (see globals.css) */}
          <nav aria-label={t("companyTitle")} data-site-nav>
            <ul className="flex flex-wrap items-center gap-x-6 font-semibold text-white">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={footerLink}>
                    {page.label}
                  </Link>
                </li>
              ))}
              <li>
                <Suspense fallback={<span className="inline-block h-11 w-24" />}>
                  <LanguageSwitch locale={locale} guides={guideSlugs()} light />
                </Suspense>
              </li>
            </ul>
          </nav>
        </div>

        <nav
          aria-label={t("servicesTitle")}
          data-site-nav
          className="mt-8 grid gap-x-6 gap-y-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {categories.map((category) => (
            <div key={category.id}>
              <h2 className="eyebrow eyebrow-dark mb-2 text-xs">
                {pick(locale, category.titleEn, category.titleAr)}
              </h2>
              <ul>
                {getServicesByCategory(category.id).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={href(locale, servicePath(service.slug))}
                      className="inline-block py-1.5 text-sm leading-snug underline-offset-4 hover:text-white hover:underline"
                    >
                      {pick(locale, service.titleEn, service.titleAr)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Social profiles from src/config/site.ts, then WhatsApp and email. Hidden on
            advertising landing pages (data-site-nav, see globals.css). */}
        <div
          data-site-nav
          className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:gap-6"
        >
          <h2 className="eyebrow eyebrow-dark shrink-0 text-xs">{ts("title")}</h2>
          <SocialLinks locale={locale} variant="footer" />
        </div>

        {contact.whatsappDisplay ? (
          <p className="mt-8 border-t border-white/15 pt-8 font-semibold text-white">
            {tq("whatsappOnly")}{" "}
            <a
              href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
              target="_blank"
              rel="noopener noreferrer"
              className={footerLink}
            >
              <bdi dir="ltr">{contact.whatsappDisplay}</bdi>
            </a>
          </p>
        ) : null}

        <p className="mt-4 text-sm leading-relaxed">
          {t("line")} {t("notGovernment", { brand })}
          {licensedBy ? ` ${t("licensedBy", { name: licensedBy })}.` : null}
          {contact.licenceNumber ? ` ${t("licenceNo", { number: contact.licenceNumber })}.` : null}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-6 text-sm">
          <p>
            {t("rights", { brand })}
            {address ? ` ${address}` : null}
          </p>
          <Link href={href(locale, "/privacy")} className={`${footerLink} font-semibold text-white`}>
            {t("privacy")}
          </Link>
          <Link href={href(locale, "/terms")} className={`${footerLink} font-semibold text-white`}>
            {t("terms")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
