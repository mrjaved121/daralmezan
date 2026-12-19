import { getTranslations } from "next-intl/server";
import { services } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/format";
import ContactForm from "@/components/ContactForm";

/** White card with the enquiry form. It opens WhatsApp with the details filled in. */
export default async function EnquiryCard({ locale }: { locale: Locale }) {
  const t = await getTranslations("ContactPage");

  return (
    <div id="enquiry" className="w-full max-w-lg rounded-xl border border-t-[3px] border-line border-t-blue bg-white p-5 shadow-lift sm:p-7">
      <h2 className="text-2xl">{t("formTitle")}</h2>
      <p className="mt-1.5 mb-5 text-muted">{t("formIntro")}</p>
      <ContactForm
        locale={locale}
        services={services.map((service) => pick(locale, service.titleEn, service.titleAr))}
        labels={{
          name: t("name"),
          namePlaceholder: t("namePlaceholder"),
          phone: t("phoneField"),
          phonePlaceholder: t("phonePlaceholder"),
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
  );
}
