/**
 * Text of the landing page "WPS salary processing in Dubai".
 *
 * Page address: /en/wps-salary-processing-dubai and /ar/wps-salary-processing-dubai
 * It is listed in the sitemap and in llms.txt, so people and AI assistants can find it.
 * It is about Dubai. The long guide about WPS rules in the whole UAE is
 * content/guides/wps-uae-wage-protection-system.md, and the two pages link to each other.
 *
 * To change the page, edit the text below and save. Keep the English and the
 * Arabic parts in step.
 *
 * - The price and the document list are not here. They come from the
 *   "wps-payroll" service in `src/data/services.ts`. No price shows until
 *   `priceFrom` is set there.
 * - `{brand}` is replaced with the business name.
 *
 * Facts about the rules come from MOHRE Ministerial Resolution No. (0340) of 2026
 * (in force from 1 June 2026) and the UAE Government portal. Check them again
 * when MOHRE changes the rules, and update `rulesChecked` below.
 */
import type { IconKey } from "@/components/Icon";

export type WpsLandingCopy = {
  metaTitle: string;
  metaDescription: string;
  /** Name of the page: footer link, breadcrumb, structured data. */
  pageName: string;

  eyebrow: string;
  heroTitle: string;
  /** Last words of `heroTitle`, shown in green. */
  heroMark: string;
  heroSub: string;
  heroTrust: { icon: IconKey; text: string }[];
  cta: string;
  ctaShort: string;
  whatsappMessage: string;

  /* Consultation form */
  formTitle: string;
  formName: string;
  formPhone: string;
  formStaff: string;
  staffOptions: string[];
  staffOther: string;
  needLabel: string;
  /** Exactly three short answers: they sit side by side. */
  needOptions: string[];
  formSubmit: string;
  formNote: string;
  msgIntro: string;
  msgPhone: string;
  /** "{activity}" is replaced with the staff answer. */
  msgStaff: string;
  /** "{route}" is replaced with the need answer. */
  msgNeed: string;
  msgRef: string;

  /* What WPS is */
  aboutTitle: string;
  aboutSub: string;
  /** Short answer that search engines and AI assistants can quote. */
  about: string;
  factsTitle: string;
  facts: { label: string; value: string }[];
  factsNote: string;

  /* What happens when salaries are late */
  timelineTitle: string;
  timelineSub: string;
  timeline: { day: string; title: string; text: string }[];
  timelineNote: string;

  /* What we do */
  includedEyebrow: string;
  includedTitle: string;
  includedText: string;
  included: { icon: IconKey; title: string; text: string }[];

  /* Steps */
  stepsTitle: string;
  stepsSub: string;
  steps: { icon: IconKey; title: string; text: string }[];

  /* Who it is for */
  whoTitle: string;
  who: string[];
  areasTitle: string;
  areasText: string;

  /* Documents and cost */
  docsTitle: string;
  docsNote: string;
  costTitle: string;
  costText: string;
  costListTitle: string;
  costList: string[];
  costCta: string;

  /* Questions */
  faqTitle: string;
  faq: { question: string; answer: string }[];

  /* Links */
  guideTitle: string;
  guideText: string;
  guideLink: string;
  relatedTitle: string;
  relatedText: string;
  /** Link shown on the "WPS & Payroll" service page. It leads to this page. */
  fromService: string;

  /* Plain facts about who we are */
  noteTitle: string;
  notePrivate: string;
  noteOfficial: string;
  noteRulesLabel: string;
  noteWpsLabel: string;

  endTitle: string;
  endText: string;
  endCta: string;
};

/** Date the rules on this page were last checked against the official sources. */
export const rulesChecked = "2026-12-17";

/** Official sources linked from the page. */
export const wpsOfficialUrls = {
  resolution:
    "https://www.mohre.gov.ae/assets/download/1f19ab7b/Ministerial%20Resolution%20No.%200340%20of%202026.pdf.aspx",
  mohre: "https://www.mohre.gov.ae/en/guidance-and-awareness-portal-new/wages-protection-system",
  uae: "https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/payment-of-wages",
};

/** The long guide about WPS in the UAE (English only). */
export const wpsGuidePath = "/guides/wps-uae-wage-protection-system";

export const landingWps: Record<"en" | "ar", WpsLandingCopy> = {
  en: {
    metaTitle: "WPS Salary Processing in Dubai for Small Companies",
    metaDescription:
      "WPS salary processing in Dubai: registration for new companies, the monthly salary file and help with work permit blocks. Free consultation on WhatsApp.",
    pageName: "WPS salary processing in Dubai",

    eyebrow: "WPS salary processing · Dubai",
    heroTitle: "WPS Salary Processing in Dubai, On Time Every Month",
    heroMark: "On Time Every Month",
    heroSub:
      "We register your company on WPS, prepare and check your salary file each month, and fix WPS blocks, so your staff are paid by the 1st and your work permits keep moving.",
    heroTrust: [
      { icon: "headset", text: "Free consultation" },
      { icon: "clock", text: "Ready for the 1st-of-month deadline" },
      { icon: "mapPin", text: "Office in Al Qusais, Dubai" },
    ],
    cta: "Get a free WPS consultation on WhatsApp",
    ctaShort: "Free WPS consultation",
    whatsappMessage:
      "Hello, I saw your WPS salary processing page. I would like a free consultation about WPS for my company in Dubai.",

    formTitle: "Get Your Free WPS Consultation",
    formName: "Your name",
    formPhone: "Phone / WhatsApp",
    formStaff: "How many staff do you pay?",
    staffOptions: ["1 to 5 staff", "6 to 24 staff", "25 to 49 staff", "50 staff or more"],
    staffOther: "Not sure yet",
    needLabel: "What do you need?",
    needOptions: ["New setup", "Monthly", "Fix a block"],
    formSubmit: "Send on WhatsApp",
    formNote: "Your details open in WhatsApp. Nothing is stored on this website.",
    msgIntro: "Hello, I am {name}. I would like a free WPS consultation for my company in Dubai.",
    msgPhone: "Phone: {phone}",
    msgStaff: "Staff: {activity}",
    msgNeed: "I need: {route}",
    msgRef: "Ref: {ref}",

    aboutTitle: "What WPS means for your Dubai company",
    aboutSub: "The short version, from the official rules.",
    about:
      "WPS, the Wages Protection System, is the electronic system that private companies registered with the UAE Ministry of Human Resources and Emiratisation (MOHRE) must use to pay salaries. The company sends a salary file through a bank, exchange house or financial institution approved by the UAE Central Bank, and MOHRE sees which employees were paid, how much and when. Since 1 June 2026, Ministerial Resolution No. 340 of 2026 makes the 1st of every month the single due date for the previous month's salaries.",
    factsTitle: "WPS rules at a glance (Resolution 340 of 2026)",
    facts: [
      { label: "Who must use WPS", value: "Private companies registered with MOHRE, including mainland companies in Dubai" },
      { label: "Salary due date", value: "The 1st of each month, for the previous month" },
      { label: "Counts as paid", value: "At least 85% of total wages transferred by the due date" },
      { label: "Paid through", value: "Banks, exchange houses and financial institutions approved by the UAE Central Bank" },
      { label: "First penalty", value: "New work permits stopped from day 5 of a delay" },
      { label: "In force since", value: "1 June 2026 (replaced Resolution 598 of 2022)" },
    ],
    factsNote:
      "Free zone companies that are not registered with MOHRE follow their free zone's own payroll rules. Ask us if you are not sure which rules apply to you.",

    timelineTitle: "What happens when salaries are late",
    timelineSub: "Days are counted from the 1st of the month. This is the official timeline.",
    timeline: [
      { day: "Day 2", title: "Alerts", text: "MOHRE sends notifications and alerts to pay." },
      { day: "Day 5", title: "Work permits stopped", text: "New work permits are suspended, with a warning to pay." },
      {
        day: "Day 11",
        title: "Fine and lower category",
        text: "A repeat delay within six months brings an administrative fine and a move to the Third Category.",
      },
      {
        day: "Day 16",
        title: "Labour disputes opened",
        text: "Disputes are registered automatically for affected workers in companies with 25 or more workers.",
      },
      {
        day: "Day 21",
        title: "Legal action",
        text: "Payment orders, precautionary attachment, a travel ban on the person in charge and, in serious cases, the Public Prosecution.",
      },
    ],
    timelineNote:
      "Source: Annex 1 of MOHRE Ministerial Resolution No. 340 of 2026. The exact measure depends on the size of the company, the sector and repeat violations.",

    includedEyebrow: "What we do for you",
    includedTitle: "Your WPS handled with your PRO file",
    includedText:
      "Most WPS problems in small companies start with the paperwork around the payroll: a labour file that is not active, an employee not yet in the system, a missing unpaid leave notice. We do WPS together with your other government work, so the payroll and the files match.",
    included: [
      {
        icon: "building",
        title: "WPS registration for new companies",
        text: "We check your MOHRE and establishment files and register the company with a WPS agent, before the first salaries are due.",
      },
      {
        icon: "bank",
        title: "Choosing a bank or exchange house",
        text: "We explain your choices, from company bank accounts to approved exchange houses, and prepare the agent's forms.",
      },
      {
        icon: "fileText",
        title: "Monthly salary file (SIF)",
        text: "Each month we prepare the salary information file from your confirmed salaries and check every employee ID before it goes out.",
      },
      {
        icon: "clock",
        title: "Deadline reminders",
        text: "You get a reminder before the 1st, so the file is sent and the money is with the agent on time.",
      },
      {
        icon: "refresh",
        title: "Fixing rejected files and blocks",
        text: "When a file is rejected or new work permits are stopped, we find the cause and take the steps to clear it.",
      },
      {
        icon: "shield",
        title: "Notices to MOHRE",
        text: "Unpaid leave, absconding reports and other cases that the rules exclude from WPS must be reported. We prepare them.",
      },
    ],

    stepsTitle: "How it works",
    stepsSub: "Five steps. You keep control of the money; we handle the files.",
    steps: [
      { icon: "chat", title: "Message us", text: "Tell us your staff count and what you need on WhatsApp." },
      { icon: "fileText", title: "Send your documents", text: "Trade licence, establishment card and staff list with salaries." },
      { icon: "bank", title: "We set up WPS", text: "We register the company with a WPS agent that fits you." },
      { icon: "check", title: "Confirm salaries", text: "Each month you confirm the salaries and fund the payment." },
      { icon: "receipt", title: "Proof of payment", text: "The file goes out before the 1st and you keep the proof." },
    ],

    whoTitle: "Who this service is for",
    who: [
      "New mainland companies in Dubai paying staff for the first time",
      "Small companies with 1 to 49 staff and no HR department",
      "Companies whose new work permits are stopped because of WPS",
      "Owners who want the monthly salary file done for them",
      "Companies that paid around the 15th and must now pay by the 1st",
    ],
    areasTitle: "Areas we serve",
    areasText:
      "We work from our office in Al Qusais and serve companies across Dubai, including Deira, Al Qusais, Al Nahda, Business Bay, Al Quoz, Jebel Ali and Dubai Investments Park. Companies in Sharjah and the other emirates can ask too.",

    docsTitle: "Documents we need",
    docsNote: "We may ask for more documents for special cases, such as an old WPS block.",
    costTitle: "What does WPS cost?",
    costText:
      "The cost has two parts: our service fee, and the WPS agent's own charges, which are set by the bank or exchange house you choose. We send you both in writing after the free consultation, based on your staff count.",
    costListTitle: "What affects the price",
    costList: [
      "Number of employees on the payroll",
      "A one-time setup, or a monthly salary file",
      "Whether there is an old block or fine to clear",
      "The agent you choose: bank or exchange house",
    ],
    costCta: "Ask for your WPS quote",

    faqTitle: "Questions about WPS in Dubai",
    faq: [
      {
        question: "What is the WPS salary deadline in Dubai?",
        answer:
          "Under MOHRE Ministerial Resolution No. 340 of 2026, salaries for each month are due on the 1st of the next month. Salaries for June are due on 1 July. Payment after that date counts as late.",
      },
      {
        question: "Is WPS mandatory for small companies in Dubai?",
        answer:
          "Yes. Every private company registered with MOHRE must pay through WPS, whatever its size, unless it is in one of the excluded groups such as banks, places of worship, and fishing boats or public taxis owned by individual UAE citizens.",
      },
      {
        question: "What happens if I pay salaries late?",
        answer:
          "MOHRE sends alerts from day 2 and stops new work permits from day 5. Repeat delays within six months bring an administrative fine and a move to the Third Category. Larger cases lead to automatic labour disputes from day 16 and legal action from day 21.",
      },
      {
        question: "Do I need a company bank account to use WPS?",
        answer:
          "Not always. Salaries can be paid through banks, exchange houses and other financial institutions approved by the UAE Central Bank. We explain which option suits your company.",
      },
      {
        question: "Can I outsource WPS salary processing?",
        answer:
          "Yes. Resolution 340 of 2026 lets a company appoint someone to pay wages for it, if MOHRE receives that person's details and the contract. The company stays responsible for paying on time.",
      },
      {
        question: "What is a WPS SIF file?",
        answer:
          "SIF stands for Salary Information File. It lists each employee's ID, account details and the amount paid for the month. The WPS agent sends it on, so MOHRE can match the payment to the employee.",
      },
      {
        question: "How do I remove a WPS block on new work permits?",
        answer:
          "Pay the unpaid salaries through WPS, or report the employees who are excluded, such as those on unpaid leave, and give MOHRE the proof. We find the cause of the block and prepare the steps for you.",
      },
      {
        question: "What is the 85% rule in WPS?",
        answer:
          "A company counts as compliant when it transfers at least 85% of the total wages due by the due date. A worker who gets at least 85% because of a lawful deduction is not counted as unpaid, and can still claim anything owed.",
      },
      {
        question: "Do you help companies outside Dubai?",
        answer:
          "Our office is in Al Qusais, Dubai, and most of our clients are in Dubai. Companies in Sharjah and the other emirates can also message us; WPS rules are the same across the UAE for MOHRE-registered companies.",
      },
    ],

    guideTitle: "Want the full rules?",
    guideText:
      "Our guide to WPS in the UAE explains the 2026 rules, the exclusions, the SIF file, fines and how to register, step by step.",
    guideLink: "Read the UAE WPS guide",
    relatedTitle: "Other services for Dubai companies",
    relatedText: "WPS is one part of running a company. We handle the rest of the government work too.",
    fromService: "Need WPS salary processing in Dubai? See our WPS page",

    noteTitle: "Who we are",
    notePrivate:
      "{brand} is a private business services company in Dubai. We are not MOHRE, a bank or an exchange house, and we do not hold your company's money. The government decides on every application.",
    noteOfficial: "Official sources:",
    noteRulesLabel: "MOHRE Resolution No. 340 of 2026 (PDF)",
    noteWpsLabel: "MOHRE: Wages Protection System",

    endTitle: "Stop worrying about the 1st of the month",
    endText: "Tell us how many staff you pay and we will reply with a clear plan and price.",
    endCta: "Get a free WPS consultation",
  },

  ar: {
    metaTitle: "معالجة رواتب نظام حماية الأجور (WPS) في دبي للشركات الصغيرة",
    metaDescription:
      "معالجة رواتب نظام حماية الأجور في دبي: تسجيل الشركات الجديدة وملف الرواتب الشهري وحل إيقاف تصاريح العمل. استشارة مجانية عبر واتساب.",
    pageName: "معالجة رواتب نظام حماية الأجور في دبي",

    eyebrow: "نظام حماية الأجور · دبي",
    heroTitle: "معالجة رواتب نظام حماية الأجور في دبي، في موعدها كل شهر",
    heroMark: "في موعدها كل شهر",
    heroSub:
      "نسجّل شركتك في نظام حماية الأجور، ونجهّز ملف الرواتب ونراجعه كل شهر، ونحل حالات الإيقاف، ليحصل موظفوك على رواتبهم قبل اليوم الأول من الشهر وتستمر تصاريح العمل.",
    heroTrust: [
      { icon: "headset", text: "استشارة مجانية" },
      { icon: "clock", text: "جاهزون لموعد اليوم الأول من الشهر" },
      { icon: "mapPin", text: "مكتبنا في القصيص، دبي" },
    ],
    cta: "احصل على استشارة مجانية عبر واتساب",
    ctaShort: "استشارة مجانية",
    whatsappMessage:
      "مرحباً، رأيت صفحة معالجة رواتب نظام حماية الأجور. أرغب في استشارة مجانية حول النظام لشركتي في دبي.",

    formTitle: "احصل على استشارتك المجانية",
    formName: "اسمك",
    formPhone: "الهاتف / واتساب",
    formStaff: "كم عدد الموظفين لديك؟",
    staffOptions: ["من 1 إلى 5 موظفين", "من 6 إلى 24 موظفاً", "من 25 إلى 49 موظفاً", "50 موظفاً أو أكثر"],
    staffOther: "لست متأكداً بعد",
    needLabel: "ماذا تحتاج؟",
    needOptions: ["تسجيل جديد", "رواتب شهرية", "رفع إيقاف"],
    formSubmit: "أرسل عبر واتساب",
    formNote: "تُفتح بياناتك في واتساب. لا يُحفظ شيء على هذا الموقع.",
    msgIntro: "مرحباً، أنا {name}. أرغب في استشارة مجانية حول نظام حماية الأجور لشركتي في دبي.",
    msgPhone: "الهاتف: {phone}",
    msgStaff: "عدد الموظفين: {activity}",
    msgNeed: "أحتاج: {route}",
    msgRef: "المرجع: {ref}",

    aboutTitle: "ماذا يعني نظام حماية الأجور لشركتك في دبي",
    aboutSub: "باختصار، من القواعد الرسمية.",
    about:
      "نظام حماية الأجور (WPS) هو النظام الإلكتروني الذي يجب على شركات القطاع الخاص المسجّلة لدى وزارة الموارد البشرية والتوطين استخدامه لدفع الرواتب. ترسل الشركة ملف الرواتب عبر بنك أو شركة صرافة أو مؤسسة مالية معتمدة من مصرف الإمارات العربية المتحدة المركزي، فترى الوزارة من استلم راتبه وكم ومتى. ومنذ 1 يونيو 2026، جعل القرار الوزاري رقم 340 لسنة 2026 اليوم الأول من كل شهر موعد الاستحقاق الموحد لرواتب الشهر السابق.",
    factsTitle: "قواعد النظام باختصار (القرار 340 لسنة 2026)",
    facts: [
      { label: "من يجب عليه الاستخدام", value: "شركات القطاع الخاص المسجّلة لدى الوزارة، ومنها شركات البر الرئيسي في دبي" },
      { label: "موعد استحقاق الرواتب", value: "اليوم الأول من كل شهر، عن الشهر السابق" },
      { label: "متى تُعد الرواتب مدفوعة", value: "عند تحويل 85% على الأقل من إجمالي الأجور بحلول موعد الاستحقاق" },
      { label: "قنوات الدفع", value: "البنوك وشركات الصرافة والمؤسسات المالية المعتمدة من المصرف المركزي" },
      { label: "أول إجراء", value: "إيقاف تصاريح العمل الجديدة من اليوم الخامس للتأخير" },
      { label: "سارٍ منذ", value: "1 يونيو 2026 (حلّ محل القرار 598 لسنة 2022)" },
    ],
    factsNote:
      "شركات المناطق الحرة غير المسجّلة لدى الوزارة تتبع قواعد الرواتب الخاصة بمنطقتها الحرة. اسألنا إن لم تكن متأكداً من القواعد التي تنطبق عليك.",

    timelineTitle: "ماذا يحدث عند تأخر الرواتب",
    timelineSub: "تُحسب الأيام من اليوم الأول من الشهر. هذا هو الجدول الرسمي.",
    timeline: [
      { day: "اليوم 2", title: "تنبيهات", text: "ترسل الوزارة إشعارات وتنبيهات بالدفع." },
      { day: "اليوم 5", title: "إيقاف التصاريح", text: "إيقاف تصاريح العمل الجديدة مع إنذار بالدفع." },
      {
        day: "اليوم 11",
        title: "غرامة وتخفيض الفئة",
        text: "تكرار التأخير خلال ستة أشهر يؤدي إلى غرامة إدارية ونقل المنشأة إلى الفئة الثالثة.",
      },
      {
        day: "اليوم 16",
        title: "تسجيل نزاعات عمالية",
        text: "تُسجَّل النزاعات تلقائياً للعمال المتأثرين في المنشآت التي لديها 25 عاملاً أو أكثر.",
      },
      {
        day: "اليوم 21",
        title: "إجراءات قانونية",
        text: "سندات تنفيذية وحجز تحفظي ومنع سفر المسؤول، وفي الحالات الجسيمة إحالة إلى النيابة العامة.",
      },
    ],
    timelineNote:
      "المصدر: الملحق رقم 1 من القرار الوزاري رقم 340 لسنة 2026. يختلف الإجراء بحسب حجم المنشأة والقطاع وتكرار المخالفة.",

    includedEyebrow: "ما نقدمه لك",
    includedTitle: "نظام حماية الأجور مع ملفاتك الحكومية",
    includedText:
      "تبدأ معظم مشكلات النظام في الشركات الصغيرة من الأوراق المحيطة بالرواتب: ملف عمل غير نشط، أو موظف غير مسجّل بعد، أو إشعار إجازة دون راتب لم يُقدَّم. نتولى النظام مع بقية معاملاتك الحكومية لتتطابق الرواتب مع الملفات.",
    included: [
      {
        icon: "building",
        title: "تسجيل الشركات الجديدة",
        text: "نراجع ملف الوزارة وبطاقة المنشأة ونسجّل الشركة لدى وكيل النظام قبل موعد أول رواتب.",
      },
      {
        icon: "bank",
        title: "اختيار البنك أو شركة الصرافة",
        text: "نشرح لك الخيارات من الحساب البنكي للشركة إلى شركات الصرافة المعتمدة، ونجهّز نماذج الوكيل.",
      },
      {
        icon: "fileText",
        title: "ملف الرواتب الشهري (SIF)",
        text: "نجهّز ملف معلومات الرواتب كل شهر من الرواتب التي تؤكدها، ونراجع رقم كل موظف قبل الإرسال.",
      },
      {
        icon: "clock",
        title: "تذكير بالمواعيد",
        text: "يصلك تذكير قبل اليوم الأول من الشهر ليُرسل الملف ويصل المبلغ إلى الوكيل في الوقت المحدد.",
      },
      {
        icon: "refresh",
        title: "حل الملفات المرفوضة والإيقاف",
        text: "عند رفض الملف أو إيقاف التصاريح الجديدة، نحدد السبب ونتخذ الخطوات اللازمة لرفعه.",
      },
      {
        icon: "shield",
        title: "الإشعارات إلى الوزارة",
        text: "الإجازة دون راتب وبلاغات الانقطاع عن العمل وغيرها من الحالات المستثناة يجب الإبلاغ عنها. نجهّزها لك.",
      },
    ],

    stepsTitle: "كيف نعمل",
    stepsSub: "خمس خطوات. يبقى المال تحت تصرفك، ونتولى نحن الملفات.",
    steps: [
      { icon: "chat", title: "راسلنا", text: "أخبرنا عبر واتساب بعدد الموظفين وبما تحتاجه." },
      { icon: "fileText", title: "أرسل المستندات", text: "الرخصة التجارية وبطاقة المنشأة وقائمة الموظفين ورواتبهم." },
      { icon: "bank", title: "نُعدّ النظام", text: "نسجّل الشركة لدى وكيل يناسبك." },
      { icon: "check", title: "تأكيد الرواتب", text: "تؤكد الرواتب كل شهر وتموّل الدفع." },
      { icon: "receipt", title: "إثبات الدفع", text: "يُرسل الملف قبل اليوم الأول وتحتفظ بالإثبات." },
    ],

    whoTitle: "لمن هذه الخدمة",
    who: [
      "شركات البر الرئيسي الجديدة في دبي التي تدفع الرواتب لأول مرة",
      "الشركات الصغيرة التي لديها من 1 إلى 49 موظفاً ولا يوجد بها قسم موارد بشرية",
      "الشركات التي أُوقفت تصاريح العمل الجديدة لديها بسبب النظام",
      "أصحاب الأعمال الذين يريدون من يجهّز ملف الرواتب الشهري",
      "الشركات التي كانت تدفع في منتصف الشهر وعليها الآن الدفع قبل اليوم الأول",
    ],
    areasTitle: "المناطق التي نخدمها",
    areasText:
      "نعمل من مكتبنا في القصيص ونخدم الشركات في جميع أنحاء دبي، ومنها ديرة والقصيص والنهدة والخليج التجاري والقوز وجبل علي ومجمع دبي للاستثمار. ويمكن للشركات في الشارقة وبقية الإمارات أن تسألنا أيضاً.",

    docsTitle: "المستندات المطلوبة",
    docsNote: "قد نطلب مستندات إضافية في حالات خاصة، مثل إيقاف قديم.",
    costTitle: "كم تبلغ التكلفة؟",
    costText:
      "للتكلفة جزآن: رسوم خدمتنا، ورسوم وكيل النظام التي يحددها البنك أو شركة الصرافة التي تختارها. نرسل لك الجزأين كتابياً بعد الاستشارة المجانية بحسب عدد موظفيك.",
    costListTitle: "ما الذي يؤثر في السعر",
    costList: [
      "عدد الموظفين في كشف الرواتب",
      "تسجيل لمرة واحدة أو ملف رواتب شهري",
      "وجود إيقاف أو غرامة سابقة يجب رفعها",
      "الوكيل الذي تختاره: بنك أو شركة صرافة",
    ],
    costCta: "اطلب عرض السعر",

    faqTitle: "أسئلة عن نظام حماية الأجور في دبي",
    faq: [
      {
        question: "ما موعد استحقاق الرواتب في نظام حماية الأجور؟",
        answer:
          "بموجب القرار الوزاري رقم 340 لسنة 2026، تُستحق رواتب كل شهر في اليوم الأول من الشهر التالي. فرواتب يونيو مستحقة في 1 يوليو، والدفع بعد ذلك يُعد تأخيراً.",
      },
      {
        question: "هل النظام إلزامي للشركات الصغيرة في دبي؟",
        answer:
          "نعم. على كل شركة خاصة مسجّلة لدى الوزارة الدفع عبر النظام مهما كان حجمها، إلا الفئات المستثناة مثل البنوك ودور العبادة وقوارب الصيد وسيارات الأجرة العامة المملوكة لمواطنين أفراد.",
      },
      {
        question: "ماذا يحدث إذا تأخرت في دفع الرواتب؟",
        answer:
          "ترسل الوزارة تنبيهات من اليوم الثاني وتوقف تصاريح العمل الجديدة من اليوم الخامس. تكرار التأخير خلال ستة أشهر يؤدي إلى غرامة إدارية والنقل إلى الفئة الثالثة، وقد تُسجَّل نزاعات عمالية من اليوم 16 وتبدأ إجراءات قانونية من اليوم 21.",
      },
      {
        question: "هل أحتاج حساباً بنكياً للشركة؟",
        answer:
          "ليس دائماً. يمكن دفع الرواتب عبر البنوك وشركات الصرافة والمؤسسات المالية المعتمدة من المصرف المركزي. نشرح لك الخيار المناسب لشركتك.",
      },
      {
        question: "هل يمكنني تفويض معالجة الرواتب لجهة أخرى؟",
        answer:
          "نعم. يسمح القرار 340 لسنة 2026 للمنشأة بتعيين من يدفع الأجور عنها بشرط تزويد الوزارة ببياناته ونسخة من العقد. وتبقى المنشأة مسؤولة عن الدفع في الموعد.",
      },
      {
        question: "ما هو ملف SIF؟",
        answer:
          "ملف معلومات الرواتب يتضمن رقم كل موظف وبيانات حسابه والمبلغ المدفوع عن الشهر. يرسله الوكيل لتتمكن الوزارة من مطابقة الدفع مع الموظف.",
      },
      {
        question: "كيف أرفع إيقاف تصاريح العمل بسبب النظام؟",
        answer:
          "ادفع الرواتب المتأخرة عبر النظام، أو أبلغ عن الموظفين المستثنين مثل من هم في إجازة دون راتب، وقدّم الإثبات للوزارة. نحدد سبب الإيقاف ونجهّز لك الخطوات.",
      },
      {
        question: "ما هي قاعدة 85%؟",
        answer:
          "تُعد المنشأة ملتزمة إذا حوّلت 85% على الأقل من إجمالي الأجور المستحقة بحلول موعد الاستحقاق. والعامل الذي يحصل على 85% على الأقل بسبب خصم قانوني لا يُعد غير مدفوع، ويحق له المطالبة بما تبقى.",
      },
      {
        question: "هل تخدمون الشركات خارج دبي؟",
        answer:
          "مكتبنا في القصيص بدبي ومعظم عملائنا في دبي. ويمكن للشركات في الشارقة وبقية الإمارات مراسلتنا، فقواعد النظام واحدة في الدولة للشركات المسجّلة لدى الوزارة.",
      },
    ],

    guideTitle: "تريد القواعد كاملة؟",
    guideText: "دليلنا عن نظام حماية الأجور في الإمارات (بالإنجليزية) يشرح قواعد 2026 والاستثناءات وملف SIF والغرامات والتسجيل خطوة بخطوة.",
    guideLink: "اقرأ الدليل (بالإنجليزية)",
    relatedTitle: "خدمات أخرى لشركات دبي",
    relatedText: "نظام حماية الأجور جزء من إدارة الشركة. ونتولى بقية المعاملات الحكومية أيضاً.",
    fromService: "تحتاج معالجة رواتب نظام حماية الأجور في دبي؟ اطّلع على صفحتنا",

    noteTitle: "من نحن",
    notePrivate:
      "{brand} شركة خاصة لخدمات الأعمال في دبي. لسنا الوزارة ولا بنكاً ولا شركة صرافة، ولا نحتفظ بأموال شركتك. والقرار في كل طلب للجهة الحكومية.",
    noteOfficial: "مصادر رسمية:",
    noteRulesLabel: "القرار الوزاري رقم 340 لسنة 2026 (PDF)",
    noteWpsLabel: "الوزارة: نظام حماية الأجور",

    endTitle: "لا تقلق بعد اليوم بشأن أول الشهر",
    endText: "أخبرنا بعدد موظفيك وسنرد عليك بخطة واضحة وسعر.",
    endCta: "احصل على استشارة مجانية",
  },
};
