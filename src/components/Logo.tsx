import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { brandName, href } from "@/lib/format";

type Props = {
  locale: Locale;
  /** Extra words for screen readers, added after the brand name, e.g. "home page". */
  label: string;
  /** For the navy footer: the white and gold version of the logo. */
  onDark?: boolean;
};

/**
 * The logo pictures, both with a clear background (1043 x 200 pixels, about 5.2 : 1):
 *   public/bizzaxiss-logo.webp       navy and gold, for white backgrounds
 *   public/bizzaxiss-logo-dark.webp  white and gold, for the navy footer
 * To change the logo, replace both files with pictures of the same shape.
 */
export default function Logo({ locale, label, onDark = false }: Props) {
  return (
    <Link href={href(locale)} className="inline-flex min-h-11 shrink-0 items-center">
      <Image
        src={onDark ? "/bizzaxiss-logo-dark.webp" : "/bizzaxiss-logo.webp"}
        alt={brandName(locale)}
        width={209}
        height={40}
        loading="eager"
        className="h-7 w-auto min-[360px]:h-8 sm:h-11"
      />
      <span className="sr-only">, {label}</span>
    </Link>
  );
}
