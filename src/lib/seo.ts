import type { Metadata } from "next";
import { contact, site } from "@/config/site";
import { categories, getServicesByCategory, services } from "@/data/services";
import { routing, type Locale } from "@/i18n/routing";
import { brandName, href, pick } from "@/lib/format";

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
    // The whole browser title stays at about 65 characters: when "<title> | <brand>" would be
    // longer, the brand is left off so Google does not cut the keyword-carrying part.
    title: absoluteTitle
      ? { absolute: fullTitle }
      : fullTitle.length > 65
        ? { absolute: title }
        : title,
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
 * JSON-LD builders (structured data for search engines and AI assistants)
 *
 * The business and the website each have one fixed id. Every page points to
 * them, so a reader of any single page knows who runs the site and where.
 * ------------------------------------------------------------------------ */

type Json = Record<string, unknown>;

const BUSINESS_ID = `${contact.siteUrl}/#business`;
const WEBSITE_ID = `${contact.siteUrl}/#website`;
const BUSINESS_TYPE = ["ProfessionalService", "LocalBusiness"];

/** Places served, from `areasServed` in src/config/site.ts. Dubai when the list is empty. */
function areasServed(): Json[] {
  const names = contact.areasServed.length > 0 ? contact.areasServed : ["Dubai"];
  return names.map((name) =>
    name.toLowerCase() === "dubai"
      ? { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" }
      : { "@type": "AdministrativeArea", name },
  );
}

/**
 * Dubai areas near the office and busy business areas the business serves (by WhatsApp or a visit).
 * The office itself is only in Al Qusais 2: these are places served, not branches.
 */
const DUBAI_AREAS = ["Al Qusais", "Al Nahda", "Al Twar", "Deira", "Business Bay"];

/** Dubai, plus the Dubai areas above, for the business and its service pages. */
function localAreasServed(): Json[] {
  return [
    ...areasServed(),
    ...DUBAI_AREAS.map((name) => ({
      "@type": "Place",
      name,
      containedInPlace: { "@type": "City", name: "Dubai" },
    })),
  ];
}

function businessNode(locale: Locale, description: string): Json {
  const address = locale === "ar" ? contact.addressLineAr : contact.addressLine;
  const node: Json = {
    "@type": BUSINESS_TYPE,
    "@id": BUSINESS_ID,
    name: brandName(locale),
    alternateName: locale === "ar" ? site.brandName : site.brandNameAr,
    description,
    url: absoluteUrl(locale, "/"),
    logo: `${contact.siteUrl}/bizzaxiss-logo.webp`,
    image: `${contact.siteUrl}/${locale}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      ...(address ? { streetAddress: address } : {}),
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    areaServed: localAreasServed(),
    knowsLanguage: site.languages,
    knowsAbout: services.map((service) => pick(locale, service.titleEn, service.titleAr)),
  };
  if (contact.legalName) node.legalName = contact.legalName;
  if (contact.foundedYear) node.foundingDate = contact.foundedYear;
  if (contact.phoneHref) node.telephone = contact.phoneHref;
  if (contact.email) node.email = contact.email;
  if (contact.hoursSchema) node.openingHours = contact.hoursSchema;
  if (contact.googleMapsUrl) node.hasMap = contact.googleMapsUrl;
  if (contact.geo) node.geo = { "@type": "GeoCoordinates", ...contact.geo };
  if (contact.profiles.length > 0) node.sameAs = contact.profiles;
  if (contact.whatsappNumber) {
    node.contactPoint = {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: `https://wa.me/${contact.whatsappNumber}`,
      availableLanguage: site.languages,
      areaServed: "AE",
    };
  }
  return node;
}

/**
 * The business and the website. Added to every page by the layout.
 * Built from src/config/site.ts.
 */
export function siteJsonLd(locale: Locale, description: string): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      businessNode(locale, description),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${contact.siteUrl}/`,
        name: brandName(locale),
        alternateName: locale === "ar" ? site.brandName : site.brandNameAr,
        inLanguage: [...routing.locales],
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** Home page: the full list of services the business offers, grouped by type. */
export function serviceCatalogJsonLd(locale: Locale, name: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": BUSINESS_TYPE,
    "@id": BUSINESS_ID,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: categories.map((category) => ({
        "@type": "OfferCatalog",
        name: pick(locale, category.titleEn, category.titleAr),
        itemListElement: getServicesByCategory(category.id).map((service) => {
          const url = absoluteUrl(locale, `/services/${service.slug}`);
          return {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${url}#service`,
              name: pick(locale, service.titleEn, service.titleAr),
              url,
            },
          };
        }),
      })),
    },
  };
}

/** Describes one page and links it to the website and the business. */
export function webPageJsonLd(input: {
  locale: Locale;
  /** Path without the language, e.g. "/about". */
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  /** Id of the main thing the page is about. Defaults to the business on About and Contact. */
  mainEntityId?: string;
}): Json {
  const url = absoluteUrl(input.locale, input.path);
  const type = input.type ?? "WebPage";
  const mainEntityId =
    input.mainEntityId ?? (type === "AboutPage" || type === "ContactPage" ? BUSINESS_ID : "");
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: input.name,
    description: input.description,
    inLanguage: input.locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
    ...(contact.lastUpdated ? { dateModified: contact.lastUpdated } : {}),
  };
}

/** A numbered list of links, e.g. every service on the services page. */
export function itemListJsonLd(name: string, items: { name: string; url: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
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

/**
 * A service with its own landing page, offered across the UAE,
 * e.g. /business-setup-uae. `options` are its kinds (mainland, free zone, offshore).
 */
export function landingServiceJsonLd(input: {
  locale: Locale;
  /** Path without the language, e.g. "/business-setup-uae". */
  path: string;
  name: string;
  description: string;
  options: { name: string; description: string }[];
  priceFrom: number | null;
  /** "uae" (default) or "dubai" for a page about Dubai, such as /wps-salary-processing-dubai. */
  area?: "uae" | "dubai";
  /** Dubai areas the page is about, such as "Al Qusais". Added to areaServed. */
  places?: string[];
}): Json {
  const url = absoluteUrl(input.locale, input.path);
  const data: Json = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: input.name,
    description: input.description,
    url,
    serviceType: input.name,
    areaServed:
      input.area === "dubai"
        ? [
            ...areasServed(),
            ...(input.places ?? []).map((name) => ({
              "@type": "Place",
              name,
              containedInPlace: { "@type": "City", name: "Dubai" },
            })),
          ]
        : {
            "@type": "Country",
            name: "United Arab Emirates",
            sameAs: "https://en.wikipedia.org/wiki/United_Arab_Emirates",
          },
    provider: {
      "@type": BUSINESS_TYPE,
      "@id": BUSINESS_ID,
      name: brandName(input.locale),
      url: absoluteUrl(input.locale, "/"),
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      availableLanguage: site.languages,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: input.name,
      itemListElement: input.options.map((option) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: option.name, description: option.description },
      })),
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

/** Id used for a service, so the page and the service catalogue point to the same thing. */
export function serviceId(locale: Locale, slug: string): string {
  return `${absoluteUrl(locale, `/services/${slug}`)}#service`;
}

export function serviceJsonLd(input: {
  locale: Locale;
  slug: string;
  name: string;
  description: string;
  /** Name of the service group, e.g. "Visa & Immigration". */
  category?: string;
  priceFrom: number | null;
}): Json {
  const url = absoluteUrl(input.locale, `/services/${input.slug}`);
  const data: Json = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(input.locale, input.slug),
    name: input.name,
    description: input.description,
    url,
    serviceType: input.name,
    ...(input.category ? { category: input.category } : {}),
    areaServed: localAreasServed(),
    provider: {
      "@type": BUSINESS_TYPE,
      "@id": BUSINESS_ID,
      name: brandName(input.locale),
      url: absoluteUrl(input.locale, "/"),
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      availableLanguage: site.languages,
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
