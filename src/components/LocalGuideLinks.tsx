import Link from "next/link";
import { getGuides, guideFor } from "@/lib/guides";
import type { Locale } from "@/i18n/routing";
import { href } from "@/lib/format";

/**
 * Dubai areas that have their own local guide. A guide whose slug ends with one of these
 * (for example "typing-center-al-qusais" or a future "business-setup-deira") is listed
 * automatically, so new area guides get links from every page that shows this list.
 */
const AREA_SLUGS = ["al-qusais", "al-twar", "al-nahda", "deira", "business-bay", "bur-dubai", "al-quoz", "karama"];

export function isAreaGuide(slug: string): boolean {
  return AREA_SLUGS.some((area) => slug.endsWith(area));
}

/** Links to the area guides (the Arabic version where one exists). No area text is shown on the pages, only these links (owner, 20 Dec 2026). */
export default function LocalGuideLinks({ locale, className = "" }: { locale: Locale; className?: string }) {
  const guides = getGuides().filter((guide) => isAreaGuide(guide.slug));
  if (guides.length === 0) return null;
  return (
    <ul className={className}>
      {guides.map((item) => {
        const { guide, locale: guideLocale } = guideFor(item, locale);
        return (
          <li key={guide.slug}>
            <Link href={href(guideLocale, `/guides/${guide.slug}`)} className="link inline-flex min-h-11 items-center">
              {locale !== "ar"
                ? `Guide: ${guide.h1}`
                : guideLocale === "ar"
                  ? `دليل: ${guide.h1}`
                  : `دليل (بالإنجليزية): ${guide.h1}`}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
