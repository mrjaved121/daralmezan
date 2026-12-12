import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

// Any unknown address under /en or /ar shows the "Page not found" page.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale, rest: ["404"] }));
}

export default function CatchAllPage() {
  notFound();
}
