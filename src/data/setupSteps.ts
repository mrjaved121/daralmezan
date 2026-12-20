/**
 * Step-by-step company formation in Dubai, with the fee for each step.
 * Shown on the landing page /business-setup-uae ("Steps and government fees").
 *
 * Every fee was read on the government authority's OWN website on 20 December 2026.
 * Nothing here comes from a private business setup company. `url` is the official page
 * that prints the fee. When an authority publishes no fixed amount, the step says so.
 *
 * TODO owner: these are government fees and they change. Open the `url` of a step
 * before you quote it to a customer and correct the text here when it has changed.
 */

type Text = { en: string; ar: string };

export type SetupStep = {
  title: Text;
  /** What happens at this step, in one or two sentences. */
  text: Text;
  /** Who you pay or apply to. */
  authority: Text;
  /** The fee as the authority publishes it. */
  fee: Text;
  /** Official page that prints the fee or the rule. */
  url: string;
  /** Name of the official page, for the link. */
  source: Text;
};

/** Date the fees were read, shown above both lists. */
export const stepsCheckedOn: Text = {
  en: "20 December 2026",
  ar: "20 ديسمبر 2026",
};

/* ---------------------------------------------------------------------------
 * Mainland company in Dubai (licence from the Department of Economy and Tourism)
 * ------------------------------------------------------------------------ */
export const mainlandSteps: SetupStep[] = [
  {
    title: { en: "Choose your activity and legal form", ar: "اختر النشاط والشكل القانوني" },
    text: {
      en: "Pick the business activity and the legal form, such as a limited liability company (LLC) or a sole establishment. The UAE Government portal says the legal form must match the activity.",
      ar: "اختر النشاط التجاري والشكل القانوني، مثل الشركة ذات المسؤولية المحدودة أو المؤسسة الفردية. تقول البوابة الرسمية لحكومة الإمارات إن الشكل القانوني يجب أن يتوافق مع النشاط.",
    },
    authority: { en: "Department of Economy and Tourism (DET)", ar: "دائرة الاقتصاد والسياحة (DET)" },
    fee: { en: "No payment at this step", ar: "لا دفع في هذه الخطوة" },
    url: "https://u.ae/en/information-and-services/business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland",
    source: { en: "u.ae: steps to start a business on the mainland", ar: "u.ae: خطوات بدء عمل تجاري في البر الرئيسي" },
  },
  {
    title: { en: "Book the trade name", ar: "احجز الاسم التجاري" },
    text: {
      en: "The name must show the activity and the legal form. DET can reserve it before or after the initial approval.",
      ar: "يجب أن يدلّ الاسم على النشاط والشكل القانوني. يمكن حجزه لدى الدائرة قبل الموافقة المبدئية أو بعدها.",
    },
    authority: { en: "DET", ar: "دائرة الاقتصاد والسياحة" },
    fee: {
      en: "AED 620. A premium name costs AED 1,000 to AED 3,000 more",
      ar: "620 درهماً. الاسم المميّز يكلّف من 1,000 إلى 3,000 درهم إضافية",
    },
    url: "https://app.invest.dubai.ae/kb/KA-09506",
    source: { en: "Invest in Dubai: trade name service", ar: "استثمر في دبي: خدمة الاسم التجاري" },
  },
  {
    title: { en: "Get the initial approval", ar: "احصل على الموافقة المبدئية" },
    text: {
      en: "It shows the government has no objection to your business and lets you rent premises. It does not let you trade yet. The UAE Government portal says foreign investors first need an approval from the immigration authority.",
      ar: "تعني أن الحكومة لا تمانع نشاطك وتتيح لك استئجار المقر، لكنها لا تسمح بمزاولة النشاط بعد. وتقول البوابة الرسمية لحكومة الإمارات إن المستثمر الأجنبي يحتاج أولاً إلى موافقة جهة الإقامة.",
    },
    authority: { en: "DET", ar: "دائرة الاقتصاد والسياحة" },
    fee: {
      en: "DET publishes no separate amount. The fees depend on the licence type, legal form and activities, and show on your payment voucher",
      ar: "لا تنشر الدائرة مبلغاً منفصلاً. تعتمد الرسوم على نوع الرخصة والشكل القانوني والأنشطة، وتظهر في قسيمة الدفع",
    },
    url: "https://app.invest.dubai.ae/kb/KA-09400",
    source: { en: "Invest in Dubai: business licence service", ar: "استثمر في دبي: خدمة الرخصة التجارية" },
  },
  {
    title: { en: "Rent an office and register it in Ejari", ar: "استأجر مكتباً وسجّل العقد في إيجاري" },
    text: {
      en: "A mainland company needs a real address. In Dubai the tenancy contract is registered in Ejari with Dubai Land Department. The rent itself is set by the landlord.",
      ar: "تحتاج شركة البر الرئيسي إلى عنوان فعلي. في دبي يُسجَّل عقد الإيجار في نظام إيجاري لدى دائرة الأراضي والأملاك. أما الإيجار نفسه فيحدّده المالك.",
    },
    authority: { en: "Dubai Land Department (DLD)", ar: "دائرة الأراضي والأملاك (DLD)" },
    fee: {
      en: "AED 177.75 in the Dubai REST app or on the DLD website, AED 220 at a trustee centre. Rent is extra",
      ar: "177.75 درهماً عبر تطبيق دبي ريست أو موقع الدائرة، و220 درهماً في مراكز أمين. الإيجار إضافي",
    },
    url: "https://dubailand.gov.ae/en/eservices/register-renew-tenancy-contract",
    source: { en: "DLD: register or renew a tenancy contract", ar: "دائرة الأراضي والأملاك: تسجيل أو تجديد عقد الإيجار" },
  },
  {
    title: { en: "Sign the memorandum of association", ar: "وقّع عقد التأسيس" },
    text: {
      en: "A limited liability company needs a signed memorandum of association, attested by a notary. A sole establishment does not.",
      ar: "تحتاج الشركة ذات المسؤولية المحدودة إلى عقد تأسيس موقّع ومصدّق لدى كاتب العدل. أما المؤسسة الفردية فلا تحتاج إليه.",
    },
    authority: { en: "Notary public", ar: "الكاتب العدل" },
    fee: {
      en: "The official pages we read do not print a fixed amount. The notary shows the fee when you book",
      ar: "الصفحات الرسمية التي قرأناها لا تذكر مبلغاً ثابتاً. يظهر الرسم عند الحجز لدى الكاتب العدل",
    },
    url: "https://u.ae/en/information-and-services/business/doing-business-on-the-mainland/steps-to-start-a-business-on-the-mainland",
    source: { en: "u.ae: steps to start a business on the mainland", ar: "u.ae: خطوات بدء عمل تجاري في البر الرئيسي" },
  },
  {
    title: { en: "Pay the licence fees and receive the licence", ar: "ادفع رسوم الرخصة واستلمها" },
    text: {
      en: "DET issues the trade licence once the voucher is paid and any outside approvals are in. The licence is valid for one year.",
      ar: "تُصدر الدائرة الرخصة التجارية بعد دفع القسيمة واستكمال موافقات الجهات الأخرى إن وُجدت. الرخصة صالحة لسنة واحدة.",
    },
    authority: { en: "DET", ar: "دائرة الاقتصاد والسياحة" },
    fee: {
      en: "No fixed total: it depends on the licence type, legal form and activities. The eTrader licence for one owner is AED 1,070",
      ar: "لا يوجد مجموع ثابت: يعتمد على نوع الرخصة والشكل القانوني والأنشطة. رخصة التاجر الإلكتروني لمالك واحد 1,070 درهماً",
    },
    url: "https://app.invest.dubai.ae/kb/KA-09400",
    source: { en: "Invest in Dubai: business licence service", ar: "استثمر في دبي: خدمة الرخصة التجارية" },
  },
  {
    title: { en: "Join Dubai Chambers", ar: "سجّل في غرف دبي" },
    text: {
      en: "Companies with commercial, industrial or professional activities register as members. Dubai Chambers gives a processing time of two hours.",
      ar: "تسجّل الشركات ذات الأنشطة التجارية والصناعية والمهنية عضويتها. وتذكر غرف دبي أن مدة الإنجاز ساعتان.",
    },
    authority: { en: "Dubai Chambers", ar: "غرف دبي" },
    fee: {
      en: "AED 300 to AED 2,200 a year, by activity and legal form (AED 1,200 to AED 2,200 for general trading)",
      ar: "من 300 إلى 2,200 درهم سنوياً حسب النشاط والشكل القانوني (من 1,200 إلى 2,200 درهم للتجارة العامة)",
    },
    url: "https://dubaichambers.com/new-membership",
    source: { en: "Dubai Chambers: new membership", ar: "غرف دبي: عضوية جديدة" },
  },
  {
    title: { en: "Open the immigration file (establishment card)", ar: "افتح ملف الإقامة (بطاقة المنشأة)" },
    text: {
      en: "The establishment card lets the company sponsor residence visas. GDRFA Dubai gives a processing time of 48 hours.",
      ar: "تتيح بطاقة المنشأة للشركة كفالة تأشيرات الإقامة. وتذكر الإدارة العامة للهوية وشؤون الأجانب بدبي أن مدة الإنجاز 48 ساعة.",
    },
    authority: { en: "GDRFA Dubai", ar: "الإدارة العامة للهوية وشؤون الأجانب – دبي" },
    fee: {
      en: "AED 200 plus 5% VAT, plus AED 10 Knowledge Dirham, AED 10 Innovation Dirham and a AED 50 service fee",
      ar: "200 درهم مع ضريبة 5%، إضافة إلى 10 دراهم للمعرفة و10 دراهم للابتكار ورسم خدمة 50 درهماً",
    },
    url: "https://www.gdrfad.gov.ae/en/node/13981",
    source: { en: "GDRFA Dubai: establishment card", ar: "إقامة دبي: بطاقة المنشأة" },
  },
  {
    title: { en: "Open the labour file with MOHRE", ar: "افتح ملف العمل لدى وزارة الموارد البشرية" },
    text: {
      en: "The Ministry of Human Resources and Emiratisation file is needed before any work permit. MOHRE gives a processing time of two working days.",
      ar: "ملف وزارة الموارد البشرية والتوطين مطلوب قبل أي تصريح عمل. وتذكر الوزارة أن مدة الإنجاز يوما عمل.",
    },
    authority: { en: "MOHRE", ar: "وزارة الموارد البشرية والتوطين" },
    fee: {
      en: "MOHRE lists a Ta'qeem fee of AED 406. Tax and collection charges are not included",
      ar: "تذكر الوزارة رسوم تقييم بقيمة 406 دراهم، دون الضريبة ورسوم التحصيل",
    },
    url: "https://mohre.gov.ae/en/services/issuance-of-establishment-card-2022",
    source: { en: "MOHRE: issuance of establishment card", ar: "وزارة الموارد البشرية: إصدار بطاقة منشأة" },
  },
  {
    title: { en: "Visas for you and your staff", ar: "التأشيرات لك ولموظفيك" },
    text: {
      en: "Each person needs an entry permit, a medical test, an Emirates ID and a residence permit. Staff also need a MOHRE work permit.",
      ar: "يحتاج كل شخص إلى تصريح دخول وفحص طبي وبطاقة هوية إماراتية وإقامة. ويحتاج الموظفون أيضاً إلى تصريح عمل من الوزارة.",
    },
    authority: { en: "GDRFA Dubai and MOHRE", ar: "إقامة دبي ووزارة الموارد البشرية" },
    fee: {
      en: "Entry permit AED 200 plus VAT. Residence permit AED 200, plus AED 10 Knowledge Dirham and AED 10 Innovation Dirham, and AED 500 more if applied for inside the UAE. Work permit AED 50 plus AED 250, AED 1,200 or AED 3,450 by company category. Medical test and Emirates ID are paid separately",
      ar: "تصريح الدخول 200 درهم مع الضريبة. الإقامة 200 درهم مع 10 دراهم للمعرفة و10 دراهم للابتكار، و500 درهم إضافية إذا قُدّم الطلب داخل الدولة. تصريح العمل 50 درهماً و250 أو 1,200 أو 3,450 درهماً حسب فئة الشركة. الفحص الطبي والهوية يُدفعان منفصلين",
    },
    url: "https://gdrfad.gov.ae/en/node/13924",
    source: { en: "GDRFA Dubai: residence permits for the private sector", ar: "إقامة دبي: إقامات القطاع الخاص" },
  },
  {
    title: { en: "Register for corporate tax", ar: "سجّل في ضريبة الشركات" },
    text: {
      en: "Every new company registers with the Federal Tax Authority within three months of its incorporation. The Ministry of Finance says late registration carries a AED 10,000 penalty.",
      ar: "تسجّل كل شركة جديدة لدى الهيئة الاتحادية للضرائب خلال ثلاثة أشهر من تأسيسها. وتقول وزارة المالية إن التأخر في التسجيل عليه غرامة 10,000 درهم.",
    },
    authority: { en: "Federal Tax Authority (FTA)", ar: "الهيئة الاتحادية للضرائب" },
    fee: { en: "Free", ar: "مجاني" },
    url: "https://tax.gov.ae/en/services/corporate.tax.registration.aspx",
    source: { en: "FTA: corporate tax registration", ar: "الهيئة الاتحادية للضرائب: التسجيل في ضريبة الشركات" },
  },
  {
    title: { en: "Register for VAT when you reach the threshold", ar: "سجّل في ضريبة القيمة المضافة عند بلوغ الحد" },
    text: {
      en: "VAT registration is mandatory when taxable supplies pass AED 375,000 in 12 months, and voluntary from AED 187,500.",
      ar: "التسجيل إلزامي عندما تتجاوز التوريدات الخاضعة للضريبة 375,000 درهم خلال 12 شهراً، واختياري ابتداءً من 187,500 درهم.",
    },
    authority: { en: "FTA", ar: "الهيئة الاتحادية للضرائب" },
    fee: { en: "Free", ar: "مجاني" },
    url: "https://tax.gov.ae/en/services/vat.registration.aspx",
    source: { en: "FTA: VAT registration", ar: "الهيئة الاتحادية للضرائب: التسجيل في ضريبة القيمة المضافة" },
  },
];

/* ---------------------------------------------------------------------------
 * Free zone company in Dubai. Each free zone sets its own fees, so the example
 * uses DMCC, a free zone of the Government of Dubai, from its own Schedule of Charges.
 * ------------------------------------------------------------------------ */
const dmccUrl = "https://dmcc.ae/members/support/schedule-charges";
const dmccSource: Text = { en: "DMCC: schedule of charges", ar: "مركز دبي للسلع المتعددة: جدول الرسوم" };

export const freeZoneSteps: SetupStep[] = [
  {
    title: { en: "Choose the free zone and your activities", ar: "اختر المنطقة الحرة وأنشطتك" },
    text: {
      en: "Each free zone has its own authority, activity list and prices. Compare the published prices in the complete price list further down this page.",
      ar: "لكل منطقة حرة سلطتها وقائمة أنشطتها وأسعارها. قارن الأسعار المنشورة في قائمة الأسعار الكاملة أسفل هذه الصفحة.",
    },
    authority: { en: "The free zone authority", ar: "سلطة المنطقة الحرة" },
    fee: { en: "No payment at this step", ar: "لا دفع في هذه الخطوة" },
    url: dmccUrl,
    source: dmccSource,
  },
  {
    title: { en: "Apply and register the company", ar: "قدّم الطلب وسجّل الشركة" },
    text: {
      en: "You send the application with the shareholders' documents. The free zone checks the name, the activities and the owners.",
      ar: "ترسل الطلب مع مستندات الشركاء. وتراجع المنطقة الحرة الاسم والأنشطة والملّاك.",
    },
    authority: { en: "DMCC (example)", ar: "مركز دبي للسلع المتعددة (مثال)" },
    fee: {
      en: "Application AED 1,035 and registration AED 9,020, each paid once",
      ar: "رسم الطلب 1,035 درهماً ورسم التسجيل 9,020 درهماً، يُدفع كل منهما مرة واحدة",
    },
    url: dmccUrl,
    source: dmccSource,
  },
  {
    title: { en: "Sign the articles of association", ar: "وقّع النظام الأساسي" },
    text: {
      en: "The free zone prepares the company's articles of association for the shareholders to sign.",
      ar: "تجهّز المنطقة الحرة النظام الأساسي للشركة ليوقّعه الشركاء.",
    },
    authority: { en: "DMCC (example)", ar: "مركز دبي للسلع المتعددة (مثال)" },
    fee: { en: "AED 2,020, paid once", ar: "2,020 درهماً، مرة واحدة" },
    url: dmccUrl,
    source: dmccSource,
  },
  {
    title: { en: "Take a desk or an office", ar: "استأجر مكتباً مرناً أو مكتباً" },
    text: {
      en: "Most free zones ask for a lease inside the zone. A flexi desk in a business centre is the smallest option.",
      ar: "تطلب معظم المناطق الحرة عقد إيجار داخل المنطقة. والمكتب المرن في مركز الأعمال هو أصغر خيار.",
    },
    authority: { en: "DMCC (example)", ar: "مركز دبي للسلع المتعددة (مثال)" },
    fee: {
      en: "Flexi desk AED 16,000 to AED 19,000, plus a AED 625 lease admin fee",
      ar: "المكتب المرن من 16,000 إلى 19,000 درهم، مع رسم إداري للعقد 625 درهماً",
    },
    url: dmccUrl,
    source: dmccSource,
  },
  {
    title: { en: "Receive the trade licence", ar: "استلم الرخصة التجارية" },
    text: {
      en: "The free zone issues the licence. It is renewed every year.",
      ar: "تُصدر المنطقة الحرة الرخصة، وتُجدَّد كل سنة.",
    },
    authority: { en: "DMCC (example)", ar: "مركز دبي للسلع المتعددة (مثال)" },
    fee: {
      en: "AED 20,285 a year for a standard licence, AED 50,265 for general trading",
      ar: "20,285 درهماً سنوياً للرخصة القياسية، و50,265 درهماً للتجارة العامة",
    },
    url: dmccUrl,
    source: dmccSource,
  },
  {
    title: { en: "Get the establishment card", ar: "احصل على بطاقة المنشأة" },
    text: {
      en: "In a free zone the immigration card is arranged through the free zone. It lets the company sponsor visas.",
      ar: "في المنطقة الحرة تُستخرج بطاقة المنشأة عن طريق المنطقة نفسها، وتتيح للشركة كفالة التأشيرات.",
    },
    authority: { en: "DMCC (example)", ar: "مركز دبي للسلع المتعددة (مثال)" },
    fee: { en: "AED 1,825 a year", ar: "1,825 درهماً سنوياً" },
    url: dmccUrl,
    source: dmccSource,
  },
  {
    title: { en: "Visas for you and your staff", ar: "التأشيرات لك ولموظفيك" },
    text: {
      en: "The free zone applies for the employment visa. Each person then does the medical test and the Emirates ID.",
      ar: "تتقدّم المنطقة الحرة بطلب تأشيرة العمل، ثم يُجري كل شخص الفحص الطبي ويستخرج الهوية الإماراتية.",
    },
    authority: { en: "DMCC (example)", ar: "مركز دبي للسلع المتعددة (مثال)" },
    fee: {
      en: "From AED 2,237 (1 year, applied from outside the UAE) to AED 3,407.50 (2 years, inside the UAE). Medical test and Emirates ID are extra",
      ar: "من 2,237 درهماً (سنة، والطلب من خارج الدولة) إلى 3,407.50 درهماً (سنتان، داخل الدولة). الفحص الطبي والهوية إضافيان",
    },
    url: dmccUrl,
    source: dmccSource,
  },
  {
    title: { en: "Register for corporate tax and VAT", ar: "سجّل في ضريبة الشركات والقيمة المضافة" },
    text: {
      en: "Free zone companies also register for corporate tax within three months of incorporation, and for VAT when they pass AED 375,000.",
      ar: "تسجّل شركات المناطق الحرة أيضاً في ضريبة الشركات خلال ثلاثة أشهر من تأسيسها، وفي ضريبة القيمة المضافة عند تجاوز 375,000 درهم.",
    },
    authority: { en: "Federal Tax Authority (FTA)", ar: "الهيئة الاتحادية للضرائب" },
    fee: { en: "Free", ar: "مجاني" },
    url: "https://tax.gov.ae/en/services/corporate.tax.registration.aspx",
    source: { en: "FTA: corporate tax registration", ar: "الهيئة الاتحادية للضرائب: التسجيل في ضريبة الشركات" },
  },
];

/**
 * The DMCC one-time and first-year fees that can be added up from its schedule:
 * application 1,035 + registration 9,020 + articles 2,020 + licence 20,285 + establishment card 1,825.
 */
export const dmccSetupTotal = 1035 + 9020 + 2020 + 20285 + 1825;
