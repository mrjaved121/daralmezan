"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";

type Props = {
  locale: "en" | "ar";
  /** White outline, for the navy footer. */
  light?: boolean;
};

/**
 * Switches between English and Arabic and keeps the visitor on the same page.
 * The label is always written in the language you will switch to.
 */
export default function LanguageSwitch({ locale, light = false }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const other = locale === "en" ? "ar" : "en";
  const rest = pathname.replace(/^\/(en|ar)(?=\/|$)/, "");
  const target = `/${other}${rest}`;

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
          : "border-line bg-white text-navy hover:text-green-ink"
      }`}
    >
      <Icon name="globe" size={16} className={light ? "text-green-bright" : "text-green-ink max-[409px]:hidden"} />
      {other === "ar" ? "العربية" : "English"}
    </Link>
  );
}
