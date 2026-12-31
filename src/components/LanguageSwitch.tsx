"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";

type Props = {
  locale: "en" | "ar";
  /** White outline, for the navy footer. */
  light?: boolean;
  /** Guide slugs written in each language, so the switch never links to a guide that only redirects. */
  guides?: { en: string[]; ar: string[] };
};

/**
 * Switches between English and Arabic and keeps the visitor on the same page.
 * The label is always written in the language you will switch to.
 */
export default function LanguageSwitch({ locale, light = false, guides }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const other = locale === "en" ? "ar" : "en";
  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  // A guide may exist in one language only, and its address in the other language just
  // redirects back (Search Console then lists it as "Page with redirect"). In that case
  // link to the guide list in the other language, or to its home page if it has no guides.
  let target = `/${other}${rest}`;
  const guide = rest.match(/^\/guides(?:\/([^/]+))?$/);
  if (guides && guide) {
    const otherGuides = guides[other];
    if (otherGuides.length === 0) target = `/${other}`;
    else if (guide[1] && !otherGuides.includes(guide[1])) target = `/${other}/guides`;
  }

  return (
    <Link
      href={target}
      hrefLang={other}
      lang={other}
      dir={other === "ar" ? "rtl" : "ltr"}
      prefetch={false}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-3 text-sm font-bold whitespace-nowrap transition-colors ${
        light
          ? "border-white/20 text-white hover:bg-white/10"
          : "border-line bg-white text-navy hover:text-gold-ink"
      }`}
    >
      <Icon name="globe" size={16} className={light ? "text-gold-bright" : "text-gold-ink max-[409px]:hidden"} />
      {other === "ar" ? "العربية" : "English"}
    </Link>
  );
}
