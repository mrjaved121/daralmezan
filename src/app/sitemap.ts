import type { MetadataRoute } from "next";
import { contact } from "@/config/site";
import { services, mergedServicePages } from "@/data/services";
import { getGuides } from "@/lib/guides";
import { getServiceText } from "@/lib/serviceText";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";

// The day a new service page went live. Not needed once the page has its long text.
const NEW_SERVICES: Record<string, string> = {
  "trade-license-renewal": "2026-12-23",
  "investor-partner-visa": "2026-12-23",
  "ejari-registration": "2026-12-23",
  "company-amendments": "2026-12-23",
};

// Every page, in both languages, with hreflang links between them.
// "Last changed" is the `lastUpdated` date in src/config/site.ts: a date the
// owner sets, not the time of the build, so search engines can trust it.
export default function sitemap(): MetadataRoute.Sitemap {
  // `updated` overrides `lastUpdated` for a page whose content changed on a known day.
  const pages: { path: string; priority: number; updated?: string }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/business-setup-uae", priority: 0.9, updated: "2026-12-20" },
    { path: "/wps-salary-processing-dubai", priority: 0.9, updated: "2026-12-28" },
    // A service page with a long text shows the day that text was checked.
    ...services.filter((service) => !mergedServicePages[service.slug]).map((service) => ({
      path: `/services/${service.slug}`,
      priority: 0.8,
      updated: getServiceText(service.slug, "en")?.updated ?? NEW_SERVICES[service.slug],
    })),
    { path: "/prices", priority: 0.7 },
    { path: "/how-it-works", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/about", priority: 0.5 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  // Guides: English ones in content/guides, Arabic ones in content/guides-ar, each with its
  // own "last changed" date. A guide written in both languages names its other language.
  const guides = getGuides("en");
  const arabicGuides = getGuides("ar");
  const guideLanguages = (path: string, inEnglish: boolean, inArabic: boolean) => ({
    languages: {
      ...(inEnglish ? { en: absoluteUrl("en", path) } : {}),
      ...(inArabic ? { ar: absoluteUrl("ar", path) } : {}),
      "x-default": absoluteUrl(inEnglish ? "en" : "ar", path),
    },
  });
  const guideEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("en", "/guides"),
      ...(guides[0] ? { lastModified: guides[0].updated } : {}),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: guideLanguages("/guides", true, arabicGuides.length > 0),
    },
    ...guides.map((guide) => ({
      url: absoluteUrl("en", `/guides/${guide.slug}`),
      lastModified: guide.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: guideLanguages(
        `/guides/${guide.slug}`,
        true,
        arabicGuides.some((item) => item.slug === guide.slug),
      ),
    })),
    ...(arabicGuides.length > 0
      ? [
          {
            url: absoluteUrl("ar", "/guides"),
            lastModified: arabicGuides[0].updated,
            changeFrequency: "weekly" as const,
            priority: 0.8,
            alternates: guideLanguages("/guides", true, true),
          },
        ]
      : []),
    ...arabicGuides.map((guide) => ({
      url: absoluteUrl("ar", `/guides/${guide.slug}`),
      lastModified: guide.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: guideLanguages(
        `/guides/${guide.slug}`,
        guides.some((item) => item.slug === guide.slug),
        true,
      ),
    })),
  ];

  const pageEntries = pages.flatMap((page) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, page.path),
      ...(page.updated ?? contact.lastUpdated ? { lastModified: page.updated ?? contact.lastUpdated } : {}),
      changeFrequency: "monthly" as const,
      priority: page.priority,
      alternates: {
        languages: {
          ...Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, page.path)])),
          "x-default": absoluteUrl(routing.defaultLocale, page.path),
        },
      },
    })),
  );

  return [...pageEntries, ...guideEntries];
}
