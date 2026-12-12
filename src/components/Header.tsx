import Link from "next/link";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { brandName, href } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icon";
import LanguageSwitch from "@/components/LanguageSwitch";
import Logo from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";

export default async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations("Nav");
  const tc = await getTranslations("Common");

  const links = [
    { href: href(locale, "/services"), label: t("services") },
    { href: href(locale, "/prices"), label: t("prices") },
    { href: href(locale, "/how-it-works"), label: t("howItWorks") },
    { href: href(locale, "/contact"), label: t("contact") },
  ];
  const waHref = buildWhatsAppLink(tc("defaultWhatsApp"), locale);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-white">
      <div className="wrap flex h-[72px] items-center gap-2 sm:gap-3">
        <Logo locale={locale} label={t("homeLink", { brand: brandName(locale) })} />

        <nav aria-label={t("main")} className="ms-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center rounded-[12px] px-3.5 text-[17px] font-bold text-navy transition-colors hover:bg-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-2 sm:gap-3 lg:ms-2">
          <Suspense
            fallback={<span className="inline-block h-11 w-[92px] rounded-[12px] border-2 border-line" />}
          >
            <LanguageSwitch locale={locale} />
          </Suspense>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa hidden min-h-[48px] px-5 py-2 md:inline-flex"
          >
            <WhatsAppIcon size={22} />
            {tc("chatWithUs")}
          </a>

          <MobileMenu
            links={[...links, { href: href(locale, "/about"), label: t("about") }]}
            labels={{
              open: t("openMenu"),
              close: t("closeMenu"),
              title: t("menuTitle"),
              nav: t("main"),
            }}
            whatsapp={{ href: waHref, label: tc("chatOnWhatsApp") }}
            call={
              contact.phoneHref
                ? { href: `tel:${contact.phoneHref}`, label: tc("callUs") }
                : null
            }
          />
        </div>
      </div>
    </header>
  );
}
