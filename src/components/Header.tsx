import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { categories, getServicesByCategory, servicePath } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { href, pick } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import DesktopNav from "@/components/DesktopNav";
import LanguageSwitch from "@/components/LanguageSwitch";
import { guideSlugs } from "@/lib/guides";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import WhatsAppButton from "@/components/WhatsAppButton";

export default async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations("Nav");
  const tc = await getTranslations("Common");
  const th = await getTranslations("Home");

  const links = [
    { href: href(locale, "/prices"), label: t("prices") },
    { href: href(locale, "/how-it-works"), label: t("howItWorks") },
    { href: href(locale, "/about"), label: t("about") },
    // Guides are in English only.
    ...(locale === "en" ? [{ href: href(locale, "/guides"), label: t("guides") }] : []),
    { href: href(locale, "/contact"), label: t("contact") },
  ];
  const services = {
    label: t("services"),
    all: { href: href(locale, "/services"), label: th("seeAll") },
    groups: categories.map((category) => ({
      title: pick(locale, category.titleEn, category.titleAr),
      links: getServicesByCategory(category.id).map((service) => ({
        href: href(locale, servicePath(service.slug)),
        label: pick(locale, service.titleEn, service.titleAr),
      })),
    })),
  };

  return (
    <header className="sticky top-0 z-40 border-t-2 border-b border-t-gold border-b-line bg-white">
      <div className="wrap relative flex h-[4.5rem] items-center justify-between gap-2 sm:gap-3">
        <Logo locale={locale} label={t("homeLink")} />

        {/* data-site-nav: hidden on advertising landing pages (see globals.css) */}
        <div data-site-nav className="contents">
          <Suspense fallback={null}>
            <DesktopNav label={t("main")} services={services} links={links} />
          </Suspense>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <Suspense
            fallback={<span className="inline-block h-11 w-24 rounded-md border border-line" />}
          >
            <LanguageSwitch locale={locale} guides={guideSlugs()} />
          </Suspense>

          {/* Phones use the fixed bar at the bottom instead. */}
          <WhatsAppButton
            locale={locale}
            size="sm"
            variant="outline"
            className="whitespace-nowrap max-md:hidden"
          >
            {tc("chatWithUs")}
          </WhatsAppButton>

          <div data-site-nav className="contents">
            <MobileMenu
              services={services}
              links={links}
              labels={{
                open: t("openMenu"),
                close: t("closeMenu"),
                title: t("menuTitle"),
                nav: t("main"),
              }}
              whatsapp={{
                href: buildWhatsAppLink(tc("defaultWhatsApp"), locale),
                label: tc("chatOnWhatsApp"),
              }}
              call={
                contact.phoneHref
                  ? { href: `tel:${contact.phoneHref}`, label: tc("callUs") }
                  : null
              }
            />
          </div>
        </div>
      </div>
    </header>
  );
}
