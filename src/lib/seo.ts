import type { Metadata } from "next";
import { contact, site } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";
import { brandName, href } from "@/lib/format";

/** Full URL for a path in a language: absoluteUrl("ar", "/prices"). */
export function absoluteUrl(locale: Locale, path = "/"): string {
  return `${contact.siteUrl}${href(locale, path)}`;
}

type PageMetaInput = {
  locale: Locale;
  /** Path without the language, e.g. "/services". Use "/" for home. */
  path: string;
  title: string;
  description: string;
  /** Set true on the home page so the brand name is not added twice. */
  absoluteTitle?: boolean;
};

/**
 * Builds the SEO tags for one page: title, description, canonical URL,
 * hreflang links (en, ar, x-default), Open Graph and Twitter tags.
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const brand = brandName(locale);
  const fullTitle = `${title} | ${brand}`;
  const url = absoluteUrl(locale, path);

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = absoluteUrl(l, path);
  }
  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);

  const ogImage = {
    url: `${contact.siteUrl}/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: fullTitle,
  };

  return {
    title: absoluteTitle ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: brand,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: locale === "ar" ? ["en_AE"] : ["ar_AE"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

/* ---------------------------------------------------------------------------
 * JSON-LD builders
 * ------------------------------------------------------------------------ */

type Json = Record<string, unknown>;

/** ProfessionalService / LocalBusiness, built from src/config/site.ts. */
export function businessJsonLd(locale: Locale, description: string): Json {
  const address = locale === "ar" ? contact.addressLineAr : contact.addressLine;
  const data: Json = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${contact.siteUrl}/#business`,
    name: brandName(locale),
    alternateName: locale === "ar" ? site.brandName : site.brandNameAr,
    description,
    url: absoluteUrl(locale, "/"),
    image: `${contact.siteUrl}/${locale}/opengraph-image`,
    areaServed: { "@type": "City", name: "Dubai" },
    knowsLanguage: site.languages,
    address: {
      "@type": "PostalAddress",
      ...(address ? { streetAddress: address } : {}),
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
  };
  if (contact.phoneHref) data.telephone = contact.phoneHref;
  if (contact.email) data.email = contact.email;
  if (contact.hoursSchema) data.openingHours = contact.hoursSchema;
  if (contact.googleMapsUrl) data.hasMap = contact.googleMapsUrl;
  if (contact.whatsappNumber) {
    data.contactPoint = {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: `https://wa.me/${contact.whatsappNumber}`,
      availableLanguage: site.languages,
    };
  }
  return data;
}

export function faqJsonLd(items: { question: string; answer: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serviceJsonLd(input: {
  locale: Locale;
  name: string;
  description: string;
  url: string;
  priceFrom: number | null;
}): Json {
  const data: Json = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    serviceType: input.name,
    areaServed: { "@type": "City", name: "Dubai" },
    provider: {
      "@type": "ProfessionalService",
      "@id": `${contact.siteUrl}/#business`,
      name: brandName(input.locale),
      url: absoluteUrl(input.locale, "/"),
    },
  };
  if (input.priceFrom !== null) {
    data.offers = {
      "@type": "Offer",
      priceCurrency: "AED",
      price: input.priceFrom,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "AED",
        minPrice: input.priceFrom,
      },
    };
  }
  return data;
}
