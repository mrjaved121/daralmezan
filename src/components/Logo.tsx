import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { brandName, href } from "@/lib/format";

type Props = {
  locale: Locale;
  /** Extra words for screen readers, added after the brand name, e.g. "home page". */
  label: string;
  /** For the navy footer: the whole logo is shown in one flat light gray. */
  onDark?: boolean;
};

/**
 * The logo picture: public/logo.webp (880 x 160 pixels, clear background).
 * To change the logo, replace that file with one of the same shape (5.5 : 1).
 */
export default function Logo({ locale, label, onDark = false }: Props) {
  return (
    <Link href={href(locale)} className="inline-flex min-h-11 shrink-0 items-center">
      <Image
        src="/logo.webp"
        alt={brandName(locale)}
        width={220}
        height={40}
        loading="eager"
        className={`h-7 w-auto min-[360px]:h-8 sm:h-10 ${onDark ? "[filter:brightness(0)_invert(0.8)]" : ""}`}
      />
      <span className="sr-only">, {label}</span>
    </Link>
  );
}
