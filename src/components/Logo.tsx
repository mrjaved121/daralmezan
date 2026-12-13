import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { brandName, href } from "@/lib/format";

type Props = {
  locale: Locale;
  /** Extra words for screen readers, added after the brand name, e.g. "home page". */
  label: string;
  /** For the navy footer. */
  onDark?: boolean;
};

/** Use the supplied Dar Al Mezan brand artwork in the header and footer. */
export default function Logo({ locale, label }: Props) {
  return (
    <Link href={href(locale)} className="inline-flex min-h-11 shrink-0 items-center" aria-label={`${brandName(locale)}, ${label}`}>
      <Image
        src="/DarAlMezan-Logo.png"
        alt=""
        width={2172}
        height={724}
        priority
        className="h-12 w-auto max-w-[160px] object-contain sm:h-[3.25rem] sm:max-w-[195px]"
      />
    </Link>
  );
}
