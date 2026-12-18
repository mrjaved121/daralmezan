import Link from "next/link";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { href } from "@/lib/format";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import SkylinePanel from "@/components/SkylinePanel";

export type Crumb = {
  label: string;
  /** Path without the language, e.g. "/services". */
  path: string;
};

type Props = {
  locale: Locale;
  title: string;
  sub?: string;
  /** Small gold line above the title. */
  eyebrow?: string;
  /** Pages between Home and this page, then this page last. */
  crumbs: Crumb[];
  /**
   * White card shown on the Dubai photo beside the title, as on the home page.
   * Without it the header is a navy band of text only.
   */
  panel?: ReactNode;
  children?: ReactNode;
};

/**
 * Header for inner pages: breadcrumb, the page H1 and a short line.
 * Also writes the BreadcrumbList structured data.
 */
export default async function PageHero({
  locale,
  title,
  sub,
  eyebrow,
  crumbs,
  panel,
  children,
}: Props) {
  const t = await getTranslations("Common");
  const all: Crumb[] = [{ label: t("home"), path: "/" }, ...crumbs];

  const content = (
    <>
      <nav aria-label={t("breadcrumb")} className="mb-4">
        <ol
          className="flex flex-wrap items-center gap-x-1.5 text-sm font-semibold text-on-navy"
        >
          {all.map((crumb, index) => {
            const last = index === all.length - 1;
            return (
              <li key={crumb.path} className="flex items-center gap-x-1.5">
                {last ? (
                  <span
                    aria-current="page"
                    className="inline-flex min-h-11 items-center text-white"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <>
                    <Link
                      href={href(locale, crumb.path)}
                      className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline"
                    >
                      {crumb.label}
                    </Link>
                    <Icon
                      name="chevronDown"
                      size={14}
                      className="shrink-0 -rotate-90 rtl:rotate-90"
                    />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {eyebrow ? <p className="eyebrow eyebrow-dark mb-3">{eyebrow}</p> : null}
      <h1 className="h1">{title}</h1>
      {sub ? (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-navy">
          {sub}
        </p>
      ) : null}
      {children}
    </>
  );

  return (
    <section className={panel ? "bg-navy" : "panel-navy"}>
      {panel ? (
        <div className="grid lg:grid-cols-2">
          <div className="split-start panel-navy flex flex-col justify-center py-10 lg:py-16">
            {content}
          </div>
          <SkylinePanel>{panel}</SkylinePanel>
        </div>
      ) : (
        <div className="wrap pt-8 pb-12 lg:pt-12 lg:pb-16">{content}</div>
      )}

      <JsonLd
        data={breadcrumbJsonLd(
          all.map((crumb) => ({ name: crumb.label, url: absoluteUrl(locale, crumb.path) })),
        )}
      />
    </section>
  );
}
