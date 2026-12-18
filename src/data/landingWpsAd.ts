/**
 * Text of the advertising page "WPS in Dubai".
 *
 * Page address: /en/wps-dubai and /ar/wps-dubai
 * Use this address in adverts (Google, Facebook, Instagram, WhatsApp).
 * It is short, has no site menu and has one action: a WhatsApp enquiry.
 * Search engines are told not to list it, so it does not compete with the
 * search page /wps-salary-processing-dubai.
 *
 * Only the text that is new for this page is here. The form labels, the list
 * of services, the late-salary days, the cost text and the questions come
 * from `src/data/landingWps.ts`, so the rules are written in one place.
 * Keep the English and the Arabic parts in step.
 */
import type { IconKey } from "@/components/Icon";

export type WpsAdCopy = {
  metaTitle: string;
  metaDescription: string;
  pageName: string;

  eyebrow: string;
  /** Small calendar leaf beside the eyebrow: top line and bottom line. The day is always 1. */
  leafTop: string;
  leafBottom: string;
  heroTitle: string;
  /** Last words of `heroTitle`, shown in gold. */
  heroMark: string;
  heroSub: string;
  heroPoints: string[];
  cta: string;
  whatsappMessage: string;

  /** Four short facts under the first screen. */
  trust: { icon: IconKey; text: string }[];

  /* Three common cases. Each opens WhatsApp with its own first message. */
  casesTitle: string;
  casesSub: string;
  cases: { icon: IconKey; title: string; text: string; message: string }[];
  caseCta: string;

  /* Late salary days */
  timelineTitle: string;
  timelineSub: string;
  dueDay: string;
  dueTitle: string;
  dueText: string;
  /** Read by screen readers for the row of day marks. */
  rulerLabel: string;

  includedTitle: string;
  includedSub: string;

  stepsTitle: string;
  stepsSub: string;
  steps: { title: string; text: string }[];

  faqTitle: string;
};

/**
 * Days of a late salary that carry a measure, from Annex 1 of MOHRE
 * Ministerial Resolution No. 340 of 2026. Day 1 is the due date.
 * The same days are in `timeline` in src/data/landingWps.ts.
 */
export const wpsKeyDays = [1, 2, 5, 11, 16, 21];

/** Questions shown on this page: positions in `faq` of src/data/landingWps.ts. */
export const wpsAdFaq = [0, 2, 3, 4, 6];

export const landingWpsAd: Record<"en" | "ar", WpsAdCopy> = {
  en: {
    metaTitle: "WPS Registration and Salary Files in Dubai",
    metaDescription:
      "WPS in Dubai for small companies: registration, the monthly salary file and help with work permit blocks. Free consultation on WhatsApp, price in writing.",
    pageName: "WPS in Dubai",

    eyebrow: "WPS registration and salary files · Dubai",
    leafTop: "Due",
    leafBottom: "every month",
    heroTitle: "WPS in Dubai, done before the 1st of every month",
    heroMark: "1st of every month",
    heroSub:
      "We register your company on WPS, prepare and check the salary file each month, and clear WPS blocks on new work permits. You get the price in writing before you pay.",
    heroPoints: [
      "Free consultation on WhatsApp",
      "Price in writing before you pay",
      "Office in Al Qusais 2, Dubai",
    ],
    cta: "Get a free WPS consultation",
    whatsappMessage:
      "Hello, I saw your WPS page. I would like a free consultation about WPS for my company in Dubai.",

    trust: [
      { icon: "shield", text: "A private company, not a government office" },
      { icon: "lock", text: "Your details open in WhatsApp. Nothing is stored here" },
      { icon: "receipt", text: "Our fee and the agent's charges sent in writing" },
      { icon: "wallet", text: "We never hold your salary money" },
    ],

    casesTitle: "Which one is your company?",
    casesSub: "Choose your case and tell us on WhatsApp.",
    cases: [
      {
        icon: "building",
        title: "New company, not on WPS yet",
        text: "We check your MOHRE and establishment files and register the company with a WPS agent before the first salaries are due.",
        message:
          "Hello, my company in Dubai is new and not on WPS yet. I would like help to register.",
      },
      {
        icon: "fileX",
        title: "New work permits are stopped",
        text: "When WPS stops your new work permits, we find the cause and prepare the steps to clear it.",
        message:
          "Hello, new work permits for my company are stopped because of WPS. I would like help to clear it.",
      },
      {
        icon: "fileText",
        title: "I want the salary file done every month",
        text: "We prepare the salary file from your confirmed salaries, check every employee ID and remind you before the 1st.",
        message: "Hello, I would like you to prepare our WPS salary file every month.",
      },
    ],
    caseCta: "Message us about this",

    timelineTitle: "What a late salary costs, day by day",
    timelineSub:
      "Salaries for each month are due on the 1st of the next month. After that, the official count starts.",
    dueDay: "Day 1",
    dueTitle: "Salaries due",
    dueText: "At least 85% of total wages must be transferred by this date to count as paid.",
    rulerLabel: "Days of the month, 1 to 21. Marked days: 1, 2, 5, 11, 16 and 21.",

    includedTitle: "What we do for you",
    includedSub:
      "We handle WPS together with your other government files, so the payroll and the files match.",

    stepsTitle: "How it works",
    stepsSub: "Three steps. You keep control of the money; we handle the files.",
    steps: [
      {
        title: "Message us on WhatsApp",
        text: "Tell us how many staff you pay and what you need. The consultation is free.",
      },
      {
        title: "Get the price in writing",
        text: "We send our service fee and the WPS agent's own charges before you decide.",
      },
      {
        title: "We set up WPS and prepare the file",
        text: "Each month you confirm the salaries and fund the payment. The file goes out before the 1st and you keep the proof.",
      },
    ],

    faqTitle: "Questions owners ask first",
  },

  ar: {
    metaTitle: "تسجيل نظام حماية الأجور (WPS) وملف الرواتب في دبي",
    metaDescription:
      "نظام حماية الأجور في دبي للشركات الصغيرة: التسجيل وملف الرواتب الشهري وحل إيقاف تصاريح العمل. استشارة مجانية عبر واتساب والسعر مكتوباً.",
    pageName: "نظام حماية الأجور في دبي",

    eyebrow: "تسجيل نظام حماية الأجور وملف الرواتب · دبي",
    leafTop: "الموعد",
    leafBottom: "كل شهر",
    heroTitle: "نظام حماية الأجور في دبي، جاهز قبل اليوم الأول من كل شهر",
    heroMark: "اليوم الأول من كل شهر",
    heroSub:
      "نسجّل شركتك في نظام حماية الأجور، ونجهّز ملف الرواتب ونراجعه كل شهر، ونحل إيقاف تصاريح العمل الجديدة. تحصل على السعر مكتوباً قبل أن تدفع.",
    heroPoints: [
      "استشارة مجانية عبر واتساب",
      "السعر مكتوباً قبل الدفع",
      "مكتبنا في القصيص 2، دبي",
    ],
    cta: "احصل على استشارة مجانية",
    whatsappMessage:
      "مرحباً، رأيت صفحة نظام حماية الأجور. أرغب في استشارة مجانية حول النظام لشركتي في دبي.",

    trust: [
      { icon: "shield", text: "شركة خاصة ولسنا جهة حكومية" },
      { icon: "lock", text: "تُفتح بياناتك في واتساب ولا يُحفظ شيء هنا" },
      { icon: "receipt", text: "نرسل رسوم خدمتنا ورسوم الوكيل مكتوبة" },
      { icon: "wallet", text: "لا نحتفظ بأموال الرواتب أبداً" },
    ],

    casesTitle: "أي حالة تشبه شركتك؟",
    casesSub: "اختر حالتك وأخبرنا عبر واتساب.",
    cases: [
      {
        icon: "building",
        title: "شركة جديدة غير مسجّلة في النظام بعد",
        text: "نراجع ملف الشركة لدى وزارة الموارد البشرية والتوطين وملف المنشأة، ونسجّل الشركة لدى وكيل لنظام حماية الأجور قبل موعد أول رواتب.",
        message:
          "مرحباً، شركتي في دبي جديدة وغير مسجّلة في نظام حماية الأجور بعد. أرغب في المساعدة في التسجيل.",
      },
      {
        icon: "fileX",
        title: "تصاريح العمل الجديدة موقوفة",
        text: "عند إيقاف تصاريح العمل الجديدة بسبب نظام حماية الأجور، نحدد السبب ونجهّز خطوات رفع الإيقاف.",
        message:
          "مرحباً، تصاريح العمل الجديدة لشركتي موقوفة بسبب نظام حماية الأجور. أرغب في المساعدة في رفع الإيقاف.",
      },
      {
        icon: "fileText",
        title: "أريد من يجهّز ملف الرواتب كل شهر",
        text: "نجهّز ملف الرواتب من الرواتب التي تؤكدها، ونراجع رقم كل موظف، ونذكّرك قبل اليوم الأول.",
        message: "مرحباً، أرغب في أن تجهّزوا ملف رواتب نظام حماية الأجور لشركتنا كل شهر.",
      },
    ],
    caseCta: "راسلنا عن هذه الحالة",

    timelineTitle: "ماذا يكلّفك تأخر الرواتب، يوماً بيوم",
    timelineSub:
      "رواتب كل شهر مستحقة في اليوم الأول من الشهر التالي. بعد ذلك يبدأ العدّ الرسمي.",
    dueDay: "اليوم 1",
    dueTitle: "موعد استحقاق الرواتب",
    dueText: "يجب تحويل 85% على الأقل من إجمالي الأجور حتى هذا التاريخ لتُعدّ الرواتب مدفوعة.",
    rulerLabel: "أيام الشهر من 1 إلى 21. الأيام المميزة: 1 و2 و5 و11 و16 و21.",

    includedTitle: "ما نقوم به لك",
    includedSub: "ننجز نظام حماية الأجور مع بقية معاملاتك الحكومية، فتتطابق الرواتب مع الملفات.",

    stepsTitle: "كيف نعمل",
    stepsSub: "ثلاث خطوات. تبقى الأموال تحت تصرفك، ونحن نتولى الملفات.",
    steps: [
      {
        title: "راسلنا عبر واتساب",
        text: "أخبرنا بعدد موظفيك وبما تحتاجه. الاستشارة مجانية.",
      },
      {
        title: "استلم السعر مكتوباً",
        text: "نرسل لك رسوم خدمتنا ورسوم وكيل نظام حماية الأجور قبل أن تقرر.",
      },
      {
        title: "نسجّل الشركة ونجهّز الملف",
        text: "كل شهر تؤكد الرواتب وتوفّر مبلغ الدفع. يُرسل الملف قبل اليوم الأول وتحتفظ بإثبات الدفع.",
      },
    ],

    faqTitle: "أسئلة يطرحها أصحاب الشركات أولاً",
  },
};
