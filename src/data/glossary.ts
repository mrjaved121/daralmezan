/**
 * "Words you will hear": short, plain meanings of the offices and systems
 * behind most paperwork in Dubai. Shown on the "How it works" page and in
 * the text files for AI assistants (/llms-full.txt).
 *
 * TODO owner: these are general descriptions. Offices are sometimes renamed
 * and rules change, so please read them once a year and correct what is old.
 *
 * `service` is the slug of the related service in `src/data/services.ts`.
 * Leave it out when no service fits.
 */

export type GlossaryTerm = {
  id: string;
  termEn: string;
  termAr: string;
  /** Full name behind a short form, e.g. "Wages Protection System". */
  nameEn?: string;
  nameAr?: string;
  textEn: string;
  textAr: string;
  service?: string;
};

export const glossary: GlossaryTerm[] = [
  {
    id: "pro",
    termEn: "PRO",
    termAr: "المندوب (PRO)",
    nameEn: "Public Relations Officer",
    nameAr: "مندوب العلاقات العامة",
    textEn:
      "The person or company that handles government paperwork for a business, such as visas, labour files and licence renewals.",
    textAr:
      "الشخص أو الشركة التي تنجز المعاملات الحكومية للمنشأة، مثل التأشيرات وملفات العمل وتجديد الرخص.",
    service: "pro-services",
  },
  {
    id: "det",
    termEn: "DET",
    termAr: "دائرة الاقتصاد والسياحة",
    nameEn: "Dubai Department of Economy and Tourism",
    nameAr: "دائرة الاقتصاد والسياحة في دبي",
    textEn:
      "The Dubai government department that issues and renews trade licences for mainland companies.",
    textAr: "الدائرة الحكومية في دبي التي تصدر الرخص التجارية لشركات البر الرئيسي وتجدّدها.",
    service: "business-setup",
  },
  {
    id: "free-zone-authority",
    termEn: "Free zone authority",
    termAr: "سلطة المنطقة الحرة",
    textEn:
      "Each free zone has its own authority. It licenses the companies inside that zone and handles many of their approvals.",
    textAr:
      "لكل منطقة حرة سلطة خاصة بها، ترخّص الشركات العاملة داخلها وتتولى كثيراً من موافقاتها.",
    service: "business-setup",
  },
  {
    id: "establishment-card",
    termEn: "Establishment card",
    termAr: "بطاقة المنشأة",
    textEn:
      "A card from the immigration department that lets a company apply for visas for its staff.",
    textAr: "بطاقة تصدرها إدارة الإقامة وتسمح للشركة بتقديم طلبات التأشيرات لموظفيها.",
    service: "pro-services",
  },
  {
    id: "gdrfa",
    termEn: "GDRFA",
    termAr: "إقامة دبي",
    nameEn: "General Directorate of Identity and Foreigners Affairs, Dubai",
    nameAr: "الإدارة العامة للهوية وشؤون الأجانب – دبي",
    textEn: "The immigration department of Dubai. It issues entry permits and residence visas in Dubai.",
    textAr: "إدارة الإقامة في دبي. تصدر أذونات الدخول وتأشيرات الإقامة في دبي.",
    service: "visa-renewal-cancellation",
  },
  {
    id: "icp",
    termEn: "ICP",
    termAr: "الهيئة الاتحادية للهوية",
    nameEn: "Federal Authority for Identity, Citizenship, Customs and Port Security",
    nameAr: "الهيئة الاتحادية للهوية والجنسية والجمارك وأمن المنافذ",
    textEn: "The federal authority that issues the Emirates ID card.",
    textAr: "الهيئة الاتحادية التي تصدر بطاقة الهوية الإماراتية.",
    service: "emirates-id",
  },
  {
    id: "mohre",
    termEn: "MOHRE",
    termAr: "وزارة الموارد البشرية",
    nameEn: "Ministry of Human Resources and Emiratisation",
    nameAr: "وزارة الموارد البشرية والتوطين",
    textEn:
      "The ministry for work matters. It issues work permits and registers work contracts for most private companies.",
    textAr: "الوزارة المعنية بشؤون العمل. تصدر تصاريح العمل وتسجّل عقود العمل لمعظم الشركات الخاصة.",
    service: "employment-visa",
  },
  {
    id: "wps",
    termEn: "WPS",
    termAr: "نظام حماية الأجور",
    nameEn: "Wages Protection System",
    nameAr: "نظام حماية الأجور (WPS)",
    textEn:
      "The system companies use to pay salaries through banks and exchange houses, so the ministry can see that staff are paid on time.",
    textAr:
      "النظام الذي تدفع الشركات عبره الرواتب من خلال البنوك وشركات الصرافة، لتتأكد الوزارة من دفع الأجور في موعدها.",
    service: "wps-payroll",
  },
  {
    id: "ejari",
    termEn: "Ejari",
    termAr: "إيجاري",
    textEn:
      "Dubai's system for registering tenancy contracts. Many licence and visa applications ask for a registered Ejari.",
    textAr: "نظام تسجيل عقود الإيجار في دبي. كثير من طلبات الرخص والتأشيرات تتطلب عقد إيجار مسجّلاً في إيجاري.",
    service: "municipality-services",
  },
  {
    id: "mofa",
    termEn: "MOFA",
    termAr: "وزارة الخارجية",
    nameEn: "Ministry of Foreign Affairs",
    nameAr: "وزارة الخارجية الإماراتية",
    textEn:
      "The UAE ministry that puts the final attestation stamp on a certificate before it is used in the UAE.",
    textAr: "الوزارة الإماراتية التي تضع ختم التصديق النهائي على الشهادة قبل استخدامها في الإمارات.",
    service: "certificate-attestation",
  },
  {
    id: "fta",
    termEn: "FTA",
    termAr: "الهيئة الاتحادية للضرائب",
    nameEn: "Federal Tax Authority",
    textEn:
      "The federal authority for taxes. Companies register with it for VAT and corporate tax and file their returns there.",
    textAr:
      "الهيئة الاتحادية المعنية بالضرائب. تسجّل الشركات لديها في ضريبة القيمة المضافة وضريبة الشركات وتقدّم إقراراتها.",
    service: "vat-corporate-tax",
  },
  {
    id: "notary-public",
    termEn: "Notary public",
    termAr: "الكاتب العدل",
    textEn:
      "An official who checks who you are and stamps papers such as a power of attorney, so that they are legally valid.",
    textAr: "موظف رسمي يتحقق من هويتك ويوثّق أوراقاً مثل الوكالة لتصبح سارية قانونياً.",
    service: "court-notary",
  },
];
