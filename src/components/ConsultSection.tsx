import { getTranslations } from "next-intl/server";
import { contact } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import { brandName } from "@/lib/format";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import CheckList from "@/components/CheckList";
import ConsultForm from "@/components/ConsultForm";
import { WhatsAppIcon } from "@/components/Icon";

/**
 * "Get your free consultation" band with a form, shown before the footer on
 * every page. Hidden by globals.css on pages that already have their own form.
 */
export default async function ConsultSection({ locale }: { locale: Locale }) {
  const t = await getTranslations("Consult");
  const tc = await getTranslations("Common");
  const brand = brandName(locale);

  return (
    <section
      data-consult
      aria-labelledby="consult-section-title"
      className="border-b border-white/15 bg-navy text-white"
    >
      <div className="wrap grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <h2 id="consult-section-title" className="section-title">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-on-navy">{t("sub", { brand })}</p>
          <div className="mt-6 [&_li]:text-on-navy [&_svg]:text-green-bright">
            <CheckList items={[t("point1"), t("point2"), t("point3")]} />
          </div>
          {contact.whatsappDisplay ? (
            <p className="mt-8 text-lg font-semibold">
              {t("whatsappOnly")}{" "}
              <a
                href={buildWhatsAppLink(tc("defaultWhatsApp"), locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-green-bright underline underline-offset-4"
              >
                <WhatsAppIcon size={20} />
                <bdi dir="ltr">{contact.whatsappDisplay}</bdi>
              </a>
            </p>
          ) : null}
        </div>

        <div className="w-full max-w-lg rounded-xl bg-white p-5 text-navy shadow-2xl sm:p-7 lg:justify-self-end">
          <ConsultForm
            locale={locale}
            needs={t.raw("needs")}
            starts={t.raw("starts")}
            labels={{
              name: t("name"),
              phone: t("phone"),
              email: t("email"),
              need: t("need"),
              needOther: t("needOther"),
              start: t("start"),
              submit: t("submit"),
              note: t("note"),
              msgIntro: t.raw("msgIntro"),
              msgPhone: t.raw("msgPhone"),
              msgEmail: t.raw("msgEmail"),
              msgNeed: t.raw("msgNeed"),
              msgStart: t.raw("msgStart"),
              msgPage: t.raw("msgPage"),
              msgRef: t.raw("msgRef"),
            }}
          />
        </div>
      </div>
    </section>
  );
}
