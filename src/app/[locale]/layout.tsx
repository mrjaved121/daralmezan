import "../globals.css";
import type { CSSProperties } from "react";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { isRtl, routing } from "@/i18n/routing";
import { brandName } from "@/lib/format";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileChatBar from "@/components/MobileChatBar";

// English text
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Arabic text
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

// The bare Manrope family name, without its metric fallback. Arabic pages put it
// first so digits and Latin letters use Manrope and Arabic letters use IBM Plex.
const latinFontName = manrope.style.fontFamily.split(",")[0].trim();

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
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E2A47",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("Common");

  return (
    <html
      lang={locale}
      dir={isRtl(locale) ? "rtl" : "ltr"}
      className={`${manrope.variable} ${plexArabic.variable}`}
      style={{ "--font-latin": latinFontName } as CSSProperties}
    >
      <body className="has-chat-bar">
        <a href="#main" className="skip-link">
          {t("skipToContent")}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <MobileChatBar locale={locale} />
      </body>
    </html>
  );
}
