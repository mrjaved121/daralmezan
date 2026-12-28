/**
 * The list of services shown on the website.
 *
 * To change a service: edit its text below and save.
 * To add a service: copy one block, give it a new `slug`, and edit the text.
 * To remove a service: delete its block.
 *
 * - `priceFrom`: our starting fee in AED (a number), or null to hide the badge.
 * - `durationDays`: e.g. "3–5", or null to hide the badge.
 * - `featured`: true shows the service in "Popular services" on the home page.
 *
 * The longer text on each service page (what it is, steps, questions) is in
 * `src/data/serviceDetails.ts`. It is optional. A service works without it.
 */

export type CategoryId = "company" | "visa" | "documents" | "support";

export type IconName =
  | "building"
  | "briefcase"
  | "landmark"
  | "percent"
  | "calculator"
  | "passport"
  | "users"
  | "star"
  | "refresh"
  | "idCard"
  | "shield"
  | "fileText"
  | "languages"
  | "certificate"
  | "scale"
  | "wallet"
  | "bank"
  | "trademark"
  | "fileX";

export type Category = {
  id: CategoryId;
  titleEn: string;
  titleAr: string;
  introEn: string;
  introAr: string;
};

export type Service = {
  slug: string;
  category: CategoryId;
  titleEn: string;
  titleAr: string;
  shortEn: string;
  shortAr: string;
  icon: IconName;
  /** Our fee starts from this amount in AED. null hides the price badge. */
  priceFrom: number | null;
  /** Usual time in working days, e.g. "3–5". null hides the time badge. */
  durationDays: string | null;
  documentsNeeded: { en: string[]; ar: string[] };
  featured: boolean;
  whatsappMessageEn: string;
  whatsappMessageAr: string;
};

export const categories: Category[] = [
  {
    id: "company",
    titleEn: "Company Services",
    titleAr: "خدمات الشركات",
    introEn: "Open your company and keep it in good order.",
    introAr: "أسّس شركتك وحافظ على أوراقها سليمة.",
  },
  {
    id: "visa",
    titleEn: "Visa & Immigration",
    titleAr: "التأشيرات والإقامة",
    introEn: "Visas, Emirates ID and medical tests for you, your staff and your family.",
    introAr: "التأشيرات والهوية الإماراتية والفحص الطبي لك ولموظفيك ولعائلتك.",
  },
  {
    id: "documents",
    titleEn: "Documents",
    titleAr: "المستندات",
    introEn: "Typing, translation, attestation and notary work.",
    introAr: "الطباعة والترجمة والتصديق ومعاملات الكاتب العدل.",
  },
  {
    id: "support",
    titleEn: "Business Support",
    titleAr: "دعم الأعمال",
    introEn: "Help with salaries, bank accounts, trademarks and closing a company.",
    introAr: "مساعدة في الرواتب والحسابات البنكية والعلامات التجارية وإغلاق الشركات.",
  },
];

export const services: Service[] = [
  /* ---------------------------------------------------------------------
   * 1. Company Services
   * ------------------------------------------------------------------ */
  {
    slug: "pro-services",
    category: "company",
    titleEn: "PRO Services & Government Approvals",
    titleAr: "تعقيب المعاملات الحكومية",
    shortEn: "We do your government paperwork, so you do not have to stand in line.",
    shortAr: "ننجز معاملاتك الحكومية بدلاً منك، فلا تحتاج إلى الانتظار في الطوابير.",
    icon: "briefcase",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence copy",
        "Establishment card copy",
        "Passport and Emirates ID copy of the owner or manager",
        "Details of the work you need done",
      ],
      ar: [
        "صورة الرخصة التجارية",
        "صورة بطاقة المنشأة",
        "صورة جواز السفر والهوية الإماراتية للمالك أو المدير",
        "تفاصيل المعاملة المطلوبة",
      ],
    },
    featured: true,
    whatsappMessageEn:
      "Hello, I need PRO services for my company. Please send me the price and the documents needed. My business type and number of staff:",
    whatsappMessageAr:
      "مرحباً، أحتاج خدمات تعقيب المعاملات لشركتي. أرجو إرسال السعر والمستندات المطلوبة. نوع نشاطي وعدد الموظفين:",
  },
  {
    slug: "business-setup",
    category: "company",
    titleEn: "Business Setup",
    titleAr: "تأسيس الشركات",
    shortEn: "Set up a mainland or free zone company in Dubai. Start with a free consultation and get clear next steps.",
    shortAr: "أسّس شركتك في البر الرئيسي أو المنطقة الحرة في دبي. ابدأ باستشارة مجانية واحصل على خطوات واضحة.",
    icon: "building",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time, e.g. "3–7"
    documentsNeeded: {
      en: [
        "Passport copy of each owner",
        "UAE visa or entry stamp copy (if you have one)",
        "Emirates ID copy (if you have one)",
        "Passport-size photo",
        "Two or three ideas for the company name",
        "A short note on what the business will do",
      ],
      ar: [
        "صورة جواز السفر لكل شريك",
        "صورة التأشيرة أو ختم الدخول (إن وُجد)",
        "صورة الهوية الإماراتية (إن وُجدت)",
        "صورة شخصية",
        "اسمان أو ثلاثة أسماء مقترحة للشركة",
        "وصف قصير لنشاط الشركة",
      ],
    },
    featured: true,
    whatsappMessageEn:
      "Hello, I would like a free business setup consultation in Dubai. My planned business activity is:",
    whatsappMessageAr: "مرحباً، أرغب في استشارة مجانية لتأسيس شركة في دبي. نشاطي التجاري المقترح هو:",
  },
  {
    slug: "trade-license-renewal",
    category: "company",
    titleEn: "Trade License Renewal",
    titleAr: "تجديد الرخصة التجارية",
    shortEn: "We renew your Dubai trade licence and prepare the papers it needs.",
    shortAr: "نجدّد رخصتك التجارية في دبي ونجهّز المستندات المطلوبة.",
    icon: "refresh",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence copy",
        "Tenancy contract and Ejari certificate",
        "Passport and Emirates ID copy of the owner or partners",
        "Approval from another authority (if your activity needs one)",
      ],
      ar: [
        "صورة الرخصة التجارية",
        "عقد الإيجار وشهادة إيجاري",
        "صورة جواز السفر والهوية الإماراتية للمالك أو الشركاء",
        "موافقة جهة أخرى (إذا كان نشاطك يحتاج إليها)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need to renew my trade licence in Dubai. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج إلى تجديد رخصتي التجارية في دبي. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "company-amendments",
    category: "company",
    titleEn: "Company Changes & License Amendments",
    titleAr: "تعديل الرخصة وبيانات الشركة",
    shortEn: "Change your trade name, activity, partners, manager or address.",
    shortAr: "تغيير الاسم التجاري أو النشاط أو الشركاء أو المدير أو العنوان.",
    icon: "fileText",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence copy",
        "Memorandum of association (if the company has one)",
        "Passport and Emirates ID copies of the partners and the manager",
        "Ejari certificate of the new place (for a change of address)",
      ],
      ar: [
        "صورة الرخصة التجارية",
        "عقد التأسيس (إن وُجد)",
        "صور جوازات السفر والهوية الإماراتية للشركاء والمدير",
        "شهادة إيجاري للمقر الجديد (عند تغيير العنوان)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I want to make a change in my company licence. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أريد تعديل رخصة شركتي. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "ejari-registration",
    category: "company",
    titleEn: "Ejari Registration",
    titleAr: "تسجيل إيجاري",
    shortEn: "Register, renew or cancel the Ejari of your home, shop or office.",
    shortAr: "تسجيل عقد إيجاري لمنزلك أو محلك أو مكتبك أو تجديده أو إلغاؤه.",
    icon: "certificate",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Signed tenancy contract",
        "Emirates ID copy of the tenant",
        "Trade licence copy (for a company)",
        "Power of attorney (if someone else applies for you)",
      ],
      ar: [
        "عقد الإيجار الموقّع",
        "صورة الهوية الإماراتية للمستأجر",
        "صورة الرخصة التجارية (للشركات)",
        "وكالة قانونية (إذا قدّم الطلب شخص آخر عنك)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need Ejari registration in Dubai. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج إلى تسجيل إيجاري في دبي. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "municipality-services",
    category: "company",
    titleEn: "Municipality Services",
    titleAr: "خدمات البلدية",
    shortEn: "Permits, approvals and Ejari paperwork for your shop, office or warehouse.",
    shortAr: "التصاريح والموافقات ومعاملات إيجاري لمحلك أو مكتبك أو مستودعك.",
    icon: "landmark",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence copy",
        "Tenancy contract or title deed",
        "Emirates ID copy of the owner or tenant",
        "Floor plan or location map of the place (if asked)",
      ],
      ar: [
        "صورة الرخصة التجارية",
        "عقد الإيجار أو سند الملكية",
        "صورة الهوية الإماراتية للمالك أو المستأجر",
        "مخطط المكان أو خريطة الموقع (عند الطلب)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need help with a municipality permit or Ejari. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج مساعدة في تصريح من البلدية أو معاملة إيجاري. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "vat-corporate-tax",
    category: "company",
    titleEn: "VAT & Corporate Tax",
    titleAr: "ضريبة القيمة المضافة وضريبة الشركات",
    shortEn: "Tax registration and returns, filed correctly and on time.",
    shortAr: "التسجيل الضريبي وتقديم الإقرارات بشكل صحيح وفي موعدها.",
    icon: "percent",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence copy",
        "Passport and Emirates ID copy of the owner",
        "Company address and contact details",
        "Company bank account details",
        "Sales and expense figures",
      ],
      ar: [
        "صورة الرخصة التجارية",
        "صورة جواز السفر والهوية الإماراتية للمالك",
        "عنوان الشركة وبيانات الاتصال",
        "بيانات الحساب البنكي للشركة",
        "أرقام المبيعات والمصروفات",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need help with VAT or corporate tax. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج مساعدة في ضريبة القيمة المضافة أو ضريبة الشركات. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "accounts-auditing",
    category: "company",
    titleEn: "Accounts & Auditing",
    titleAr: "المحاسبة والتدقيق",
    shortEn: "Clean books, monthly reports and audit reports for your licence renewal or bank.",
    shortAr: "دفاتر منظمة وتقارير شهرية وتقارير تدقيق لتجديد رخصتك أو للبنك.",
    icon: "calculator",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence copy",
        "Bank statements for the period",
        "Sales and purchase invoices",
        "Expense receipts",
        "Last year's financial report (if you have one)",
      ],
      ar: [
        "صورة الرخصة التجارية",
        "كشوف الحساب البنكي للفترة المطلوبة",
        "فواتير المبيعات والمشتريات",
        "إيصالات المصروفات",
        "التقرير المالي للسنة الماضية (إن وُجد)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need accounting or audit services. Please send me the price and the documents needed.",
    whatsappMessageAr: "مرحباً، أحتاج خدمات محاسبة أو تدقيق. أرجو إرسال السعر والمستندات المطلوبة.",
  },

  /* ---------------------------------------------------------------------
   * 2. Visa & Immigration
   * ------------------------------------------------------------------ */
  {
    slug: "employment-visa",
    category: "visa",
    titleEn: "Employment Visa",
    titleAr: "تأشيرة العمل",
    shortEn: "Work visas for your staff, from the job offer to the residence stamp.",
    shortAr: "تأشيرات العمل لموظفيك، من عرض العمل حتى صدور الإقامة.",
    icon: "passport",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport copy of the employee (valid for at least 6 months)",
        "Passport-size photo with a white background",
        "Company trade licence and establishment card copies",
        "Signed job offer",
        "Attested degree or certificate (for some jobs)",
      ],
      ar: [
        "صورة جواز سفر الموظف (ساري لمدة 6 أشهر على الأقل)",
        "صورة شخصية بخلفية بيضاء",
        "صورة الرخصة التجارية وبطاقة المنشأة",
        "عرض العمل موقّعاً",
        "الشهادة الدراسية مصدّقة (لبعض المهن)",
      ],
    },
    featured: true,
    whatsappMessageEn:
      "Hello, I need work visas for my staff. Please send me the price and the documents needed. Number of workers and their job titles:",
    whatsappMessageAr:
      "مرحباً، أحتاج تأشيرات عمل لموظفيّ. أرجو إرسال السعر والمستندات المطلوبة. عدد العمال ومسمياتهم الوظيفية:",
  },
  {
    slug: "family-visa",
    category: "visa",
    titleEn: "Family Visa",
    titleAr: "تأشيرة العائلة",
    shortEn: "Bring your wife, husband, children or parents to live with you in the UAE.",
    shortAr: "أحضر زوجتك أو زوجك أو أبناءك أو والديك للعيش معك في الإمارات.",
    icon: "users",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Sponsor's passport, visa and Emirates ID copies",
        "Passport copy and photo of each family member",
        "Attested marriage certificate (for a wife or husband)",
        "Attested birth certificate (for children)",
        "Salary certificate or work contract",
        "Registered tenancy contract (Ejari)",
      ],
      ar: [
        "صورة جواز السفر والتأشيرة والهوية الإماراتية للكفيل",
        "صورة جواز السفر وصورة شخصية لكل فرد من العائلة",
        "عقد الزواج مصدّقاً (للزوجة أو الزوج)",
        "شهادة الميلاد مصدّقة (للأبناء)",
        "شهادة الراتب أو عقد العمل",
        "عقد الإيجار المسجّل (إيجاري)",
      ],
    },
    featured: true,
    whatsappMessageEn:
      "Hello, I need a family visa. Please send me the price and the documents needed.",
    whatsappMessageAr: "مرحباً، أحتاج تأشيرة عائلة. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "investor-partner-visa",
    category: "visa",
    titleEn: "Investor & Partner Visa",
    titleAr: "تأشيرة المستثمر والشريك",
    shortEn: "Residence visa for owners and partners of a company in Dubai.",
    shortAr: "تأشيرة إقامة لأصحاب الشركات والشركاء في دبي.",
    icon: "briefcase",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport copy",
        "Passport-size photo with white background",
        "Trade licence copy",
        "Memorandum of association or partnership papers",
      ],
      ar: [
        "صورة جواز السفر",
        "صورة شخصية بخلفية بيضاء",
        "صورة الرخصة التجارية",
        "عقد التأسيس أو أوراق الشراكة",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need an investor or partner visa in Dubai. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج إلى تأشيرة مستثمر أو شريك في دبي. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "golden-visa",
    category: "visa",
    titleEn: "Golden Visa",
    titleAr: "الإقامة الذهبية",
    shortEn: "A long-term UAE visa for investors, skilled professionals and top students.",
    shortAr: "إقامة طويلة الأمد في الإمارات للمستثمرين وأصحاب المهارات والطلاب المتفوقين.",
    icon: "star",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport copy and photo",
        "Current visa and Emirates ID copies (if you have them)",
        "Proof for your category (for example a title deed, salary certificate, degree or company papers)",
        "Health insurance",
      ],
      ar: [
        "صورة جواز السفر وصورة شخصية",
        "صورة التأشيرة الحالية والهوية الإماراتية (إن وُجدتا)",
        "ما يثبت فئتك (مثل سند ملكية أو شهادة راتب أو شهادة دراسية أو أوراق الشركة)",
        "تأمين صحي",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I want to apply for a Golden Visa. Please tell me if I qualify, the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أريد التقديم على الإقامة الذهبية. أرجو إخباري إن كنت مؤهلاً، مع السعر والمستندات المطلوبة.",
  },
  {
    slug: "visa-renewal-cancellation",
    category: "visa",
    titleEn: "Visa Renewal & Cancellation",
    titleAr: "تجديد وإلغاء التأشيرات",
    shortEn: "Renew a visa before it ends, or cancel it the right way when someone leaves.",
    shortAr: "جدّد التأشيرة قبل انتهائها، أو ألغِها بالطريقة الصحيحة عند المغادرة.",
    icon: "refresh",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport copy",
        "Current visa copy",
        "Emirates ID",
        "Company trade licence and establishment card (for staff visas)",
        "Sponsor's documents (for family visas)",
      ],
      ar: [
        "صورة جواز السفر",
        "صورة التأشيرة الحالية",
        "الهوية الإماراتية",
        "الرخصة التجارية وبطاقة المنشأة (لتأشيرات الموظفين)",
        "مستندات الكفيل (لتأشيرات العائلة)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need to renew or cancel a visa. Please send me the price and the documents needed. Number of people and the expiry dates:",
    whatsappMessageAr:
      "مرحباً، أحتاج تجديد أو إلغاء تأشيرة. أرجو إرسال السعر والمستندات المطلوبة. عدد الأشخاص وتواريخ الانتهاء:",
  },
  {
    slug: "emirates-id",
    category: "visa",
    titleEn: "Emirates ID",
    titleAr: "الهوية الإماراتية",
    shortEn: "New Emirates ID, renewal, or a replacement for a lost or damaged card.",
    shortAr: "إصدار هوية جديدة أو تجديدها أو استبدال البطاقة المفقودة أو التالفة.",
    icon: "idCard",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport copy",
        "Visa or entry permit copy",
        "Passport-size photo",
        "Old Emirates ID or its number (for renewal or replacement)",
      ],
      ar: [
        "صورة جواز السفر",
        "صورة التأشيرة أو إذن الدخول",
        "صورة شخصية",
        "الهوية القديمة أو رقمها (للتجديد أو الاستبدال)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need help with an Emirates ID. Please send me the price and the documents needed.",
    whatsappMessageAr: "مرحباً، أحتاج مساعدة في الهوية الإماراتية. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "medical-insurance",
    category: "visa",
    titleEn: "Medical & Insurance",
    titleAr: "الفحص الطبي والتأمين الصحي",
    shortEn: "Visa medical test booking and health insurance that meets the visa rules.",
    shortAr: "حجز الفحص الطبي للتأشيرة وتأمين صحي يوافق شروط الإقامة.",
    icon: "shield",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport copy",
        "Visa or entry permit copy",
        "Passport-size photo",
        "Emirates ID application form (if you have it)",
      ],
      ar: [
        "صورة جواز السفر",
        "صورة التأشيرة أو إذن الدخول",
        "صورة شخصية",
        "استمارة طلب الهوية الإماراتية (إن وُجدت)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need a visa medical test or health insurance. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج فحصاً طبياً للتأشيرة أو تأميناً صحياً. أرجو إرسال السعر والمستندات المطلوبة.",
  },

  /* ---------------------------------------------------------------------
   * 3. Documents
   * ------------------------------------------------------------------ */
  {
    slug: "typing-document-clearing",
    category: "documents",
    titleEn: "Typing & Document Clearing",
    titleAr: "طباعة وتخليص المعاملات",
    shortEn: "We type your forms correctly and submit them to the right government office.",
    shortAr: "نطبع طلباتك بشكل صحيح ونقدّمها إلى الجهة الحكومية المختصة.",
    icon: "fileText",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport copy",
        "Emirates ID copy (if you have one)",
        "Any old papers for the same application",
        "Details of the form or application you need",
      ],
      ar: [
        "صورة جواز السفر",
        "صورة الهوية الإماراتية (إن وُجدت)",
        "أي أوراق سابقة للمعاملة نفسها",
        "تفاصيل الطلب أو المعاملة المطلوبة",
      ],
    },
    featured: true,
    whatsappMessageEn:
      "Hello, I need typing or document clearing work. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج خدمة طباعة أو تخليص معاملات. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "legal-translation",
    category: "documents",
    titleEn: "Legal Translation",
    titleAr: "الترجمة القانونية",
    shortEn: "Arabic ↔ English legal translation for courts, ministries and embassies.",
    shortAr: "ترجمة قانونية بين العربية والإنجليزية للمحاكم والوزارات والسفارات.",
    icon: "languages",
    priceFrom: null, // TODO owner: set starting fee in AED (per page)
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "A clear scan or photo of the document",
        "Passport copy (so names are spelled correctly)",
        "The language you need: Arabic or English",
      ],
      ar: [
        "نسخة أو صورة واضحة من المستند",
        "صورة جواز السفر (لكتابة الأسماء بشكل صحيح)",
        "اللغة المطلوبة: العربية أو الإنجليزية",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need a legal translation. Please send me the price and the time needed.",
    whatsappMessageAr: "مرحباً، أحتاج ترجمة قانونية. أرجو إرسال السعر والمدة المطلوبة.",
  },
  {
    slug: "certificate-attestation",
    category: "documents",
    titleEn: "Certificate Attestation",
    titleAr: "تصديق الشهادات",
    shortEn: "Degree, birth and marriage certificates attested for use in the UAE, including MOFA.",
    shortAr: "تصديق الشهادات الدراسية وشهادات الميلاد وعقود الزواج للاستخدام في الإمارات، ويشمل وزارة الخارجية.",
    icon: "certificate",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "The original certificate",
        "Passport copy",
        "The country that issued the certificate",
        "A signed authorisation letter (we send you the form)",
      ],
      ar: [
        "الشهادة الأصلية",
        "صورة جواز السفر",
        "اسم الدولة التي أصدرت الشهادة",
        "خطاب تفويض موقّع (نرسل لك النموذج)",
      ],
    },
    featured: true,
    whatsappMessageEn:
      "Hello, I need a certificate attested. Please send me the price and the documents needed.",
    whatsappMessageAr: "مرحباً، أحتاج تصديق شهادة. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "court-notary",
    category: "documents",
    titleEn: "Court & Notary Services",
    titleAr: "خدمات المحاكم والكاتب العدل",
    shortEn: "Power of attorney, company agreements and other papers prepared and notarised.",
    shortAr: "إعداد وتوثيق الوكالات وعقود الشركات وغيرها من المستندات.",
    icon: "scale",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Passport and Emirates ID copy of every person who signs",
        "A draft or the details of the document you need",
        "Trade licence copy (for company papers)",
        "Any related contracts or older papers",
      ],
      ar: [
        "صورة جواز السفر والهوية الإماراتية لكل شخص سيوقّع",
        "مسودة المستند أو تفاصيله",
        "صورة الرخصة التجارية (لمستندات الشركات)",
        "أي عقود أو أوراق سابقة لها علاقة",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need help with a notary or court document. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج مساعدة في معاملة لدى الكاتب العدل أو المحكمة. أرجو إرسال السعر والمستندات المطلوبة.",
  },

  /* ---------------------------------------------------------------------
   * 4. Business Support
   * ------------------------------------------------------------------ */
  {
    slug: "wps-payroll",
    category: "support",
    titleEn: "WPS & Payroll",
    titleAr: "نظام حماية الأجور والرواتب",
    shortEn: "Pay your staff through WPS every month, on time and without fines.",
    shortAr: "ادفع رواتب موظفيك عبر نظام حماية الأجور كل شهر، في موعدها ودون غرامات.",
    icon: "wallet",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Company trade licence",
        "Partner's passport and Emirates ID",
        "Employee list with salaries",
        "Emirates ID of each employee",
        "Ejari",
        "Memorandum of Association (MOA)",
      ],
      ar: [
        "الرخصة التجارية للشركة",
        "جواز سفر الشريك والهوية الإماراتية",
        "قائمة الموظفين ورواتبهم",
        "الهوية الإماراتية لكل موظف",
        "إيجاري",
        "عقد التأسيس (MOA)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need help with WPS and staff salaries. Please send me the price and the documents needed. Number of staff:",
    whatsappMessageAr:
      "مرحباً، أحتاج مساعدة في نظام حماية الأجور ورواتب الموظفين. أرجو إرسال السعر والمستندات المطلوبة. عدد الموظفين:",
  },
  {
    slug: "bank-account-opening",
    category: "support",
    titleEn: "Corporate Bank Account Opening",
    titleAr: "فتح حساب بنكي للشركات",
    shortEn: "We prepare your file and guide you until your company bank account is open.",
    shortAr: "نجهّز ملفك ونرافقك حتى يُفتح الحساب البنكي لشركتك.",
    icon: "bank",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence and company agreement (MOA) copies",
        "Passport, visa and Emirates ID copy of every owner and signer",
        "Office tenancy contract (Ejari)",
        "A short profile of the business",
        "Recent bank statements of the owners (some banks ask for them)",
      ],
      ar: [
        "صورة الرخصة التجارية وعقد التأسيس",
        "صورة جواز السفر والتأشيرة والهوية الإماراتية لكل مالك ومفوّض بالتوقيع",
        "عقد إيجار المكتب (إيجاري)",
        "نبذة قصيرة عن نشاط الشركة",
        "كشوف حساب بنكية حديثة للملّاك (تطلبها بعض البنوك)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I need help to open a company bank account. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أحتاج مساعدة في فتح حساب بنكي للشركة. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "trademark-registration",
    category: "support",
    titleEn: "Trademark Registration",
    titleAr: "تسجيل العلامات التجارية",
    shortEn: "Protect your brand name and logo in the UAE.",
    shortAr: "احمِ اسم علامتك التجارية وشعارها في الإمارات.",
    icon: "trademark",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Your logo or brand name as a clear image",
        "Trade licence copy (or passport copy for a person)",
        "A list of the products or services the brand covers",
        "A signed authorisation (we prepare it for you)",
      ],
      ar: [
        "الشعار أو اسم العلامة في صورة واضحة",
        "صورة الرخصة التجارية (أو صورة جواز السفر للأفراد)",
        "قائمة بالمنتجات أو الخدمات التي تشملها العلامة",
        "تفويض موقّع (نجهّزه لك)",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I want to register a trademark in the UAE. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أريد تسجيل علامة تجارية في الإمارات. أرجو إرسال السعر والمستندات المطلوبة.",
  },
  {
    slug: "company-liquidation",
    category: "support",
    titleEn: "Company Liquidation / Licence Cancellation",
    titleAr: "تصفية الشركات وإلغاء الرخصة",
    shortEn: "Close your company properly, so no fines or open files are left behind.",
    shortAr: "أغلق شركتك بالطريقة الصحيحة حتى لا تبقى غرامات أو ملفات مفتوحة.",
    icon: "fileX",
    priceFrom: null, // TODO owner: set starting fee in AED
    durationDays: null, // TODO owner: set usual time
    documentsNeeded: {
      en: [
        "Trade licence and company agreement (MOA)",
        "Passport and Emirates ID copy of every owner",
        "The owners' signed decision to close the company",
        "Tenancy contract (Ejari) details",
        "A list of staff visas under the company",
      ],
      ar: [
        "الرخصة التجارية وعقد التأسيس",
        "صورة جواز السفر والهوية الإماراتية لكل مالك",
        "قرار الملّاك الموقّع بإغلاق الشركة",
        "بيانات عقد الإيجار (إيجاري)",
        "قائمة بتأشيرات الموظفين على الشركة",
      ],
    },
    featured: false,
    whatsappMessageEn:
      "Hello, I want to close my company and cancel the licence. Please send me the price and the documents needed.",
    whatsappMessageAr:
      "مرحباً، أريد إغلاق شركتي وإلغاء الرخصة. أرجو إرسال السعر والمستندات المطلوبة.",
  },
];

/* -------------------------------------------------------------------------
 * Helpers. You do not need to edit anything below this line.
 * ---------------------------------------------------------------------- */

/**
 * Services whose own page was merged into another page. Their old address
 * redirects there (see next.config.ts), so every link goes straight to the new page.
 * - wps-payroll: merged into the WPS landing page on 28 Dec 2026 (owner's decision).
 */
export const mergedServicePages: Record<string, string> = {
  "wps-payroll": "/wps-salary-processing-dubai",
};

/** Path of a service's page, without the language: "/services/<slug>" or the page it was merged into. */
export function servicePath(slug: string): string {
  return mergedServicePages[slug] ?? `/services/${slug}`;
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: CategoryId): Service[] {
  return services.filter((s) => s.category === category);
}

export function getFeaturedServices(): Service[] {
  return services.filter((s) => s.featured);
}

/** Up to `count` other services, same category first. */
export function getRelatedServices(slug: string, count = 3): Service[] {
  const current = getService(slug);
  if (!current) return [];
  const sameCategory = services.filter(
    (s) => s.slug !== slug && s.category === current.category,
  );
  const others = services.filter(
    (s) => s.slug !== slug && s.category !== current.category && s.featured,
  );
  return [...sameCategory, ...others].slice(0, count);
}
