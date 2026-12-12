import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { brandName, href, tagline } from "@/lib/format";

type Props = {
  locale: Locale;
  /** Extra words for screen readers, added after the brand name, e.g. "home page". */
  label: string;
  /** For the navy footer. */
  onDark?: boolean;
};

/** Green square with a white scale ("mezan"), next to the name and tagline. */
export default function Logo({ locale, label, onDark = false }: Props) {
  return (
    <Link href={href(locale)} className="inline-flex min-h-11 shrink-0 items-center gap-2.5">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
        <rect width="40" height="40" rx="8" className={onDark ? "fill-green" : "fill-green-ink"} />
        <path
          d="M20 9v22M14.500 31h11M10.500 13h19M10.500 13l-4 8.500a4.100 4.100 0 0 0 8 0zM29.500 13l-4 8.500a4.100 4.100 0 0 0 8 0z"
          fill="none"
          strokeWidth="2.600"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={onDark ? "stroke-navy" : "stroke-white"}
        />
      </svg>
      <span className={`leading-tight ${onDark ? "text-white" : "text-navy"}`}>
        <span className="block text-lg leading-tight max-[359px]:text-base font-bold tracking-tight whitespace-nowrap">
          {brandName(locale)}
        </span>
        <span
          className={`block text-xs font-semibold whitespace-nowrap max-[409px]:hidden ${onDark ? "text-on-navy" : "text-muted"}`}
        >
          {tagline(locale)}
        </span>
        <span className="sr-only">, {label}</span>
      </span>
    </Link>
  );
}
