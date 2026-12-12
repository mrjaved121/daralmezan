import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";

// Every page, in both languages, with hreflang links between them.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...services.map((service) => ({ path: `/services/${service.slug}`, priority: 0.8 })),
    { path: "/prices", priority: 0.7 },
    { path: "/how-it-works", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/about", priority: 0.5 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  return pages.flatMap((page) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, page.path),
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
}
