/**
 * The title and short description that Google, Bing and AI assistants show
 * for each service page.
 *
 * The key (for example "family-visa") must match the `slug` in
 * `src/data/services.ts`. A service without an entry here still works:
 * its page uses the service name and its one-line summary.
 *
 * Good to know when you edit these:
 * - Title: about 45 to 50 letters. The brand name is added at the end for you.
 * - Description: about 140 to 160 letters. Say what the service is, where
 *   (Dubai), and what to do next.
 * - Write only what is true for your business. Never promise approval.
 */

export type ServiceSeo = {
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
};

export const serviceSeo: Record<string, ServiceSeo> = {
  "pro-services": {
    titleEn: "PRO Services in Dubai: Visas & Approvals",
    titleAr: "تعقيب المعاملات (PRO) في دبي: تأشيرات ورخص وموافقات",
    descriptionEn:
      "PRO services in Dubai for companies and individuals. We handle visas, labour files, licence renewals and government approvals for you. Ask us on WhatsApp.",
    descriptionAr:
      "خدمات تعقيب المعاملات الحكومية في دبي للشركات والأفراد. ننجز التأشيرات وملفات العمل وتجديد الرخص والموافقات الحكومية عنك. راسلنا عبر واتساب.",
  },
  "business-setup": {
    titleEn: "Business Setup in Dubai: Mainland & Free Zone",
    titleAr: "تأسيس شركة في دبي: البر الرئيسي والمناطق الحرة",
    descriptionEn:
      "Start a company in Dubai, mainland or free zone. We reserve the trade name, prepare the papers and get your trade licence. Ask for a full quote on WhatsApp.",
    descriptionAr:
      "أسّس شركتك في دبي في البر الرئيسي أو في منطقة حرة. نحجز الاسم التجاري ونجهّز الأوراق ونستخرج الرخصة التجارية. اطلب عرض السعر الكامل عبر واتساب.",
  },
  "municipality-services": {
    titleEn: "Dubai Municipality Approvals & Ejari",
    titleAr: "موافقات بلدية دبي وتسجيل عقد الإيجار (إيجاري)",
    descriptionEn:
      "Dubai Municipality permits and approvals, plus Ejari tenancy registration, for your shop, office or warehouse. Send us the details on WhatsApp for a quote.",
    descriptionAr:
      "تصاريح وموافقات بلدية دبي وتسجيل عقد الإيجار في نظام إيجاري لمحلك أو مكتبك أو مستودعك. أرسل لنا التفاصيل عبر واتساب لتحصل على عرض السعر.",
  },
  "vat-corporate-tax": {
    titleEn: "VAT & Corporate Tax Registration in Dubai",
    titleAr: "تسجيل ضريبة القيمة المضافة وضريبة الشركات في دبي",
    descriptionEn:
      "VAT and corporate tax registration and returns for Dubai companies, filed with the Federal Tax Authority correctly and on time. Ask us on WhatsApp for a quote.",
    descriptionAr:
      "التسجيل في ضريبة القيمة المضافة وضريبة الشركات وتقديم الإقرارات لشركات دبي لدى الهيئة الاتحادية للضرائب، بشكل صحيح وفي الموعد. راسلنا عبر واتساب.",
  },
  "accounts-auditing": {
    titleEn: "Accounting & Audit Services in Dubai",
    titleAr: "خدمات المحاسبة والتدقيق في دبي",
    descriptionEn:
      "Bookkeeping, clear monthly reports and audit reports for Dubai companies, ready for your tax return, bank or licence renewal. Message us on WhatsApp for a quote.",
    descriptionAr:
      "مسك الدفاتر وتقارير شهرية واضحة وتقارير تدقيق لشركات دبي، جاهزة للإقرار الضريبي أو البنك أو تجديد الرخصة. راسلنا عبر واتساب لتحصل على عرض السعر.",
  },
  "employment-visa": {
    titleEn: "Employment Visa in Dubai & UAE Work Permit",
    titleAr: "تأشيرة العمل في دبي: تصريح العمل والإقامة",
    descriptionEn:
      "UAE employment visas for your staff in Dubai: work permit, entry permit, medical test, Emirates ID and residence visa. Ask on WhatsApp for documents and price.",
    descriptionAr:
      "تأشيرات العمل لموظفيك في دبي: تصريح العمل وإذن الدخول والفحص الطبي والهوية الإماراتية والإقامة. راسلنا عبر واتساب لمعرفة المستندات والسعر.",
  },
  "family-visa": {
    titleEn: "Family Visa in Dubai: Wife, Kids & Parents",
    titleAr: "تأشيرة العائلة في دبي: إقامة الزوجة والأبناء والوالدين",
    descriptionEn:
      "Sponsor your wife, husband, children or parents for a UAE family residence visa in Dubai. See the documents and the steps, then ask us on WhatsApp for the price.",
    descriptionAr:
      "اكفل زوجتك أو زوجك أو أبناءك أو والديك للحصول على إقامة عائلية في دبي. اطّلع على المستندات والخطوات ثم راسلنا عبر واتساب لمعرفة السعر.",
  },
  "golden-visa": {
    titleEn: "UAE Golden Visa: Application Help in Dubai",
    titleAr: "الإقامة الذهبية في الإمارات: مساعدة في التقديم من دبي",
    descriptionEn:
      "Apply for the UAE Golden Visa with help from Dubai. We check which group fits you (investor, business owner, professional or student) and prepare your file.",
    descriptionAr:
      "قدّم على الإقامة الذهبية الإماراتية بمساعدتنا من دبي. نحدّد الفئة المناسبة لك (مستثمر أو صاحب عمل أو مهني أو طالب) ونجهّز ملفك. راسلنا عبر واتساب.",
  },
  "visa-renewal-cancellation": {
    titleEn: "Visa Renewal & Cancellation in Dubai, UAE",
    titleAr: "تجديد وإلغاء الإقامة والتأشيرات في دبي",
    descriptionEn:
      "Renew a UAE residence visa before it ends, or cancel it the right way when someone leaves. Visa renewal and cancellation help in Dubai. Ask us on WhatsApp.",
    descriptionAr:
      "جدّد إقامتك قبل انتهائها أو ألغِها بالطريقة الصحيحة عند مغادرة أحد الأشخاص. خدمات تجديد وإلغاء الإقامات والتأشيرات في دبي. راسلنا عبر واتساب.",
  },
  "emirates-id": {
    titleEn: "Emirates ID Dubai: New, Renewal & Replacement",
    titleAr: "الهوية الإماراتية في دبي: إصدار وتجديد وبدل فاقد",
    descriptionEn:
      "Emirates ID help in Dubai: new card, renewal, or replacement for a lost or damaged card. We type the application and follow up. Ask us on WhatsApp for the price.",
    descriptionAr:
      "خدمات الهوية الإماراتية في دبي: إصدار بطاقة جديدة أو تجديدها أو بدل فاقد أو تالف. نطبع الطلب ونتابعه حتى الاستلام. راسلنا عبر واتساب لمعرفة السعر.",
  },
  "medical-insurance": {
    titleEn: "Visa Medical Test & Health Insurance in Dubai",
    titleAr: "الفحص الطبي للإقامة والتأمين الصحي في دبي",
    descriptionEn:
      "Visa medical fitness test booking and health insurance that meets the residence visa rules in Dubai. Message us on WhatsApp for the documents and the price.",
    descriptionAr:
      "حجز فحص اللياقة الطبية للإقامة وتأمين صحي يطابق شروط الإقامة في دبي. نخبرك بالمكان والموعد. راسلنا عبر واتساب لمعرفة المستندات المطلوبة والسعر.",
  },
  "typing-document-clearing": {
    titleEn: "Typing & Document Clearing Services in Dubai",
    titleAr: "خدمات الطباعة وتخليص المعاملات في دبي",
    descriptionEn:
      "Typing and document clearing in Dubai. We type your applications correctly, check your papers and submit them to the right government office. Ask on WhatsApp.",
    descriptionAr:
      "الطباعة وتخليص المعاملات في دبي. نطبع طلباتك بشكل صحيح ونراجع أوراقك ونقدّمها إلى الجهة الحكومية المختصة. راسلنا عبر واتساب لمعرفة السعر.",
  },
  "legal-translation": {
    titleEn: "Legal Translation in Dubai: Arabic & English",
    titleAr: "الترجمة القانونية في دبي: عربي وإنجليزي",
    descriptionEn:
      "Legal translation between Arabic and English in Dubai for courts, ministries and embassies, stamped by a Ministry of Justice licensed translator. Ask on WhatsApp.",
    descriptionAr:
      "ترجمة قانونية بين العربية والإنجليزية في دبي للمحاكم والوزارات والسفارات، بختم مترجم مرخّص من وزارة العدل. راسلنا عبر واتساب لمعرفة السعر.",
  },
  "certificate-attestation": {
    titleEn: "Certificate & MOFA Attestation in Dubai",
    titleAr: "تصديق الشهادات في دبي وتصديق وزارة الخارجية",
    descriptionEn:
      "Degree, birth and marriage certificate attestation for use in the UAE, including the MOFA stamp. We manage the full chain from Dubai. Ask us on WhatsApp.",
    descriptionAr:
      "تصديق الشهادات الدراسية وشهادات الميلاد وعقود الزواج للاستخدام في الإمارات، ومنها ختم وزارة الخارجية. ندير السلسلة كاملة من دبي. راسلنا عبر واتساب.",
  },
  "court-notary": {
    titleEn: "Notary & Power of Attorney Services in Dubai",
    titleAr: "خدمات الكاتب العدل والوكالات في دبي",
    descriptionEn:
      "Power of attorney, company agreements and other papers drafted and notarised in Dubai. We arrange the notary appointment and guide you. Ask us on WhatsApp.",
    descriptionAr:
      "صياغة وتوثيق الوكالات وعقود الشركات وغيرها من الأوراق لدى الكاتب العدل في دبي. نحجز الموعد ونرشدك خطوة بخطوة. راسلنا عبر واتساب لمعرفة السعر.",
  },
  "wps-payroll": {
    titleEn: "WPS & Payroll Services in Dubai, UAE",
    titleAr: "نظام حماية الأجور (WPS) وخدمات الرواتب في دبي",
    descriptionEn:
      "Pay your staff through the UAE Wages Protection System (WPS) every month, on time and without fines. WPS and payroll help for Dubai companies. Ask on WhatsApp.",
    descriptionAr:
      "ادفع رواتب موظفيك عبر نظام حماية الأجور (WPS) كل شهر في موعدها ومن دون غرامات. خدمات حماية الأجور والرواتب لشركات دبي. راسلنا عبر واتساب.",
  },
  "bank-account-opening": {
    titleEn: "Corporate Bank Account Opening in Dubai",
    titleAr: "فتح حساب بنكي للشركات في دبي",
    descriptionEn:
      "Open a company bank account in Dubai. We prepare your file, suggest banks that fit your business and stay with you through the process. Ask us on WhatsApp.",
    descriptionAr:
      "افتح حساباً بنكياً لشركتك في دبي. نجهّز ملفك ونقترح البنوك المناسبة لنشاطك ونبقى معك حتى نهاية الإجراءات. راسلنا عبر واتساب لمعرفة السعر.",
  },
  "trademark-registration": {
    titleEn: "Trademark Registration in Dubai, UAE",
    titleAr: "تسجيل العلامة التجارية في الإمارات من دبي",
    descriptionEn:
      "Register your brand name and logo as a UAE trademark. We check if the mark is free, file with the Ministry of Economy and follow up. Ask us on WhatsApp.",
    descriptionAr:
      "سجّل اسم علامتك وشعارك علامةً تجارية في الإمارات. نتحقق من توفر العلامة ونقدّم الطلب لدى وزارة الاقتصاد ونتابعه حتى صدور الشهادة. راسلنا عبر واتساب.",
  },
  "company-liquidation": {
    titleEn: "Company Liquidation & Closure in Dubai",
    titleAr: "تصفية الشركات وإلغاء الرخصة التجارية في دبي",
    descriptionEn:
      "Close your Dubai company the right way: liquidation, trade licence cancellation and staff visa cancellation, with no fines or open files left. Ask on WhatsApp.",
    descriptionAr:
      "أغلق شركتك في دبي بالطريقة الصحيحة: التصفية وإلغاء الرخصة التجارية وإلغاء تأشيرات الموظفين، من دون غرامات أو ملفات مفتوحة. راسلنا عبر واتساب.",
  },
};
