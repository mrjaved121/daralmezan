import type { ReactNode } from "react";
import Image from "next/image";
import dubaiSkyline from "@/assets/images/dubai-skyline.webp";

/**
 * Dubai photo darkened with navy, with a white card on top. Right half of the hero.
 * The photo reaches the screen edge; on large screens the card lines up with the
 * page content, so its edge matches the header buttons above it.
 */
export default function SkylinePanel({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex items-center justify-center overflow-hidden bg-navy px-5 py-10 sm:px-8 sm:py-12 lg:justify-end lg:ps-8 lg:pe-[max(2rem,calc(100%-34rem))]">
      <Image
        src={dubaiSkyline}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        loading="eager"
        fetchPriority="high"
        className="-z-20 object-cover object-[52%_40%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-navy/55" />
      {children}
    </div>
  );
}
