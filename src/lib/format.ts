import { site } from "@/config/site";
import type { Locale } from "@/i18n/routing";

/** Adds the locale to a path: href("ar", "/services") -> "/ar/services". */
export function href(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** 1500 -> "1,500" (Western digits in both languages, as used in the UAE). */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 }).format(value);
}

export function brandName(locale: Locale): string {
  return locale === "ar" ? site.brandNameAr || site.brandName : site.brandName;
}

export function tagline(locale: Locale): string {
  return locale === "ar" ? site.taglineAr || site.tagline : site.tagline;
}

const languageNamesAr: Record<string, string> = {
  english: "الإنجليزية",
  arabic: "العربية",
  urdu: "الأردية",
  hindi: "الهندية",
  malayalam: "المالايالامية",
  tamil: "التاميلية",
  bengali: "البنغالية",
  tagalog: "التاغالوغية",
  filipino: "الفلبينية",
  persian: "الفارسية",
  farsi: "الفارسية",
  pashto: "البشتوية",
  punjabi: "البنجابية",
  french: "الفرنسية",
  russian: "الروسية",
  chinese: "الصينية",
  turkish: "التركية",
  nepali: "النيبالية",
  sinhala: "السنهالية",
};

/** "English, Arabic, Urdu and Hindi" / "الإنجليزية والعربية والأردية والهندية". */
export function languagesList(locale: Locale): string {
  const names = site.languages.filter((l) => l.trim() !== "");
  if (locale === "ar") {
    return names.map((n) => languageNamesAr[n.trim().toLowerCase()] ?? n).join(" و");
  }
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/** "2026-12-13" -> "13 December 2026" / "13 ديسمبر 2026" (Western digits in both). */
export function formatDate(locale: Locale, isoDate: string): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

/** Picks the English or Arabic value. */
export function pick<T>(locale: Locale, en: T, ar: T): T {
  return locale === "ar" ? ar : en;
}
