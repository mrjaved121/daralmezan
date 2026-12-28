import "../globals.css";
import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Montserrat } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { GoogleTagManager } from "@next/third-parties/google";
import { contact, site } from "@/config/site";
import { isRtl, routing } from "@/i18n/routing";
import { brandName } from "@/lib/format";
import { siteJsonLd } from "@/lib/seo";
import ContactClickTracker from "@/components/ContactClickTracker";
import ConsultSection from "@/components/ConsultSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import MobileChatBar from "@/components/MobileChatBar";
import SeasonGreeting from "@/components/SeasonGreeting";

// English text
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

// Arabic text
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

// The bare Montserrat family name, without its metric fallback. Arabic pages put it
// first so digits and Latin letters use Montserrat and Arabic letters use IBM Plex.
const latinFontName = montserrat.style.fontFamily.split(",")[0].trim();

// Every page is built ahead of time as static HTML.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations("Meta");
  const brand = brandName(locale);

  return {
    metadataBase: new URL(contact.siteUrl),
    title: {
      default: `${t("homeTitle")} | ${brand}`,
      template: `%s | ${brand}`,
    },
    description: t("homeDescription"),
    applicationName: brand,
    publisher: brand,
    category: "business",
    formatDetection: { telephone: false, email: false, address: false },
    // Let search engines show full text snippets and large image previews.
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    // Ownership codes from src/config/site.ts. Empty codes add nothing.
    verification: {
      ...(contact.googleSiteVerification ? { google: contact.googleSiteVerification } : {}),
      ...(contact.yandexSiteVerification ? { yandex: contact.yandexSiteVerification } : {}),
      ...(contact.bingSiteVerification
        ? { other: { "msvalidate.01": contact.bingSiteVerification } }
        : {}),
    },
    // Place tags read by Bing and some other search engines.
    other: {
      "geo.region": "AE-DU",
      "geo.placename": "Dubai",
      ...(contact.geo
        ? {
            "geo.position": `${contact.geo.latitude};${contact.geo.longitude}`,
            ICBM: `${contact.geo.latitude}, ${contact.geo.longitude}`,
          }
        : {}),
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#011a3e",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("Common");
  const tm = await getTranslations("Meta");

  return (
    <html
      lang={locale}
      dir={isRtl(locale) ? "rtl" : "ltr"}
      className={`${montserrat.variable} ${plexArabic.variable}`}
      style={{ "--font-latin": latinFontName } as CSSProperties}
    >
      {/* Google Tag Manager (loads Google Analytics) */}
      {site.gtmId ? <GoogleTagManager gtmId={site.gtmId} /> : null}
      <body>
        <a href="#main" className="skip-link">
          {t("skipToContent")}
        </a>
        {/* Seasonal greeting. It hides itself after the date set in the component. */}
        <SeasonGreeting title={t("greetingTitle")} wish={t("greetingWish")} />
        <Header locale={locale} />
        <main id="main">{children}</main>
        {/* Free consultation form at the end of every page (see ConsultSection) */}
        <ConsultSection locale={locale} />
        <Footer locale={locale} />
        {/* Advertising landing pages show their own bar instead (see globals.css) */}
        <div data-site-nav data-global-chat-bar className="contents">
          <MobileChatBar locale={locale} />
        </div>
        <ContactClickTracker />
        {/* Who runs this site and where, for search engines and AI assistants */}
        <JsonLd data={siteJsonLd(locale, tm("homeDescription"))} />
      </body>
    </html>
  );
}
