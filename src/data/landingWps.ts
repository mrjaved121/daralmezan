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
  /** Last words of `heroTitle`, shown in gold. */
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
  docsSub: string;
  /** The documents the customer sends. Shown on this page and on /wps-dubai. */
  documents: { icon: IconKey; title: string; text: string }[];
  docsCta: string;
  docsNote: string;
  costTitle: string;
  costText: string;
  costListTitle: string;
  costList: string[];
  costCta: string;

  /* WPS words in plain language */
  glossaryTitle: string;
  glossarySub: string;
  glossary: { term: string; text: string }[];

  /* Who does not have to use WPS (Article 4 of Resolution 340 of 2026) */
  excludedTitle: string;
  excludedSub: string;
  excludedWorkersTitle: string;
  excludedWorkers: string[];
  excludedBusinessesTitle: string;
  excludedBusinesses: string[];
  excludedNote: string;

  /* Common mistakes (carried over from the old WPS & Payroll service page) */
  mistakesTitle: string;
  mistakesSub: string;
  mistakes: { title: string; text: string }[];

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
      "WPS salary processing in Dubai: we open your company's WPS account, give each employee a salary card and pay salaries on time. Start on WhatsApp.",
    pageName: "WPS salary processing in Dubai",

    eyebrow: "WPS salary processing · Dubai",
    heroTitle: "WPS Salary Processing in Dubai, Made Easy",
    heroMark: "Made Easy",
    heroSub:
      "We open your company's WPS account. Each employee gets a salary card. Every month, we process the salaries through WPS, on time. You only send the documents and the salary list.",
    heroTrust: [
      { icon: "check", text: "Easy steps, explained on WhatsApp" },
      { icon: "wallet", text: "Salary card for each employee" },
      { icon: "mapPin", text: "Office in Al Qusais, Dubai" },
    ],
    cta: "Start WPS on WhatsApp",
    ctaShort: "Start on WhatsApp",
    whatsappMessage:
      "Hello, I saw your WPS page. I want WPS salary processing for my company. Please tell me the next steps.",

    formTitle: "Start WPS for Your Company",
    formName: "Your name",
    formPhone: "Phone / WhatsApp",
    formStaff: "How many staff do you pay?",
    staffOptions: ["1 to 5 staff", "6 to 24 staff", "25 to 49 staff", "50 staff or more"],
    staffOther: "Not sure yet",
    needLabel: "What do you need?",
    needOptions: ["New account", "Monthly pay", "Fix a block"],
    formSubmit: "Send on WhatsApp",
    formNote: "Your details open in WhatsApp. Nothing is stored on this website.",
    msgIntro: "Hello, I am {name}. I want WPS salary processing for my company.",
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

    includedEyebrow: "Our WPS services",
    includedTitle: "Everything for WPS, in one place",
    includedText:
      "You do not need to visit a bank or learn the system. We do the WPS work for you, together with your other company files.",
    included: [
      {
        icon: "building",
        title: "WPS account for your company",
        text: "We open the WPS account for your company with an approved WPS agent.",
      },
      {
        icon: "wallet",
        title: "Salary card for each employee",
        text: "Each employee gets a salary card to receive the salary.",
      },
      {
        icon: "fileText",
        title: "Salary file every month",
        text: "We prepare the salary file (SIF) and check each employee's name and ID.",
      },
      {
        icon: "bank",
        title: "Salary payment every month",
        text: "We send the salaries through WPS, so your staff are paid on time.",
      },
      {
        icon: "clock",
        title: "Reminder before the 1st",
        text: "We remind you before the due date, so salaries are not late.",
      },
      {
        icon: "refresh",
        title: "Help when work permits are stopped",
        text: "If WPS stops your new work permits, we find the problem and help you fix it.",
      },
    ],

    stepsTitle: "How it works: 6 easy steps",
    stepsSub: "We explain every step on WhatsApp.",
    steps: [
      { icon: "chat", title: "Message us", text: "Send us a message on WhatsApp. Tell us how many employees you have." },
      { icon: "fileText", title: "Send documents", text: "Send copies of the documents in the list below." },
      { icon: "building", title: "We open your WPS account", text: "We register your company with a WPS agent." },
      { icon: "wallet", title: "Salary cards", text: "Each employee gets a salary card." },
      { icon: "users", title: "Salary list every month", text: "Each month, confirm the salaries and pay the total amount." },
      { icon: "check", title: "Staff get paid", text: "We send the salaries through WPS. Your staff receive them on their cards." },
    ],

    whoTitle: "Who this service is for",
    who: [
      "Company owners who pay staff for the first time",
      "Cleaning, contracting, transport and restaurant companies with many workers",
      "Small companies with no HR department",
      "Companies whose new work permits are stopped because of WPS",
      "Owners who want the monthly salaries done for them",
      "Companies that must now pay salaries by the 1st of the month",
    ],
    areasTitle: "Our office",
    areasText:
      "Our office is in Al Qusais, Dubai. Everything starts with a message on WhatsApp, and we tell you each next step there.",

    docsTitle: "Documents you need",
    docsSub: "Send clear copies on WhatsApp. That is all you need to start.",
    documents: [
      { icon: "landmark", title: "Company trade licence", text: "Your company's licence copy." },
      { icon: "passport", title: "Partner's passport and Emirates ID", text: "Copy of the owner or partner's passport and Emirates ID." },
      { icon: "users", title: "Employee list", text: "Names of all employees and their salaries." },
      { icon: "idCard", title: "Employee IDs", text: "Emirates ID copy of each employee." },
      { icon: "building", title: "Ejari", text: "Your registered office tenancy contract." },
      { icon: "fileText", title: "Memorandum of Association (MOA)", text: "Your company's MOA copy." },
    ],
    docsCta: "Send documents on WhatsApp",
    docsNote: "For some cases, such as an old WPS block, we may ask for more documents.",
    costTitle: "What is the price?",
    costText:
      "The price depends on how many employees you have and what you need. Send us a message on WhatsApp and we tell you the full price before you start.",
    costListTitle: "What changes the price",
    costList: [
      "Number of employees",
      "New WPS account, or monthly salaries only",
      "Number of salary cards",
      "An old block to clear",
    ],
    costCta: "Ask the price on WhatsApp",

    glossaryTitle: "WPS words, explained simply",
    glossarySub: "New to WPS? These are the words you will hear most.",
    glossary: [
      { term: "WPS", text: "Wages Protection System. The UAE system that companies use to pay salaries, so the government can see that every worker is paid on time." },
      { term: "MOHRE", text: "The Ministry of Human Resources and Emiratisation. It checks WPS payments for private companies." },
      { term: "WPS agent", text: "A bank, exchange house or financial institution approved by the UAE Central Bank. It sends the salaries for your company." },
      { term: "Salary card", text: "A card the agent gives to an employee. The salary goes to this card each month." },
      { term: "SIF file", text: "Salary Information File. The monthly list of employees, their IDs and their pay, sent to the agent." },
      { term: "Due date", text: "The 1st of each month. Salaries for last month must be paid by this day." },
      { term: "85% rule", text: "A company counts as paid on time when at least 85% of total wages reach workers by the due date." },
      { term: "Work permit block", text: "When salaries are late, MOHRE can stop new work permits for the company until it pays." },
      { term: "Ejari", text: "The official registration of your office tenancy contract in Dubai." },
      { term: "MOA", text: "Memorandum of Association. The company document that names the partners and their shares." },
    ],

    excludedTitle: "Who does not have to use WPS?",
    excludedSub: "Article 4 of Resolution 340 of 2026 lists 11 exclusions. Most companies are not in this list.",
    excludedWorkersTitle: "Workers who are excluded",
    excludedWorkers: [
      "Workers with a wage claim in court, for the amount or period of the claim",
      "Workers with a valid absconding (work abandonment) report",
      "Workers who cannot work because of an order by an authority, if the company informs MOHRE",
      "Workers on approved unpaid leave, if the company informs MOHRE",
      "Seafarers on ships, if MOHRE agrees",
      "Workers of foreign companies who are paid outside the UAE, if MOHRE and the worker agree",
      "Workers on mission work permits of up to three months",
    ],
    excludedBusinessesTitle: "Businesses that are excluded",
    excludedBusinesses: [
      "Fishing boats owned by individual UAE citizens",
      "Public taxis owned by individual UAE citizens",
      "Banks and financial institutions",
      "Places of worship",
    ],
    excludedNote:
      "Most exclusions are not automatic. The company must tell MOHRE and give proof, for example for unpaid leave. If it does not, the worker shows as unpaid. We prepare these notices for you.",

    mistakesTitle: "Common WPS mistakes we help you avoid",
    mistakesSub: "Most WPS problems start with a small change that nobody recorded.",
    mistakes: [
      { title: "Paying on the old date", text: "Some companies still pay in the middle of the month. Salaries are now due on the 1st of the next month." },
      { title: "Paying in cash", text: "MOHRE's system does not see cash or a normal bank transfer. The worker shows as unpaid." },
      { title: "Sending the file on the last day", text: "If the agent rejects the file, there is no time left, and the salary becomes late." },
      { title: "Forgetting a new worker", text: "Once the work permit is issued, the system expects a salary for the new worker." },
      { title: "Keeping a worker who left", text: "Until the work permit is cancelled, the system still expects a salary." },
      { title: "Not reporting unpaid leave", text: "The worker is excluded only when MOHRE is told, with documents." },
      { title: "Cutting too much in one month", text: "A worker who gets less than 85% of the salary counts as unpaid, unless the cut is a lawful deduction." },
    ],

    faqTitle: "Questions about WPS in Dubai",
    faq: [
      {
        question: "What documents do I need for WPS?",
        answer:
          "Company trade licence, the partner's passport and Emirates ID, a list of employees with their salaries, each employee's Emirates ID, Ejari and the Memorandum of Association (MOA). Send copies on WhatsApp.",
      },
      {
        question: "Does each employee get a salary card?",
        answer:
          "Yes. Each employee can get a salary card from the WPS agent. Every month the salary goes to the card.",
      },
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
      {
        question: "Can I pay salaries in cash?",
        answer:
          "Not for employees covered by WPS. A cash payment does not reach MOHRE's system, so the employee shows as unpaid and the company is treated as late.",
      },
      {
        question: "Must new employees be paid through WPS from the first month?",
        answer:
          "Yes. The old 30-day grace period for new employees is not in Resolution 340 of 2026, so new employees are covered from their first month.",
      },
      {
        question: "Is WPS mandatory for free zone companies?",
        answer:
          "Free zone companies follow their free zone authority's employment rules. Some free zones use WPS or their own salary system. Ask us and we check which rule applies to your company.",
      },
      {
        question: "Is WPS required for my housemaid or driver?",
        answer:
          "Under MOHRE Resolution No. 675 of 2022, WPS is required for five domestic jobs: private agricultural engineer, private messenger, home care provider, private tutor and private trainer. For other domestic workers, such as a housemaid or driver, it is optional.",
      },
      {
        question: "How fast is a work permit block lifted after I pay?",
        answer:
          "The rules say the measures continue until payment is proven. They give no number of days, so nobody can promise a date. Pay the missing salaries through WPS, report excluded workers with documents, and keep the proof ready.",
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
      "{brand} is a private business services company in Dubai. We are not MOHRE, a bank or an exchange house. The government decides on every application.",
    noteOfficial: "Official sources:",
    noteRulesLabel: "MOHRE Ministerial Resolution No. 340 of 2026",
    noteWpsLabel: "MOHRE Wages Protection System page",

    endTitle: "Ready to start WPS for your company?",
    endText: "Send us a message on WhatsApp. We reply with the next steps.",
    endCta: "Start on WhatsApp",
  },

  ar: {
    metaTitle: "معالجة رواتب نظام حماية الأجور (WPS) في دبي للشركات الصغيرة",
    metaDescription:
      "معالجة رواتب نظام حماية الأجور في دبي: نفتح حساب النظام لشركتك، ونوفر بطاقة راتب لكل موظف، ونعالج الرواتب كل شهر. خطوات سهلة. تواصل عبر واتساب.",
    pageName: "معالجة رواتب نظام حماية الأجور في دبي",

    eyebrow: "نظام حماية الأجور · دبي",
    heroTitle: "معالجة رواتب نظام حماية الأجور في دبي، بسهولة",
    heroMark: "بسهولة",
    heroSub:
      "نفتح حساب نظام حماية الأجور لشركتك. ويحصل كل موظف على بطاقة راتب. وكل شهر نعالج الرواتب عبر النظام في موعدها. عليك فقط إرسال المستندات وقائمة الرواتب.",
    heroTrust: [
      { icon: "check", text: "خطوات سهلة نشرحها عبر واتساب" },
      { icon: "wallet", text: "بطاقة راتب لكل موظف" },
      { icon: "mapPin", text: "مكتبنا في القصيص، دبي" },
    ],
    cta: "ابدأ عبر واتساب",
    ctaShort: "ابدأ عبر واتساب",
    whatsappMessage:
      "مرحباً، رأيت صفحة نظام حماية الأجور. أريد معالجة الرواتب لشركتي. أرجو إخباري بالخطوات التالية.",

    formTitle: "ابدأ نظام حماية الأجور لشركتك",
    formName: "اسمك",
    formPhone: "الهاتف / واتساب",
    formStaff: "كم عدد الموظفين لديك؟",
    staffOptions: ["من 1 إلى 5 موظفين", "من 6 إلى 24 موظفاً", "من 25 إلى 49 موظفاً", "50 موظفاً أو أكثر"],
    staffOther: "لست متأكداً بعد",
    needLabel: "ماذا تحتاج؟",
    needOptions: ["حساب جديد", "رواتب شهرية", "رفع إيقاف"],
    formSubmit: "أرسل عبر واتساب",
    formNote: "تُفتح بياناتك في واتساب. لا يُحفظ شيء على هذا الموقع.",
    msgIntro: "مرحباً، أنا {name}. أريد معالجة رواتب نظام حماية الأجور لشركتي.",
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

    includedEyebrow: "خدماتنا",
    includedTitle: "كل ما يخص نظام حماية الأجور في مكان واحد",
    includedText:
      "لا تحتاج إلى زيارة البنك أو تعلّم النظام. نتولى العمل عنك، مع بقية ملفات شركتك.",
    included: [
      { icon: "building", title: "حساب النظام لشركتك", text: "نفتح حساب نظام حماية الأجور لشركتك لدى وكيل معتمد." },
      { icon: "wallet", title: "بطاقة راتب لكل موظف", text: "يحصل كل موظف على بطاقة راتب لاستلام راتبه." },
      { icon: "fileText", title: "ملف الرواتب كل شهر", text: "نجهّز ملف الرواتب (SIF) ونراجع اسم كل موظف ورقم هويته." },
      { icon: "bank", title: "دفع الرواتب كل شهر", text: "نرسل الرواتب عبر النظام ليحصل موظفوك عليها في موعدها." },
      { icon: "clock", title: "تذكير قبل اليوم الأول", text: "نذكّرك قبل موعد الاستحقاق حتى لا تتأخر الرواتب." },
      { icon: "refresh", title: "مساعدة عند إيقاف التصاريح", text: "إذا أوقف النظام تصاريح العمل الجديدة، نحدد المشكلة ونساعدك في حلها." },
    ],

    stepsTitle: "كيف نعمل: 6 خطوات سهلة",
    stepsSub: "نشرح لك كل خطوة عبر واتساب.",
    steps: [
      { icon: "chat", title: "راسلنا", text: "أرسل لنا رسالة عبر واتساب وأخبرنا بعدد موظفيك." },
      { icon: "fileText", title: "أرسل المستندات", text: "أرسل نسخاً من المستندات في القائمة أدناه." },
      { icon: "building", title: "نفتح حساب النظام", text: "نسجّل شركتك لدى وكيل نظام حماية الأجور." },
      { icon: "wallet", title: "بطاقات الرواتب", text: "يحصل كل موظف على بطاقة راتب." },
      { icon: "users", title: "قائمة الرواتب كل شهر", text: "كل شهر، أكّد الرواتب وادفع المبلغ الإجمالي." },
      { icon: "check", title: "يستلم الموظفون رواتبهم", text: "نرسل الرواتب عبر النظام، ويستلمها موظفوك على بطاقاتهم." },
    ],

    whoTitle: "لمن هذه الخدمة",
    who: [
      "أصحاب الشركات الذين يدفعون الرواتب لأول مرة",
      "شركات التنظيف والمقاولات والنقل والمطاعم التي لديها عدد كبير من العمال",
      "الشركات الصغيرة التي لا يوجد بها قسم موارد بشرية",
      "الشركات التي أُوقفت تصاريح العمل الجديدة لديها بسبب النظام",
      "أصحاب الأعمال الذين يريدون من يتولى الرواتب الشهرية",
      "الشركات التي عليها الآن دفع الرواتب قبل اليوم الأول من الشهر",
    ],
    areasTitle: "مكتبنا",
    areasText: "مكتبنا في القصيص، دبي. يبدأ كل شيء برسالة عبر واتساب، ونخبرك هناك بكل خطوة تالية.",

    docsTitle: "المستندات المطلوبة",
    docsSub: "أرسل نسخاً واضحة عبر واتساب. هذا كل ما تحتاجه للبدء.",
    documents: [
      { icon: "landmark", title: "الرخصة التجارية للشركة", text: "نسخة من رخصة شركتك." },
      { icon: "passport", title: "جواز سفر الشريك والهوية الإماراتية", text: "نسخة من جواز سفر المالك أو الشريك وهويته الإماراتية." },
      { icon: "users", title: "قائمة الموظفين", text: "أسماء جميع الموظفين ورواتبهم." },
      { icon: "idCard", title: "هويات الموظفين", text: "نسخة من الهوية الإماراتية لكل موظف." },
      { icon: "building", title: "إيجاري", text: "عقد إيجار مكتب الشركة المسجّل." },
      { icon: "fileText", title: "عقد التأسيس (MOA)", text: "نسخة من عقد تأسيس الشركة." },
    ],
    docsCta: "أرسل المستندات عبر واتساب",
    docsNote: "في بعض الحالات، مثل إيقاف قديم، قد نطلب مستندات إضافية.",
    costTitle: "كم السعر؟",
    costText:
      "يعتمد السعر على عدد موظفيك وما تحتاجه. أرسل لنا رسالة عبر واتساب ونخبرك بالسعر الكامل قبل أن تبدأ.",
    costListTitle: "ما الذي يغيّر السعر",
    costList: [
      "عدد الموظفين",
      "حساب جديد، أو الرواتب الشهرية فقط",
      "عدد بطاقات الرواتب",
      "إيقاف قديم يجب رفعه",
    ],
    costCta: "اسأل عن السعر عبر واتساب",

    glossaryTitle: "كلمات نظام حماية الأجور بشرح بسيط",
    glossarySub: "جديد على النظام؟ هذه أكثر الكلمات التي ستسمعها.",
    glossary: [
      { term: "نظام حماية الأجور (WPS)", text: "النظام الذي تستخدمه الشركات في الإمارات لدفع الرواتب، لترى الحكومة أن كل عامل يحصل على راتبه في موعده." },
      { term: "الوزارة", text: "وزارة الموارد البشرية والتوطين. تراقب دفع الرواتب عبر النظام لشركات القطاع الخاص." },
      { term: "وكيل النظام", text: "بنك أو شركة صرافة أو مؤسسة مالية معتمدة من مصرف الإمارات المركزي. يرسل الرواتب عن شركتك." },
      { term: "بطاقة الراتب", text: "بطاقة يمنحها الوكيل للموظف، ويصل الراتب إليها كل شهر." },
      { term: "ملف SIF", text: "ملف معلومات الرواتب. قائمة شهرية بالموظفين وأرقامهم ورواتبهم تُرسل إلى الوكيل." },
      { term: "موعد الاستحقاق", text: "اليوم الأول من كل شهر. يجب دفع رواتب الشهر السابق بحلول هذا اليوم." },
      { term: "قاعدة 85%", text: "تُعد الشركة ملتزمة عندما يصل 85% على الأقل من إجمالي الأجور إلى العمال بحلول موعد الاستحقاق." },
      { term: "إيقاف التصاريح", text: "عند تأخر الرواتب، قد توقف الوزارة تصاريح العمل الجديدة للشركة حتى تدفع." },
      { term: "إيجاري", text: "التسجيل الرسمي لعقد إيجار مكتبك في دبي." },
      { term: "عقد التأسيس (MOA)", text: "مستند الشركة الذي يذكر الشركاء وحصصهم." },
    ],

    excludedTitle: "من لا يلزمه استخدام نظام حماية الأجور؟",
    excludedSub: "تذكر المادة 4 من القرار 340 لسنة 2026 أحد عشر استثناءً. ومعظم الشركات ليست ضمن هذه القائمة.",
    excludedWorkersTitle: "العمال المستثنون",
    excludedWorkers: [
      "العمال الذين لديهم دعوى أجور أمام المحكمة، عن مبلغ الدعوى أو مدتها",
      "العمال الذين لديهم بلاغ انقطاع عن العمل ساري",
      "العمال الذين لا يستطيعون العمل بأمر من جهة مختصة، إذا أبلغت الشركة الوزارة",
      "العمال في إجازة دون راتب معتمدة، إذا أبلغت الشركة الوزارة",
      "البحارة العاملون على السفن، بموافقة الوزارة",
      "عمال الشركات الأجنبية الذين يُدفع لهم خارج الدولة، بموافقة الوزارة والعامل",
      "العمال بتصاريح عمل مهمة لمدة لا تزيد على ثلاثة أشهر",
    ],
    excludedBusinessesTitle: "المنشآت المستثناة",
    excludedBusinesses: [
      "قوارب الصيد المملوكة لمواطنين أفراد",
      "سيارات الأجرة العامة المملوكة لمواطنين أفراد",
      "البنوك والمؤسسات المالية",
      "دور العبادة",
    ],
    excludedNote:
      "معظم الاستثناءات ليست تلقائية. يجب على الشركة إبلاغ الوزارة وتقديم الإثبات، مثل الإجازة دون راتب. وإلا يظهر العامل كأنه لم يستلم راتبه. نجهّز لك هذه الإشعارات.",

    mistakesTitle: "أخطاء شائعة في النظام نساعدك على تجنبها",
    mistakesSub: "تبدأ معظم مشكلات النظام من تغيير صغير لم يسجله أحد.",
    mistakes: [
      { title: "الدفع في الموعد القديم", text: "ما زالت بعض الشركات تدفع في منتصف الشهر. والرواتب مستحقة الآن في اليوم الأول من الشهر التالي." },
      { title: "الدفع نقداً", text: "نظام الوزارة لا يرى الدفع النقدي أو التحويل البنكي العادي، فيظهر العامل كأنه لم يستلم راتبه." },
      { title: "إرسال الملف في آخر يوم", text: "إذا رفض الوكيل الملف لا يبقى وقت، ويصبح الراتب متأخراً." },
      { title: "نسيان عامل جديد", text: "بعد إصدار تصريح العمل، ينتظر النظام راتباً للعامل الجديد." },
      { title: "إبقاء عامل غادر الشركة", text: "حتى يُلغى تصريح العمل، يبقى النظام ينتظر راتبه." },
      { title: "عدم الإبلاغ عن الإجازة دون راتب", text: "لا يُستثنى العامل إلا بعد إبلاغ الوزارة مع المستندات." },
      { title: "خصم مبلغ كبير في شهر واحد", text: "العامل الذي يحصل على أقل من 85% من راتبه يُعد غير مدفوع، إلا إذا كان الخصم قانونياً." },
    ],

    faqTitle: "أسئلة عن نظام حماية الأجور في دبي",
    faq: [
      {
        question: "ما المستندات المطلوبة لنظام حماية الأجور؟",
        answer:
          "الرخصة التجارية للشركة، وجواز سفر الشريك وهويته الإماراتية، وقائمة الموظفين ورواتبهم، والهوية الإماراتية لكل موظف، وإيجاري، وعقد التأسيس (MOA). أرسل النسخ عبر واتساب.",
      },
      {
        question: "هل يحصل كل موظف على بطاقة راتب؟",
        answer: "نعم. يمكن لكل موظف الحصول على بطاقة راتب من وكيل النظام، ويصل الراتب إلى البطاقة كل شهر.",
      },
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
      {
        question: "هل يمكنني دفع الرواتب نقداً؟",
        answer:
          "لا، للموظفين المشمولين بالنظام. الدفع النقدي لا يصل إلى نظام الوزارة، فيظهر الموظف كأنه لم يستلم راتبه وتُعد الشركة متأخرة.",
      },
      {
        question: "هل يجب دفع رواتب الموظفين الجدد عبر النظام من الشهر الأول؟",
        answer:
          "نعم. مهلة الثلاثين يوماً القديمة للموظفين الجدد غير موجودة في القرار 340 لسنة 2026، لذلك يشمل النظام الموظفين الجدد من شهرهم الأول.",
      },
      {
        question: "هل النظام إلزامي لشركات المناطق الحرة؟",
        answer:
          "تتبع شركات المناطق الحرة قواعد التوظيف الخاصة بسلطة منطقتها. بعض المناطق الحرة تستخدم النظام أو نظام رواتب خاصاً بها. اسألنا ونتحقق من القاعدة التي تنطبق على شركتك.",
      },
      {
        question: "هل النظام إلزامي لعاملة المنزل أو السائق؟",
        answer:
          "بموجب قرار الوزارة رقم 675 لسنة 2022، النظام إلزامي لخمس مهن من العمالة المساعدة: المهندس الزراعي الخاص، والمراسل الخاص، ومقدم الرعاية المنزلية، والمعلم الخاص، والمدرب الخاص. أما لغيرهم، مثل عاملة المنزل أو السائق، فهو اختياري.",
      },
      {
        question: "متى يُرفع إيقاف تصاريح العمل بعد الدفع؟",
        answer:
          "تقول القواعد إن الإجراءات تستمر حتى يثبت الدفع، ولا تذكر عدداً من الأيام، لذلك لا يمكن لأحد أن يعد بموعد. ادفع الرواتب المتأخرة عبر النظام، وأبلغ عن العمال المستثنين مع المستندات، واحتفظ بالإثبات.",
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
      "{brand} شركة خاصة لخدمات الأعمال في دبي. لسنا الوزارة ولا بنكاً ولا شركة صرافة. والقرار في كل طلب للجهة الحكومية.",
    noteOfficial: "مصادر رسمية:",
    noteRulesLabel: "القرار الوزاري رقم 340 لسنة 2026",
    noteWpsLabel: "صفحة نظام حماية الأجور لدى الوزارة",

    endTitle: "هل أنت جاهز لبدء نظام حماية الأجور لشركتك؟",
    endText: "أرسل لنا رسالة عبر واتساب، ونرد عليك بالخطوات التالية.",
    endCta: "ابدأ عبر واتساب",
  },
};
