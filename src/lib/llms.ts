/**
 * Text files for AI assistants: /llms.txt, /llms-full.txt and the Arabic
 * versions /llms-ar.txt and /llms-full-ar.txt.
 *
 * They give ChatGPT, Claude, Perplexity and similar tools one clean, short
 * description of the business and its services. Everything is built from
 * the same data as the pages (src/config/site.ts, src/data/*.ts and
 * src/messages/*.json), so the files never say something the site does not.
 *
 * You do not need to edit this file. Change the data and rebuild the site.
 */
import { contact } from "@/config/site";
import { homeFaq } from "@/data/faq";
import { landingBusinessSetup } from "@/data/landingBusinessSetup";
import { landingWps } from "@/data/landingWps";
import { glossary } from "@/data/glossary";
import { defaultSteps, serviceDetails } from "@/data/serviceDetails";
import { categories, getService, getServicesByCategory, type Service } from "@/data/services";
import type { Locale } from "@/i18n/routing";
import { brandName, formatDate, formatPrice, languagesList, pick } from "@/lib/format";
import { absoluteUrl } from "@/lib/seo";
import ar from "@/messages/ar.json";
import en from "@/messages/en.json";

const labels = {
  en: {
    summary:
      "{brand} is a private business services company in Dubai, United Arab Emirates. It helps people and companies with business setup (mainland and free zone trade licences), PRO services, visas, Emirates ID, certificate attestation, legal translation and typing. It is not a government office: it prepares applications and submits them to the government offices for the client.",
    fullTitle: "{brand}: all services in Dubai, in one file",
    facts: "Key facts",
    type: "Type of business",
    typeValue: "Private business services company (PRO services and document clearing)",
    legalName: "Legal name",
    founded: "Started in",
    location: "Location",
    locationValue: "Dubai, United Arab Emirates",
    address: "Address",
    areas: "Areas served",
    spoken: "Languages spoken",
    website: "Website",
    websiteValue: "{url} (English: /en, Arabic: /ar)",
    whatsapp: "WhatsApp",
    social: "Social media",
    phone: "Phone",
    email: "Email",
    hours: "Opening hours",
    map: "Map",
    licence: "Licence",
    start: "How to start",
    startValue: "Send a message on WhatsApp. The reply lists the documents needed and the full price.",
    fees: "Fees",
    checked: "Information last checked",
    pages: "Main pages",
    home: "Home page",
    otherLanguage: "Arabic (العربية)",
    otherSite: "The website in Arabic",
    otherFile: "This file in Arabic",
    optional: "Optional",
    fullFile: "All services in one file",
    fullFileNote: "every service with its documents, steps and questions, plus general questions and a glossary",
    shortFile: "Short version of this file",
    sitemap: "Sitemap",
    page: "Page",
    category: "Category",
    documents: "Documents needed",
    steps: "Steps",
    priceTime: "Price and time",
    questions: "Questions",
    services: "Services",
    goodToKnow: "Good to know",
    and: ", ",
    colon: ": ",
  },
  ar: {
    summary:
      "{brand} شركة خاصة لخدمات الأعمال في دبي، الإمارات العربية المتحدة. تساعد الأفراد والشركات في تأسيس الشركات (رخص البر الرئيسي والمناطق الحرة) وتعقيب المعاملات والتأشيرات والهوية الإماراتية وتصديق الشهادات والترجمة القانونية والطباعة. ليست جهة حكومية: تجهّز الطلبات وتقدّمها إلى الجهات الحكومية نيابةً عن العميل.",
    fullTitle: "{brand}: جميع الخدمات في دبي في ملف واحد",
    facts: "معلومات أساسية",
    type: "نوع النشاط",
    typeValue: "شركة خاصة لخدمات الأعمال (تعقيب وتخليص المعاملات)",
    legalName: "الاسم القانوني",
    founded: "سنة التأسيس",
    location: "الموقع",
    locationValue: "دبي، الإمارات العربية المتحدة",
    address: "العنوان",
    areas: "مناطق الخدمة",
    spoken: "اللغات التي نتحدثها",
    website: "الموقع الإلكتروني",
    websiteValue: "{url} (الإنجليزية: ‎/en، العربية: ‎/ar)",
    whatsapp: "واتساب",
    social: "وسائل التواصل الاجتماعي",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    hours: "ساعات العمل",
    map: "الخريطة",
    licence: "الرخصة",
    start: "طريقة البدء",
    startValue: "أرسل رسالة عبر واتساب. يصلك الرد بقائمة المستندات المطلوبة والسعر الكامل.",
    fees: "الرسوم",
    checked: "آخر مراجعة للمعلومات",
    pages: "الصفحات الرئيسية",
    home: "الصفحة الرئيسية",
    otherLanguage: "English (الإنجليزية)",
    otherSite: "الموقع باللغة الإنجليزية",
    otherFile: "هذا الملف باللغة الإنجليزية",
    // Kept in English: tools that read llms.txt files look for this exact heading.
    optional: "Optional",
    fullFile: "جميع الخدمات في ملف واحد",
    fullFileNote: "كل خدمة مع مستنداتها وخطواتها وأسئلتها، مع الأسئلة العامة وقائمة المصطلحات",
    shortFile: "النسخة المختصرة من هذا الملف",
    sitemap: "خريطة الموقع",
    page: "الصفحة",
    category: "الفئة",
    documents: "المستندات المطلوبة",
    steps: "الخطوات",
    priceTime: "السعر والمدة",
    questions: "أسئلة",
    services: "الخدمات",
    goodToKnow: "معلومات مفيدة",
    and: "، ",
    colon: ": ",
  },
};

/** Address of one of the text files, e.g. fileUrl("ar", true) -> ".../llms-full-ar.txt". */
function fileUrl(locale: Locale, full: boolean): string {
  return `${contact.siteUrl}/llms${full ? "-full" : ""}${locale === "ar" ? "-ar" : ""}.txt`;
}

/** Arabic names of the places served. Unknown names stay as written. */
const areaNamesAr: Record<string, string> = {
  dubai: "دبي",
  sharjah: "الشارقة",
  ajman: "عجمان",
  "abu dhabi": "أبوظبي",
  "ras al khaimah": "رأس الخيمة",
  fujairah: "الفجيرة",
  "umm al quwain": "أم القيوين",
  uae: "الإمارات",
};

function bullets(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

function numbered(items: string[]): string {
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}

/**
 * Builds one of the text files.
 * `full` adds every service in detail, the general questions and the glossary.
 */
export function buildLlms(locale: Locale, full: boolean): string {
  const l = labels[locale];
  const m = locale === "ar" ? ar : en;
  const other: Locale = locale === "ar" ? "en" : "ar";
  const brand = brandName(locale);
  const fill = (text: string) =>
    text.replaceAll("{brand}", brand).replaceAll("{languages}", languagesList(locale));
  const title = (service: Service) => pick(locale, service.titleEn, service.titleAr);
  const serviceUrl = (service: Service) => absoluteUrl(locale, `/services/${service.slug}`);

  /* ---- Key facts: only what the owner has filled in ---- */
  const areas = (contact.areasServed.length > 0 ? contact.areasServed : ["Dubai"]).map((area) =>
    locale === "ar" ? (areaNamesAr[area.toLowerCase()] ?? area) : area,
  );
  const address = pick(locale, contact.addressLine, contact.addressLineAr);
  const hours = pick(locale, contact.hours, contact.hoursAr);
  const licensedBy = pick(locale, contact.licensedBy, contact.licensedByAr);
  const licence = [
    licensedBy ? m.AboutPage.licensedBy.replace("{name}", licensedBy) : "",
    contact.licenceNumber ? m.AboutPage.licenceNo.replace("{number}", contact.licenceNumber) : "",
  ]
    .filter((part) => part !== "")
    .join(" ");

  const facts: [string, string][] = [
    [l.type, l.typeValue],
    [l.legalName, contact.legalName],
    [l.founded, contact.foundedYear],
    [l.location, l.locationValue],
    [l.address, address],
    [l.areas, areas.join(l.and)],
    [locale === "ar" ? "مناطق دبي" : "Dubai areas", m.Common.areaText],
    [l.spoken, languagesList(locale)],
    [l.website, l.websiteValue.replace("{url}", contact.siteUrl)],
    [l.whatsapp, contact.whatsappNumber ? `https://wa.me/${contact.whatsappNumber}` : ""],
    [l.social, contact.social.map((profile) => profile.url).join(l.and)],
    [l.phone, contact.phoneHref],
    [l.email, contact.email],
    [l.hours, hours],
    [l.map, contact.googleMapsUrl],
    [l.licence, licence],
    [l.start, l.startValue],
    [l.fees, m.HowPage.good1Text],
    [l.checked, contact.lastUpdated ? formatDate(locale, contact.lastUpdated) : ""],
  ];

  const out: string[] = [
    `# ${full ? fill(l.fullTitle) : brand}`,
    `> ${fill(l.summary)}`,
    `${l.facts}${l.colon.trim()}`,
    bullets(facts.filter(([, value]) => value !== "").map(([name, value]) => `${name}${l.colon}${value}`)),
  ];

  /* ---- Services ---- */
  if (full) {
    out.push(
      `## ${m.HowPage.h1}`,
      m.HowPage.intro,
      numbered([
        `${m.HowPage.step1Title}${l.colon}${m.HowPage.step1Text}`,
        `${m.HowPage.step2Title}${l.colon}${m.HowPage.step2Text}`,
        `${m.HowPage.step3Title}${l.colon}${m.HowPage.step3Text}`,
      ]),
      `${l.goodToKnow}${l.colon.trim()}`,
      bullets([
        `${m.HowPage.good1Title}${l.colon}${m.HowPage.good1Text}`,
        `${m.HowPage.good2Title}${l.colon}${m.HowPage.good2Text}`,
        `${m.HowPage.good3Title}${l.colon}${m.HowPage.good3Text}`,
        `${m.HowPage.good4Title}${l.colon}${m.HowPage.good4Text}`,
      ]),
      `## ${l.services}`,
    );

    for (const category of categories) {
      for (const service of getServicesByCategory(category.id)) {
        const detail = serviceDetails[service.slug];
        const about = detail ? pick(locale, detail.aboutEn, detail.aboutAr) : "";
        const whoFor = detail ? pick(locale, detail.whoForEn, detail.whoForAr) : [];
        const steps = detail ? pick(locale, detail.stepsEn, detail.stepsAr) : defaultSteps[locale];
        const documents = service.documentsNeeded[locale];
        const price =
          service.priceFrom !== null
            ? `${m.ServicePage.priceFrom.replace("{price}", formatPrice(service.priceFrom))} ${m.ServicePage.feesNote}`
            : m.ServicePage.priceAsk;
        const time =
          service.durationDays !== null
            ? m.ServicePage.timeAbout.replace("{days}", service.durationDays)
            : m.ServicePage.timeAsk;

        out.push(
          `### ${m.ServicePage.h1.replace("{title}", title(service))}`,
          bullets([
            `${l.page}${l.colon}${serviceUrl(service)}`,
            `${l.category}${l.colon}${pick(locale, category.titleEn, category.titleAr)}`,
          ]),
          about || pick(locale, service.shortEn, service.shortAr),
        );
        if (whoFor.length > 0) {
          out.push(`**${m.ServicePage.whoTitle.replace("{title}", title(service))}**`, bullets(whoFor));
        }
        if (documents.length > 0) {
          out.push(
            `**${l.documents}**`,
            bullets(documents),
            m.ServicePage.docsNote,
          );
        }
        out.push(`**${l.steps}**`, numbered(steps), `**${l.priceTime}**`, `${price} ${time}`);
        if (detail && detail.faqs.length > 0) {
          out.push(`**${l.questions}**`);
          for (const faq of detail.faqs) {
            out.push(
              `${pick(locale, faq.qEn, faq.qAr)}\n${fill(pick(locale, faq.aEn, faq.aAr))}`,
            );
          }
        }
      }
    }

    out.push(`## ${m.Home.faqTitle}`);
    for (const faq of homeFaq) {
      out.push(`### ${fill(pick(locale, faq.qEn, faq.qAr))}`, fill(pick(locale, faq.aEn, faq.aAr)));
    }

    out.push(
      `## ${m.HowPage.termsTitle}`,
      m.HowPage.termsIntro,
      bullets(
        glossary.map((term) => {
          const name = pick(locale, term.nameEn, term.nameAr);
          const related = term.service ? getService(term.service) : undefined;
          return (
            `**${pick(locale, term.termEn, term.termAr)}${name ? ` (${name})` : ""}**` +
            `${l.colon}${pick(locale, term.textEn, term.textAr)}` +
            (related ? ` ${m.HowPage.termsService} [${title(related)}](${serviceUrl(related)})` : "")
          );
        }),
      ),
    );
  } else {
    for (const category of categories) {
      out.push(
        `## ${pick(locale, category.titleEn, category.titleAr)}`,
        bullets(
          getServicesByCategory(category.id).map(
            (service) =>
              `[${title(service)}](${serviceUrl(service)})${l.colon}${pick(locale, service.shortEn, service.shortAr)}`,
          ),
        ),
      );
    }
  }

  /* ---- Pages, the other language and extra files ---- */
  const pageLinks: [string, string, string][] = [
    [l.home, "/", m.Meta.homeDescription],
    [m.ServicesPage.h1, "/services", m.Meta.servicesDescription],
    [
      landingBusinessSetup[locale].pageName,
      "/business-setup-uae",
      landingBusinessSetup[locale].metaDescription,
    ],
    [landingWps[locale].pageName, "/wps-salary-processing-dubai", landingWps[locale].metaDescription],
    [m.PricesPage.h1, "/prices", m.Meta.pricesDescription],
    [m.HowPage.h1, "/how-it-works", m.Meta.howDescription],
    [fill(m.AboutPage.h1), "/about", m.Meta.aboutDescription],
    [m.ContactPage.h1, "/contact", m.Meta.contactDescription],
  ];

  out.push(
    `## ${l.pages}`,
    bullets(pageLinks.map(([name, path, text]) => `[${name}](${absoluteUrl(locale, path)})${l.colon}${text}`)),
    `## ${l.otherLanguage}`,
    bullets([
      `[${l.otherSite}](${absoluteUrl(other, "/")})`,
      `[${l.otherFile}](${fileUrl(other, full)})`,
    ]),
    `## ${l.optional}`,
    bullets([
      full
        ? `[${l.shortFile}](${fileUrl(locale, false)})`
        : `[${l.fullFile}](${fileUrl(locale, true)})${l.colon}${l.fullFileNote}`,
      `[${m.Meta.privacyTitle}](${absoluteUrl(locale, "/privacy")})`,
      `[${m.Meta.termsTitle}](${absoluteUrl(locale, "/terms")})`,
      `[${l.sitemap}](${contact.siteUrl}/sitemap.xml)`,
    ]),
  );

  return `${out.join("\n\n")}\n`;
}

/** The answer sent for each text file. */
export function llmsResponse(locale: Locale, full: boolean): Response {
  return new Response(buildLlms(locale, full), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Language": locale,
    },
  });
}
