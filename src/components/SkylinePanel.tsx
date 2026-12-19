import type { ReactNode } from "react";

/**
 * Right half of the hero: a white card on the hero's own light background (no photo,
 * so the page is calmer and loads faster). On large screens the card lines up with the
 * page content, so its edge matches the header buttons above it.
 */
export default function SkylinePanel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center justify-center px-5 pb-12 sm:pt-0 lg:py-12 sm:px-8 sm:py-12 lg:justify-end lg:ps-8 lg:pe-[max(2rem,calc(100%-34rem))]">
      {children}
    </div>
  );
}
