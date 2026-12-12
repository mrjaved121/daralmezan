import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import { services } from "@/data/services";
import { routing } from "@/i18n/routing";
import { pick } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import ContactForm from "@/components/ContactForm";
import Icon, { WhatsAppIcon, type IconKey } from "@/components/Icon";
import PageHero from "@/components/PageHero";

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

function DetailRow({ icon, label, children }: { icon: IconKey; label: string; children: ReactNode }) {
  return (
    <div className="relative min-h-11 ps-[60px]">
      <dt className="font-bold text-navy">
        <span
          aria-hidden="true"
          className="absolute start-0 top-0 flex h-11 w-11 items-center justify-center rounded-[12px] border-2 border-line bg-white text-navy"
        >
          <Icon name={icon} />
        </span>
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations("ContactPage");
  const tn = await getTranslations("Nav");
  const tc = await getTranslations("Common");

  const address = pick(locale, contact.addressLine, contact.addressLineAr);
  const hours = pick(locale, contact.hours, contact.hoursAr);
  const embedUrl = contact.googleMapsUrl ? mapEmbedUrl(contact.googleMapsUrl, contact.addressLine) : "";

  return (
    <>
      <PageHero
        locale={locale}
        title={t("h1")}
        sub={t("sub")}
        crumbs={[{ label: tn("contact"), path: "/contact" }]}
      >
        <p className="mt-7">
          <a
            href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa min-h-[60px] w-full px-8 text-[20px] sm:w-auto"
          >
            <WhatsAppIcon size={26} />
            {tc("chatOnWhatsApp")}
          </a>
        </p>
      </PageHero>

      <section className="section bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Contact details. Empty values in src/config/site.ts are hidden. */}
          <div>
            <h2 className="h2">{t("detailsTitle")}</h2>
            <dl className="card card-cream mt-6 space-y-5 p-6">
              <div className="relative min-h-11 ps-[60px]">
                <dt className="font-bold text-navy">
                  <span
                    aria-hidden="true"
                    className="absolute start-0 top-0 flex h-11 w-11 items-center justify-center rounded-[12px] bg-wa text-white"
                  >
                    <WhatsAppIcon />
                  </span>
                  {t("whatsapp")}
                </dt>
                <dd>
                  <a
                    href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex min-h-[44px] items-center"
                  >
                    {t("whatsappText")}
                  </a>
                </dd>
              </div>

              {contact.phoneHref ? (
                <DetailRow icon="phone" label={t("phone")}>
                  <a
                    href={`tel:${contact.phoneHref}`}
                    className="link inline-flex min-h-[44px] items-center"
                  >
                    <bdi dir="ltr">{contact.phoneDisplay}</bdi>
                  </a>
                </DetailRow>
              ) : null}

              {contact.email ? (
                <DetailRow icon="mail" label={t("email")}>
                  <a
                    href={`mailto:${contact.email}`}
                    className="link inline-flex min-h-[44px] items-center break-all"
                  >
                    <bdi dir="ltr">{contact.email}</bdi>
                  </a>
                </DetailRow>
              ) : null}

              {address ? (
                <DetailRow icon="mapPin" label={t("address")}>
                  <span className="block">{address}</span>
                  {contact.googleMapsUrl ? (
                    <a
                      href={contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link inline-flex min-h-[44px] items-center"
                    >
                      {t("openMap")}
                    </a>
                  ) : null}
                </DetailRow>
              ) : null}

              {hours ? (
                <DetailRow icon="clock" label={t("hours")}>
                  {hours}
                </DetailRow>
              ) : null}
            </dl>

            {/* Map: only when a Google Maps link is set */}
            {embedUrl ? (
              <div className="card mt-6 overflow-hidden">
                <iframe
                  src={embedUrl}
                  title={t("mapTitle")}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[320px] w-full border-0"
                />
              </div>
            ) : null}
          </div>

          {/* Form: opens WhatsApp with the details filled in. No backend. */}
          <div>
            <h2 className="h2">{t("formTitle")}</h2>
            <p className="mt-3">{t("formIntro")}</p>
            <div className="card mt-6 p-6">
              <ContactForm
                locale={locale}
                services={services.map((service) =>
                  pick(locale, service.titleEn, service.titleAr),
                )}
                labels={{
                  name: t("name"),
                  phone: t("phoneField"),
                  service: t("service"),
                  serviceChoose: t("serviceChoose"),
                  serviceOther: t("serviceOther"),
                  message: t("message"),
                  messagePlaceholder: t("messagePlaceholder"),
                  submit: t("submit"),
                  note: t("formNote"),
                  msgIntro: t.raw("msgIntro"),
                  msgPhone: t.raw("msgPhone"),
                  msgService: t.raw("msgService"),
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
