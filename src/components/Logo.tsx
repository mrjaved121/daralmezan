import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { brandName, href } from "@/lib/format";

type Props = {
  locale: Locale;
  /** Extra words for screen readers, added after the brand name, e.g. "home page". */
  label: string;
  /** For the navy footer: the logo sits on a white tile so its navy letters stay readable. */
  onDark?: boolean;
};

/**
 * The logo picture: public/logo.webp (880 x 160 pixels, clear background).
 * To change the logo, replace that file with one of the same shape (5.5 : 1).
 */
export default function Logo({ locale, label, onDark = false }: Props) {
  return (
    <Link
      href={href(locale)}
      className={`inline-flex min-h-11 shrink-0 items-center ${onDark ? "rounded-md bg-white px-3 py-2" : ""}`}
    >
      <Image
        src="/logo.webp"
        alt={brandName(locale)}
        width={220}
        height={40}
        loading="eager"
        className="h-8 w-auto sm:h-10"
      />
      <span className="sr-only">, {label}</span>
    </Link>
  );
}
