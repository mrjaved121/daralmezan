import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // All languages the site supports
  locales: ["en", "ar"],
  // Used when no language matches
  defaultLocale: "en",
  // Every URL starts with /en or /ar
  localePrefix: "always",
  // hreflang links are written in the page <head> instead (see src/lib/seo.ts)
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

export function isRtl(locale: string): boolean {
  return locale === "ar";
}
