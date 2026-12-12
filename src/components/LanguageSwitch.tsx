"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  locale: "en" | "ar";
  className?: string;
};

/**
 * Switches between English and Arabic and keeps the visitor on the same page.
 * The label is always written in the language you will switch to.
 */
export default function LanguageSwitch({ locale, className = "" }: Props) {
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
      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border-2 border-line bg-white px-4 text-[16px] font-bold text-navy transition-colors hover:bg-cream ${className}`}
    >
      {other === "ar" ? "العربية" : "English"}
    </Link>
  );
}
