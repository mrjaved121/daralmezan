/**
 * Published company formation prices in the UAE, by authority.
 *
 * Every amount was read on the authority's OWN website on 20 December 2026
 * (the Dubai eTrader licence fee on 19 December 2026). Nothing here comes from
 * a consultant's website or from memory. `url` is the page that prints the price.
 *
 * TODO owner: these are other organisations' prices and they change, often without
 * notice. Open the `url` of a row before you quote it to a customer or use it in an
 * advert, and correct the number here when it has changed.
 *
 * How a row is shown: "from AED 4,444 a year", then the package name, the visa
 * count and the note. `card: true` puts the row on the summary card as well.
 */

export type Emirate =
  | "dubai"
  | "abu-dhabi"
  | "sharjah"
  | "ajman"
  | "ras-al-khaimah"
  | "fujairah"
  | "umm-al-quwain";

type Text = { en: string; ar: string };

export type PriceRow = {
  name: Text;
  emirate: Emirate;
  /** One amount, a range [low, high], or null when the authority prints no fixed amount. */
  amount: number | [number, number] | null;
  currency?: "AED" | "USD";
  /** The authority words it as a starting price ("from"). */
  from?: boolean;
  per?: "year" | "first-year" | "two-years";
  /** Package or fee name as the authority prints it. */
  pkg: string | Text;
  /** Visas inside the price: 0, 1, or null when the page does not say. */
  visa: 0 | 1 | null;
  note?: Text;
  url: string;
  /** Also shown on the summary card. */
  card?: boolean;
};

export const emirateOrder: Emirate[] = [
  "dubai",
  "abu-dhabi",
  "sharjah",
  "ajman",
  "ras-al-khaimah",
  "fujairah",
  "umm-al-quwain",
];

export const emirateNames: Record<Emirate, Text> = {
  dubai: { en: "Dubai", ar: "دبي" },
  "abu-dhabi": { en: "Abu Dhabi", ar: "أبوظبي" },
  sharjah: { en: "Sharjah", ar: "الشارقة" },
  ajman: { en: "Ajman", ar: "عجمان" },
  "ras-al-khaimah": { en: "Ras Al Khaimah", ar: "رأس الخيمة" },
  fujairah: { en: "Fujairah", ar: "الفجيرة" },
  "umm-al-quwain": { en: "Umm Al Quwain", ar: "أم القيوين" },
};

/* ---------------------------------------------------------------------------
 * Free zones
 * ------------------------------------------------------------------------ */
export const freeZonePrices: PriceRow[] = [
  // Dubai
  {
    name: { en: "JAFZA (Jebel Ali Free Zone)", ar: "جافزا (المنطقة الحرة بجبل علي)" },
    emirate: "dubai",
    amount: 5000,
    from: true,
    per: "year",
    pkg: "Service or trading licence",
    visa: null,
    note: {
      en: "licence fee only; registration and the office lease are extra",
      ar: "رسوم الرخصة فقط؛ التسجيل وإيجار المكتب إضافيان",
    },
    url: "https://www.jafza.ae/business-setup/business-license/",
  },
  {
    name: {
      en: "GoFreelance permit (Dubai Media City, Internet City, Knowledge Park, Design District)",
      ar: "تصريح GoFreelance (مدينة دبي للإعلام ومدينة دبي للإنترنت ومجمع دبي للمعرفة وحي دبي للتصميم)",
    },
    emirate: "dubai",
    amount: 7520,
    per: "year",
    pkg: "Freelance package",
    visa: 0,
    note: {
      en: "a personal freelance permit, not a company",
      ar: "تصريح عمل حر شخصي وليس شركة",
    },
    url: "https://www.gofreelance.ae/",
  },
  {
    name: { en: "Dubai World Trade Centre free zone", ar: "المنطقة الحرة لمركز دبي التجاري العالمي" },
    emirate: "dubai",
    amount: 12000,
    pkg: "On-Demand Licensing",
    visa: null,
    note: {
      en: "licence only; visas and workspace are added separately",
      ar: "الرخصة فقط؛ التأشيرات ومساحة العمل تُضاف بشكل منفصل",
    },
    url: "https://www.dwtc.com/en/free-zone/our-solutions/on-demand-licensing/",
  },
  {
    name: { en: "Meydan Free Zone", ar: "المنطقة الحرة ميدان" },
    emirate: "dubai",
    amount: 12500,
    per: "year",
    pkg: "Standard trade licence",
    visa: 0,
    note: {
      en: "flexi desk and lease agreement included",
      ar: "يشمل مكتباً مرناً وعقد إيجار",
    },
    url: "https://www.meydanfz.ae/dubai-trade-license-aed-12500",
  },
  {
    name: { en: "Dubai South Business Hub", ar: "دبي الجنوب بزنس هب" },
    emirate: "dubai",
    amount: 12500,
    from: true,
    per: "year",
    pkg: "0 Visa Package",
    visa: 0,
    note: {
      en: "flexi desk and up to five activities",
      ar: "مكتب مرن وحتى خمسة أنشطة",
    },
    url: "https://dubaisouthbh.com/blogs/company-setup-cost-dubai-south-free-zone",
  },
  {
    name: { en: "Expo City Dubai", ar: "مدينة إكسبو دبي" },
    emirate: "dubai",
    amount: 12520,
    per: "year",
    pkg: "Starter",
    visa: null,
    url: "https://www.expocitydubai.com/en/business-at-expo-city-dubai/business-setup/business-hub-packages/",
  },
  {
    name: {
      en: "Dubai Internet City, Media City, Design District and the other TECOM districts",
      ar: "مدينة دبي للإنترنت ومدينة دبي للإعلام وحي دبي للتصميم ومناطق تيكوم الأخرى",
    },
    emirate: "dubai",
    amount: 15000,
    from: true,
    per: "year",
    pkg: {
      en: "Company licence fee (Dubai Development Authority)",
      ar: "رسوم رخصة الشركة (سلطة دبي للتطوير)",
    },
    visa: null,
    note: {
      en: "registration AED 3,500 and the office lease are extra; fee decision of 2021",
      ar: "التسجيل 3,500 درهم وإيجار المكتب إضافيان؛ قرار الرسوم لعام 2021",
    },
    url: "https://dda.gov.ae/en/registration-licensing/setting-up-a-business/free-zone-limited-liability-company/registration-fz-llc-with-natural-person",
  },
  {
    name: { en: "Dubai CommerCity", ar: "دبي كوميرسيتي" },
    emirate: "dubai",
    amount: 16000,
    per: "year",
    pkg: "AI Business Set Up offer",
    visa: null,
    note: { en: "for AI activities only", ar: "لأنشطة الذكاء الاصطناعي فقط" },
    url: "https://www.dubaicommercity.ae/ai-license",
  },
  {
    name: { en: "Dubai Healthcare City", ar: "مدينة دبي الطبية" },
    emirate: "dubai",
    amount: 16550,
    per: "first-year",
    pkg: "Essentials commercial licence bundle",
    visa: null,
    note: { en: "the standard price is AED 22,050", ar: "السعر العادي 22,050 درهماً" },
    url: "https://www.dhcc.ae/E-Services/DepartmentService/view/commercial-license-bundle",
  },
  {
    name: { en: "Dubai Silicon Oasis (Dtec)", ar: "واحة دبي للسيليكون (ديتك)" },
    emirate: "dubai",
    amount: 18000,
    per: "year",
    pkg: "Flexi Desk",
    visa: null,
    note: { en: "business setup with a shared desk", ar: "تأسيس مع مكتب مشترك" },
    url: "https://dtec.ae/coworking/#pricing",
  },
  {
    name: { en: "International Humanitarian City", ar: "المدينة العالمية للخدمات الإنسانية" },
    emirate: "dubai",
    amount: 18000,
    per: "two-years",
    pkg: "Commercial entity registration and licence",
    visa: 0,
    note: {
      en: "for suppliers to humanitarian organisations; the tariff has no date",
      ar: "لمورّدي المنظمات الإنسانية؛ التعرفة غير مؤرخة",
    },
    url: "https://www.ihc.ae/registration-and-licensing/",
  },
  {
    name: { en: "DMCC", ar: "مركز دبي للسلع المتعددة" },
    emirate: "dubai",
    amount: 35484,
    per: "first-year",
    pkg: "Basic Biz Package",
    visa: null,
    note: {
      en: "flexi desk; one visa can be added at extra cost",
      ar: "مكتب مرن؛ يمكن إضافة تأشيرة واحدة بتكلفة إضافية",
    },
    url: "https://dmcc.ae/business/business-setup-packages",
  },
  {
    name: { en: "DIFC", ar: "مركز دبي المالي العالمي" },
    emirate: "dubai",
    amount: 1500,
    currency: "USD",
    per: "year",
    pkg: "Innovation Licence",
    visa: null,
    note: {
      en: "for technology companies; registration USD 100 and co-working space are extra",
      ar: "لشركات التقنية؛ التسجيل 100 دولار ومساحة العمل المشتركة إضافيان",
    },
    url: "https://landing.difc.ae/innovation-license-offer",
  },
  {
    name: { en: "JAFZA Offshore", ar: "جافزا أوفشور" },
    emirate: "dubai",
    amount: 10000,
    pkg: "Offshore company registration",
    visa: 0,
    note: {
      en: "an offshore company: no trade licence and no visa",
      ar: "شركة أوفشور: بلا رخصة تجارية وبلا تأشيرة",
    },
    url: "https://jafza.ae/resources/guides/new-offshore-company",
  },

  // Abu Dhabi
  {
    name: { en: "Abu Dhabi Airports Free Zone", ar: "المنطقة الحرة لمطارات أبوظبي" },
    emirate: "abu-dhabi",
    amount: 6000,
    per: "year",
    pkg: "Starter",
    visa: 0,
    note: {
      en: "a one-off system fee of AED 2,500 is extra",
      ar: "رسم النظام 2,500 درهم لمرة واحدة إضافي",
    },
    url: "https://www.adafz.ae/en/startup",
  },
  {
    name: { en: "Masdar City Free Zone", ar: "المنطقة الحرة بمدينة مصدر" },
    emirate: "abu-dhabi",
    amount: 7000,
    pkg: "Startup Package",
    visa: 0,
    note: {
      en: "licence and registration; a desk from AED 6,000 a year is extra",
      ar: "الرخصة والتسجيل؛ المكتب من 6,000 درهم سنوياً إضافي",
    },
    url: "https://masdarcityfreezone.com/explore/license-and-registration",
  },
  {
    name: { en: "KEZAD Group", ar: "مجموعة كيزاد" },
    emirate: "abu-dhabi",
    amount: 9450,
    per: "year",
    pkg: "1 Visa Package",
    visa: 1,
    note: { en: "VAT included", ar: "شامل ضريبة القيمة المضافة" },
    url: "https://www.kezadgroup.com/our-offerings/free-zone-business-setup/",
  },
  {
    name: { en: "ADGM (Abu Dhabi Global Market)", ar: "سوق أبوظبي العالمي" },
    emirate: "abu-dhabi",
    amount: 1500,
    currency: "USD",
    per: "year",
    pkg: "Tech Start-up licence",
    visa: null,
    note: {
      en: "for three years; a data protection fee of USD 300 is extra; fee schedule of January 2025",
      ar: "لثلاث سنوات؛ رسم حماية البيانات 300 دولار إضافي؛ جدول رسوم يناير 2025",
    },
    url: "https://www.adgm.com/media/announcements/adgm-reduces-commercial-licence-fees-from-january-2025",
  },

  // Sharjah
  {
    name: {
      en: "SRTIP (Sharjah Research, Technology and Innovation Park)",
      ar: "مجمع الشارقة للبحوث والتكنولوجيا والابتكار",
    },
    emirate: "sharjah",
    amount: 3999,
    from: true,
    pkg: "SPARK Starter",
    visa: null,
    note: {
      en: "a limited-time offer; one shareholder and three activities",
      ar: "عرض لفترة محدودة؛ مساهم واحد وثلاثة أنشطة",
    },
    url: "https://lp.srtip.ae/start-your-business/",
    card: true,
  },
  {
    name: { en: "SPC Free Zone (Sharjah Publishing City)", ar: "المنطقة الحرة لمدينة الشارقة للنشر" },
    emirate: "sharjah",
    amount: 5750,
    from: true,
    per: "year",
    pkg: "E-commerce licence",
    visa: 0,
    note: {
      en: "its e-publishing package starts from AED 4,999",
      ar: "باقة النشر الإلكتروني تبدأ من 4,999 درهماً",
    },
    url: "https://www.spcfz.ae/",
  },
  {
    name: { en: "Sharjah Media City (Shams)", ar: "مدينة الشارقة للإعلام (شمس)" },
    emirate: "sharjah",
    amount: 5760,
    from: true,
    per: "year",
    pkg: { en: "Starting price", ar: "السعر الابتدائي" },
    visa: null,
    url: "https://shamsfz.ae/start-with-shams/",
  },
  {
    name: { en: "Hamriyah Free Zone", ar: "المنطقة الحرة بالحمرية" },
    emirate: "sharjah",
    amount: 11000,
    pkg: { en: "Basic cost for a licence", ar: "التكلفة الأساسية للرخصة" },
    visa: null,
    note: { en: "the facility lease is extra", ar: "إيجار المنشأة إضافي" },
    url: "https://hfza.ae/faq/",
  },

  // Ajman
  {
    name: { en: "Ajman Free Zone", ar: "منطقة عجمان الحرة" },
    emirate: "ajman",
    amount: 4444,
    from: true,
    pkg: "Kick Starter",
    visa: null,
    note: {
      en: "co-working space and 10 activities",
      ar: "مساحة عمل مشتركة و10 أنشطة",
    },
    url: "https://afz.gov.ae/business-setup-in-the-uae",
    card: true,
  },
  {
    name: {
      en: "Ajman NuVentures Centre Free Zone",
      ar: "منطقة مركز عجمان نوفنتشرز الحرة",
    },
    emirate: "ajman",
    amount: 4888,
    from: true,
    per: "year",
    pkg: "Zero Visa Package",
    visa: 0,
    url: "https://ancfz.ae/packages-and-offers/",
    card: true,
  },
  {
    name: { en: "Ajman Media City Free Zone", ar: "المنطقة الحرة لمدينة عجمان الإعلامية" },
    emirate: "ajman",
    amount: 4999,
    per: "year",
    pkg: "Business Club",
    visa: 0,
    url: "https://amc.gov.ae/business-club-package",
    card: true,
  },

  // Ras Al Khaimah
  {
    name: { en: "RAK ICC", ar: "مركز رأس الخيمة الدولي للشركات (راك آي سي سي)" },
    emirate: "ras-al-khaimah",
    amount: 3250,
    per: "first-year",
    pkg: "IBC incorporation",
    visa: 0,
    note: {
      en: "an offshore company; the registered agent's fee is extra",
      ar: "شركة أوفشور؛ أتعاب الوكيل المسجل إضافية",
    },
    url: "https://www.rakicc.com/wp-content/uploads/2026/01/RAK-ICC-Fee-Schedule-2026.pdf",
  },
  {
    name: { en: "RAKEZ (Ras Al Khaimah Economic Zone)", ar: "راكز (مناطق رأس الخيمة الاقتصادية)" },
    emirate: "ras-al-khaimah",
    amount: 6000,
    pkg: "Biz Starter Package",
    visa: null,
    note: {
      en: "co-working membership and up to 10 activities",
      ar: "عضوية مساحة العمل المشتركة وحتى 10 أنشطة",
    },
    url: "https://rakez.com/en/promotions/biz-starter-package",
  },
  {
    name: { en: "Innovation City (formerly RAK DAO)", ar: "إنوفيشن سيتي (راك داو سابقاً)" },
    emirate: "ras-al-khaimah",
    amount: 6600,
    from: true,
    per: "year",
    pkg: "Idea",
    visa: 0,
    url: "https://innovationcity.com/packages",
  },

  // Fujairah
  {
    name: { en: "Fujairah Creative City", ar: "المدينة الإبداعية بالفجيرة" },
    emirate: "fujairah",
    amount: 3500,
    from: true,
    pkg: "Media Package",
    visa: null,
    note: { en: "flexi desk and 10 activities", ar: "مكتب مرن و10 أنشطة" },
    url: "https://creativecity.gov.ae/packages/",
    card: true,
  },

  // Umm Al Quwain
  {
    name: { en: "UAQ Free Trade Zone", ar: "منطقة التجارة الحرة بأم القيوين" },
    emirate: "umm-al-quwain",
    amount: 5500,
    from: true,
    pkg: "UAQ LYTE",
    visa: 0,
    url: "https://uaqftz.gov.ae/blogs/uae-company-formation-uaq-start-lyte-all-inclusive-packages-explained",
    card: true,
  },
];

/* ---------------------------------------------------------------------------
 * Mainland: the economic department of each emirate
 * ------------------------------------------------------------------------ */
export const mainlandPrices: PriceRow[] = [
  // Dubai
  {
    name: { en: "Dubai: trade name booking", ar: "دبي: حجز الاسم التجاري" },
    emirate: "dubai",
    amount: 620,
    pkg: { en: "Department of Economy and Tourism", ar: "دائرة الاقتصاد والسياحة" },
    visa: null,
    url: "https://app.invest.dubai.ae/kb/KA-09506",
  },
  {
    name: { en: "Dubai: eTrader licence", ar: "دبي: رخصة التاجر الإلكتروني" },
    emirate: "dubai",
    amount: 1370,
    from: true,
    pkg: {
      en: "For one owner selling from home or online",
      ar: "لمالك واحد يبيع من المنزل أو عبر الإنترنت",
    },
    visa: null,
    note: {
      en: "licence AED 1,070 plus Dubai Chamber AED 300",
      ar: "الرخصة 1,070 درهماً وغرفة دبي 300 درهم",
    },
    url: "https://www.dubaichambers.com/en/new-membership",
    card: true,
  },
  {
    name: { en: "Dubai: company licence (LLC)", ar: "دبي: رخصة شركة (ذ.م.م)" },
    emirate: "dubai",
    amount: null,
    pkg: {
      en: "Dubai publishes no fixed total: the fee depends on the licence type, the legal form and the activities",
      ar: "لا تنشر دبي مجموعاً ثابتاً: تعتمد الرسوم على نوع الرخصة والشكل القانوني والأنشطة",
    },
    visa: null,
    url: "https://app.invest.dubai.ae/kb/KA-09400",
    card: true,
  },

  // Abu Dhabi
  {
    name: { en: "Abu Dhabi: Tajer Abu Dhabi licence", ar: "أبوظبي: رخصة تاجر أبوظبي" },
    emirate: "abu-dhabi",
    amount: 790,
    from: true,
    pkg: {
      en: "Six activities, no office needed for the first three years",
      ar: "ستة أنشطة، دون حاجة إلى مكتب في السنوات الثلاث الأولى",
    },
    visa: null,
    note: {
      en: "the licence costs AED 790 to 5,500 by activity and legal form",
      ar: "تكلفة الرخصة من 790 إلى 5,500 درهم حسب النشاط والشكل القانوني",
    },
    url: "https://www.adra.gov.ae/en/establishing/tajer-abu-dhabi-licence",
    card: true,
  },
  {
    name: { en: "Abu Dhabi: freelancer licence", ar: "أبوظبي: رخصة العمل الحر" },
    emirate: "abu-dhabi",
    amount: 1200,
    pkg: { en: "Six activities, one owner", ar: "ستة أنشطة، مالك واحد" },
    visa: null,
    url: "https://www.adra.gov.ae/en/establishing/freelancer-licence",
  },

  // Sharjah
  {
    name: { en: "Sharjah: Instant Licence", ar: "الشارقة: الرخصة الفورية" },
    emirate: "sharjah",
    amount: 5500,
    per: "first-year",
    pkg: {
      en: "No lease contract needed in the first year",
      ar: "دون حاجة إلى عقد إيجار في السنة الأولى",
    },
    visa: null,
    note: {
      en: "licence AED 5,000 plus Sharjah Chamber AED 500",
      ar: "الرخصة 5,000 درهم وغرفة الشارقة 500 درهم",
    },
    url: "https://sedd.ae/en/w/issue-trade-name-copy-",
    card: true,
  },
  {
    name: { en: "Sharjah: normal licence", ar: "الشارقة: رخصة عادية" },
    emirate: "sharjah",
    amount: [15000, 30000],
    per: "first-year",
    pkg: {
      en: "The department's own estimate of the total cost",
      ar: "تقدير الدائرة نفسها للتكلفة الإجمالية",
    },
    visa: null,
    url: "https://sedd.ae/en/faq",
  },

  // Ajman
  {
    name: { en: "Ajman: licence issuance fee", ar: "عجمان: رسم إصدار الرخصة" },
    emirate: "ajman",
    amount: 600,
    pkg: { en: "Department of Economic Development", ar: "دائرة التنمية الاقتصادية" },
    visa: null,
    note: {
      en: "its other listed fees add AED 2,600, and a trade name is AED 350",
      ar: "رسومها الأخرى المنشورة تضيف 2,600 درهم، والاسم التجاري 350 درهماً",
    },
    url: "https://www.ajmanded.ae/en/services/services-directory/future-investor/issue-trade-license",
  },

  // Ras Al Khaimah
  {
    name: { en: "Ras Al Khaimah: licence fee", ar: "رأس الخيمة: رسم الرخصة" },
    emirate: "ras-al-khaimah",
    amount: [400, 10000],
    pkg: { en: "By licence category", ar: "حسب فئة الرخصة" },
    visa: null,
    note: {
      en: "a trade name is AED 200; fee resolution of March 2026",
      ar: "الاسم التجاري 200 درهم؛ قرار الرسوم لشهر مارس 2026",
    },
    url: "https://ec.rak.ae/wp-content/uploads/2026/08/Executive-Council-Resolution-No.-6-of-2026-On-Approving-Economic-Development-Department-Services-Fees.pdf",
  },
];

/** Authorities whose websites print no company formation price (checked on 20 December 2026). */
export const noPublishedPrice: { en: string; ar: string } = {
  en: "IFZA, Dubai Airport Free Zone (it prints only a freelance permit, AED 7,500), Dubai Maritime City, SAIF Zone, U.S.A. Regional Trade Center, Sharjah Healthcare City, RAK Maritime City, Fujairah Free Zone, twofour54 in Abu Dhabi (licence fees waived for two years, workspace price not published), and the mainland departments of Fujairah and Umm Al Quwain.",
  ar: "إيفزا، المنطقة الحرة بمطار دبي (تنشر فقط تصريح العمل الحر بـ7,500 درهم)، مدينة دبي الملاحية، المنطقة الحرة بمطار الشارقة الدولي، المركز التجاري الإقليمي الأمريكي، مدينة الشارقة الطبية، مدينة رأس الخيمة الملاحية، المنطقة الحرة بالفجيرة، twofour54 في أبوظبي (رسوم الرخصة معفاة لسنتين وسعر مساحة العمل غير منشور)، ودائرتا البر الرئيسي في الفجيرة وأم القيوين.",
};
