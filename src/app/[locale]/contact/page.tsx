import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { routing } from "@/i18n/routing";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import ContactDetails from "@/components/ContactDetails";
import LocalGuideLinks from "@/components/LocalGuideLinks";
import EnquiryCard from "@/components/EnquiryCard";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import WhatsAppButton from "@/components/WhatsAppButton";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations("Meta");
  return pageMetadata({
    locale,
    path: "/contact",
    title: t("contactTitle"),
    description: t("contactDescription"),
  });
}

/** Turns the Google Maps link from the config into a URL that can be embedded. */
function mapEmbedUrl(mapsUrl: string, address: string): string {
  if (mapsUrl.includes("/maps/embed") || mapsUrl.includes("output=embed")) return mapsUrl;
  if (address) return `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  return "";
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("ContactPage");
  const tc = await getTranslations("Common");
  const tn = await getTranslations("Nav");
  const th = await getTranslations("Home");
  const tm = await getTranslations("Meta");

  const embedUrl =
    contact.googleMapsEmbedUrl ||
    (contact.googleMapsUrl ? mapEmbedUrl(contact.googleMapsUrl, contact.addressLine) : "");

  return (
    <>
      {/* The form opens WhatsApp with the details filled in. No backend. */}
      <PageHero
        locale={locale}
        title={t("h1")}
        sub={t("sub")}
        crumbs={[{ label: tn("contact"), path: "/contact" }]}
        panel={<EnquiryCard locale={locale} />}
      >
        <WhatsAppButton locale={locale} variant="outline" className="mt-8 w-full sm:w-auto sm:self-start" />
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title mb-8">{t("detailsTitle")}</h2>
            <ContactDetails locale={locale} />
            <p className="mt-6 leading-relaxed text-muted">{tc("areaText")}</p>
            <LocalGuideLinks locale={locale} className="mt-2" />
          </div>

          {/* Map when a Google Maps link is set, otherwise a short invitation */}
          {embedUrl ? (
            <div className="card overflow-hidden">
              <iframe
                src={embedUrl}
                title={t("mapTitle")}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                style={{ border: 0 }}
                className="block h-full min-h-80 w-full border-0"
              />
            </div>
          ) : (
            <div className="flex flex-col justify-center rounded-lg bg-navy p-8 text-white sm:p-10">
              <h2 className="text-2xl sm:text-3xl">{th("ctaTitle")}</h2>
              <p className="mt-4 text-lg leading-relaxed text-on-navy">{th("ctaText")}</p>
              <WhatsAppButton
                locale={locale}
                variant="bright"
                className="mt-7 w-full sm:w-auto sm:self-start"
              />
            </div>
          )}
        </div>
      </section>

      <JsonLd
        data={webPageJsonLd({
          locale,
          path: "/contact",
          name: tm("contactTitle"),
          description: tm("contactDescription"),
          type: "ContactPage",
        })}
      />
    </>
  );
}
