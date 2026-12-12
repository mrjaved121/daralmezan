import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { href } from "@/lib/format";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export type Crumb = {
  label: string;
  /** Path without the language, e.g. "/services". */
  path: string;
};

type Props = {
  locale: Locale;
  title: string;
  sub?: string;
  /** Pages between Home and this page, then this page last. */
  crumbs: Crumb[];
  children?: ReactNode;
};

/**
 * Cream header block for inner pages: breadcrumb, the page H1 and a short line.
 * Also writes the BreadcrumbList structured data.
 */
export default async function PageHero({ locale, title, sub, crumbs, children }: Props) {
  const t = await getTranslations("Common");
  const all: Crumb[] = [{ label: t("home"), path: "/" }, ...crumbs];

  return (
    <section className="border-b-2 border-line bg-cream">
      <div className="wrap py-10 md:py-16">
        <nav aria-label={t("breadcrumb")}>
          <ol className="flex flex-wrap items-center gap-x-2 text-[15px] font-semibold text-muted">
            {all.map((crumb, index) => {
              const last = index === all.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-x-2">
                  {last ? (
                    <span aria-current="page" className="inline-flex min-h-[44px] items-center text-navy">
                      {crumb.label}
                    </span>
                  ) : (
                    <>
                      <Link
                        href={href(locale, crumb.path)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center underline underline-offset-4 hover:text-navy"
                      >
                        {crumb.label}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <h1 className="h1 mt-2 max-w-[900px]">{title}</h1>
        {sub ? <p className="lead mt-4 max-w-[720px]">{sub}</p> : null}
        {children}
      </div>

      <JsonLd
        data={breadcrumbJsonLd(
          all.map((crumb) => ({ name: crumb.label, url: absoluteUrl(locale, crumb.path) })),
        )}
      />
    </section>
  );
}
