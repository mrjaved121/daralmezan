import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { brandName, href, tagline } from "@/lib/format";

type Props = {
  locale: Locale;
  /** Accessible name for the link, e.g. "Sanad home page". */
  label: string;
};

/** Navy rounded square with a gold letter, plus brand name and tagline. */
export default function Logo({ locale, label }: Props) {
  const name = brandName(locale);
  const line = tagline(locale);
  const letter = Array.from(name)[0] ?? "";

  return (
    <Link
      href={href(locale)}
      aria-label={label}
      className="flex min-h-[44px] shrink-0 items-center gap-3 rounded-[12px]"
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-navy text-[24px] leading-none font-extrabold text-gold"
      >
        {letter}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[20px] font-extrabold text-navy">{name}</span>
        {line ? (
          <span className="hidden text-[14px] font-semibold text-muted min-[400px]:block">
            {line}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
