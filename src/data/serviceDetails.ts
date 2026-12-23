/**
 * Longer text for each service page: what it is, who it is for, the steps
 * and a few questions.
 *
 * The key (for example "business-setup") must match the `slug` in
 * `src/data/services.ts`. A service without an entry here still works:
 * its page uses the short line and the general steps at the bottom.
 */

export type ServiceFaq = { qEn: string; aEn: string; qAr: string; aAr: string };

export type ServiceDetail = {
  aboutEn: string;
  aboutAr: string;
  whoForEn: string[];
  whoForAr: string[];
  stepsEn: string[];
  stepsAr: string[];
  faqs: ServiceFaq[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "business-setup": {
    aboutEn:
      "Starting a company in Dubai begins with choosing the right licence and setup route. Mainland and free zone options have different rules, costs and permissions. We discuss your planned activity, explain the options, help prepare the documents and guide you through the application.",
    aboutAr:
      "يبدأ تأسيس الشركة في دبي باختيار الرخصة ومسار التأسيس المناسب. تختلف خيارات البر الرئيسي والمناطق الحرة في الشروط والتكاليف والصلاحيات. نناقش نشاطك المقترح، ونوضح الخيارات، ونساعدك في تجهيز المستندات ومتابعة إجراءات الطلب.",
    whoForEn: [
      "People starting their first business in Dubai",
      "Owners abroad who want a company in the UAE",
      "Freelancers who need a licence to work and send invoices",
    ],
    whoForAr: [
      "من يبدأ مشروعه الأول في دبي",
      "أصحاب الأعمال في الخارج الراغبون في شركة داخل الإمارات",
      "المستقلون الذين يحتاجون رخصة للعمل وإصدار الفواتير",
    ],
    stepsEn: [
      "Tell us what your business will do. We discuss suitable mainland or free zone options and prepare a clear quote.",
      "Send us photos of your documents on WhatsApp.",
      "We reserve the company name and get the first approval.",
      "We prepare the company agreement and the office or desk contract.",
      "You pay the government fees and receive your trade licence.",
    ],
    stepsAr: [
      "أخبرنا عن نشاط شركتك. نناقش خيارات البر الرئيسي أو المنطقة الحرة المناسبة ونجهّز عرض سعر واضحاً.",
      "أرسل لنا صور مستنداتك عبر واتساب.",
      "نحجز الاسم التجاري ونحصل على الموافقة المبدئية.",
      "نجهّز عقد التأسيس وعقد المكتب أو المكتب المشترك.",
      "تدفع الرسوم الحكومية وتستلم رخصتك التجارية.",
    ],
    faqs: [
      {
        qEn: "Mainland or free zone: which one is better?",
        aEn: "It depends on your work. A mainland company can trade anywhere in the UAE. A free zone company is often simpler and can cost less, but it has limits on trading inside the UAE. Tell us about your business and we will explain the best choice.",
        qAr: "البر الرئيسي أم المنطقة الحرة: أيهما أفضل؟",
        aAr: "يعتمد ذلك على طبيعة عملك. شركة البر الرئيسي يمكنها العمل في أي مكان داخل الإمارات. شركة المنطقة الحرة غالباً أبسط وقد تكون أقل تكلفة، لكن عليها قيود في التعامل داخل الدولة. أخبرنا عن نشاطك ونشرح لك الخيار الأنسب.",
      },
      {
        qEn: "What happens during the free consultation?",
        aEn: "We discuss your planned activity, compare suitable mainland and free zone routes, and explain likely documents, next steps and costs. Your quote shows our service fee separately from government fees.",
        qAr: "ماذا تشمل الاستشارة المجانية؟",
        aAr: "نناقش نشاطك المقترح، ونقارن خيارات البر الرئيسي والمناطق الحرة المناسبة، ونوضح المستندات المتوقعة والخطوات والتكاليف. نعرض رسوم خدماتنا منفصلة عن الرسوم الحكومية في عرض السعر.",
      },
      {
        qEn: "How long does it take to set up a company?",
        aEn: "Timing depends on the business activity, licensing authority, documents and required approvals. We explain the expected timing after reviewing your case.",
        qAr: "كم يستغرق تأسيس الشركة؟",
        aAr: "تعتمد المدة على النشاط التجاري وجهة الترخيص والمستندات والموافقات المطلوبة. نوضح المدة المتوقعة بعد مراجعة حالتك.",
      },
      {
        qEn: "Do I need a local partner?",
        aEn: "It depends on your activity and licensing authority. Some activities may have special ownership requirements, so we check the current rules for your activity before you proceed.",
        qAr: "هل أحتاج إلى شريك محلي؟",
        aAr: "يعتمد ذلك على نشاطك وجهة الترخيص. قد تخضع بعض الأنشطة لمتطلبات خاصة بشأن الملكية، لذلك نتحقق من الشروط الحالية لنشاطك قبل البدء.",
      },
    ],
  },

  "pro-services": {
    aboutEn:
      "A PRO (Public Relations Officer) handles a company's government paperwork. This includes visas, labour files, licence renewals and approvals. We act as your PRO. We go to the offices, submit the papers and follow up until the job is done. Use us for one job, or for all the renewals of your company through the year. Send your trade licence on WhatsApp and we reply with the documents we need and the full price in writing before you pay.",
    aboutAr:
      "مندوب العلاقات العامة (المعقّب) هو من ينجز معاملات الشركة لدى الجهات الحكومية، مثل التأشيرات وملفات العمل وتجديد الرخص والموافقات. نقوم نحن بهذا الدور عنك: نراجع الجهات، ونقدّم الأوراق، ونتابع حتى تنتهي المعاملة. يمكنك الاستعانة بنا لمعاملة واحدة، أو لجميع تجديدات شركتك على مدار السنة. أرسل رخصتك التجارية عبر واتساب، ونردّ عليك بالمستندات المطلوبة والسعر الكامل مكتوباً قبل أن تدفع.",
    whoForEn: [
      "Contracting and technical services companies that renew labour cards and staff visas through the year",
      "Cleaning companies that want one monthly arrangement for visas, labour files and salary files",
      "Restaurants, cafés, salons and laundries renewing a trade licence and staff visas",
      "Transport and trading companies with a licence renewal coming up",
      "Small companies with no PRO of their own",
      "Companies that need one-time help with an approval",
    ],
    whoForAr: [
      "شركات المقاولات والخدمات الفنية التي تجدّد بطاقات العمل وإقامات الموظفين على مدار السنة",
      "شركات التنظيف التي تريد ترتيباً شهرياً واحداً للإقامات وملفات العمل وملفات الرواتب",
      "المطاعم والمقاهي والصالونات والمغاسل التي تجدّد الرخصة التجارية وإقامات الموظفين",
      "شركات النقل والشركات التجارية التي اقترب موعد تجديد رخصتها",
      "الشركات الصغيرة التي ليس لديها معقّب خاص",
      "الشركات التي تحتاج مساعدة لمرة واحدة في موافقة معيّنة",
    ],
    stepsEn: [
      "Tell us what you need done.",
      "We list the documents and give you our fee and the government fee.",
      "Send the documents on WhatsApp or hand them to us.",
      "We submit the work and send you updates.",
      "You receive the finished papers.",
    ],
    stepsAr: [
      "أخبرنا بالمعاملة المطلوبة.",
      "نحدّد لك المستندات ونعطيك رسومنا والرسوم الحكومية.",
      "أرسل المستندات عبر واتساب أو سلّمها لنا.",
      "نقدّم المعاملة ونرسل لك التحديثات.",
      "تستلم أوراقك جاهزة.",
    ],
    faqs: [
      {
        // TODO owner: confirm you offer both pay-per-job and a monthly plan
        qEn: "Can I pay per job, or do I need a monthly plan?",
        aEn: "You can do either. Pay for one job when you need it, or ask us about a monthly plan if you have regular work.",
        qAr: "هل أدفع لكل معاملة أم أحتاج اشتراكاً شهرياً؟",
        aAr: "كلاهما ممكن. ادفع مقابل معاملة واحدة عند الحاجة، أو اسألنا عن الاشتراك الشهري إذا كانت معاملاتك مستمرة.",
      },
      {
        qEn: "Do I have to come with you to the government office?",
        aEn: "For most work, no. Some steps need the owner in person, such as a signature or fingerprints. We tell you before we start.",
        qAr: "هل يجب أن أحضر معكم إلى الجهة الحكومية؟",
        aAr: "في معظم المعاملات لا. بعض الخطوات تتطلب حضور المالك شخصياً، مثل التوقيع أو البصمة. نخبرك بذلك قبل البدء.",
      },
      {
        qEn: "How do I get a price for PRO work?",
        aEn: "Send us your trade licence on WhatsApp and tell us the job. We reply with the documents we need and the full price in writing. The government fees are shown separately from our fee, and you see the price before you pay anything.",
        qAr: "كيف أحصل على سعر لمعاملات التعقيب؟",
        aAr: "أرسل لنا رخصتك التجارية عبر واتساب وأخبرنا بالمعاملة المطلوبة. نردّ عليك بالمستندات المطلوبة والسعر الكامل مكتوباً. نعرض الرسوم الحكومية منفصلة عن رسومنا، وترى السعر قبل أن تدفع أي مبلغ.",
      },
      {
        qEn: "Can you look after all our renewals through the year?",
        aEn: "Yes. Send us the expiry dates of your trade licence, tenancy contract (Ejari), establishment card and staff visas. We keep the dates on your file and message you before each one. Every job is still priced in writing before it starts.",
        qAr: "هل يمكنكم متابعة جميع تجديدات شركتنا على مدار السنة؟",
        aAr: "نعم. أرسل لنا تواريخ انتهاء الرخصة التجارية وعقد الإيجار (إيجاري) وبطاقة المنشأة وإقامات الموظفين. نحفظ التواريخ في ملفك ونراسلك قبل كل موعد. ومع ذلك نرسل سعر كل معاملة مكتوباً قبل البدء بها.",
      },
      {
        qEn: "What does a PRO usually handle for a contracting, cleaning or restaurant company?",
        aEn: "Mostly the same yearly list: the trade licence renewal, the tenancy contract (Ejari), the establishment card, work permits and labour contracts, staff visas and Emirates IDs, and the monthly salary file. Some activities also need an approval from another authority. We tell you which one before we start.",
        qAr: "ما المعاملات التي يتولاها المعقّب عادةً لشركة مقاولات أو تنظيف أو لمطعم؟",
        aAr: "القائمة السنوية متشابهة في الغالب: تجديد الرخصة التجارية، وعقد الإيجار (إيجاري)، وبطاقة المنشأة، وتصاريح وعقود العمل، وإقامات الموظفين وهوياتهم، وملف الرواتب الشهري. بعض الأنشطة تحتاج أيضاً إلى موافقة من جهة أخرى، ونخبرك بها قبل البدء.",
      },
    ],
  },

  "trade-license-renewal": {
    aboutEn:
      "A trade licence has an expiry date, and a company must renew it to keep working. We check your licence, your tenancy contract and any approval your activity needs. Then we submit the renewal and send you the new licence.",
    aboutAr:
      "للرخصة التجارية تاريخ انتهاء، وعلى الشركة تجديدها لتواصل عملها. نراجع رخصتك وعقد الإيجار وأي موافقة يحتاجها نشاطك، ثم نقدّم طلب التجديد ونرسل لك الرخصة الجديدة.",
    whoForEn: [
      "Companies whose licence expires soon",
      "Companies whose licence has already expired",
      "Owners who want one person to follow the renewal every year",
    ],
    whoForAr: [
      "الشركات التي تقترب رخصتها من الانتهاء",
      "الشركات التي انتهت رخصتها",
      "أصحاب الأعمال الذين يريدون من يتابع التجديد كل عام",
    ],
    stepsEn: [
      "Send us a copy of your trade licence.",
      "We check the expiry date, the Ejari and any approval you need.",
      "We send you the full price, with government fees shown separately.",
      "We submit the renewal and follow it up.",
      "You receive the renewed licence.",
    ],
    stepsAr: [
      "أرسل لنا صورة من رخصتك التجارية.",
      "نراجع تاريخ الانتهاء وعقد إيجاري والموافقات المطلوبة.",
      "نرسل لك السعر الكامل مع توضيح الرسوم الحكومية بشكل منفصل.",
      "نقدّم طلب التجديد ونتابعه.",
      "تستلم الرخصة المجدّدة.",
    ],
    faqs: [
      {
        qEn: "Can you renew an expired trade licence?",
        aEn: "Send us a copy of the licence. We check its status and tell you what must be paid and which papers are missing before you decide.",
        qAr: "هل يمكنكم تجديد رخصة منتهية؟",
        aAr: "أرسل لنا صورة الرخصة، وسنراجع حالتها ونخبرك بالمبالغ المطلوبة والمستندات الناقصة قبل أن تقرّر.",
      },
    ],
  },

  "company-amendments": {
    aboutEn:
      "When something changes in your company, the licence must show it. Examples are a new partner, a new activity, a new trade name, a new manager or a new address. We tell you which papers the change needs, prepare them and submit the request.",
    aboutAr:
      "عندما يتغيّر شيء في شركتك يجب أن يظهر ذلك في الرخصة، مثل دخول شريك جديد أو إضافة نشاط أو تغيير الاسم التجاري أو المدير أو العنوان. نوضّح لك المستندات المطلوبة للتعديل ونجهّزها ونقدّم الطلب.",
    whoForEn: [
      "Companies adding or removing a partner",
      "Companies adding or changing an activity",
      "Companies changing their name, manager or address",
    ],
    whoForAr: [
      "الشركات التي تضيف شريكاً أو تخرج شريكاً",
      "الشركات التي تضيف نشاطاً أو تغيّره",
      "الشركات التي تغيّر اسمها أو مديرها أو عنوانها",
    ],
    stepsEn: [
      "Tell us what you want to change and send your licence copy.",
      "We tell you the papers, the approvals and the full price.",
      "We prepare the documents for signature.",
      "We submit the request and follow it up.",
      "You receive the updated licence.",
    ],
    stepsAr: [
      "أخبرنا بالتعديل المطلوب وأرسل صورة الرخصة.",
      "نوضّح لك المستندات والموافقات والسعر الكامل.",
      "نجهّز المستندات للتوقيع.",
      "نقدّم الطلب ونتابعه.",
      "تستلم الرخصة المعدّلة.",
    ],
    faqs: [
      {
        qEn: "Can I make two changes at the same time?",
        aEn: "Often yes, but it depends on the changes. Tell us all of them together, and we will tell you whether they can go in one request.",
        qAr: "هل يمكنني إجراء تعديلين في الوقت نفسه؟",
        aAr: "غالباً نعم، لكن ذلك يعتمد على نوع التعديلات. أخبرنا بها كلها وسنوضّح لك إن كان يمكن تقديمها في طلب واحد.",
      },
    ],
  },

  "ejari-registration": {
    aboutEn:
      "Ejari is the system of Dubai Land Department that registers tenancy contracts in Dubai. You need the Ejari certificate for many other jobs, such as a trade licence or a family visa. We check your contract, prepare the request and send you the certificate.",
    aboutAr:
      "إيجاري هو نظام دائرة الأراضي والأملاك في دبي لتسجيل عقود الإيجار. تحتاج شهادة إيجاري في معاملات كثيرة مثل الرخصة التجارية وتأشيرة العائلة. نراجع عقدك ونجهّز الطلب ونرسل لك الشهادة.",
    whoForEn: [
      "Tenants with a new or renewed contract",
      "Companies that need Ejari for a trade licence",
      "People who move out and must cancel an old Ejari",
    ],
    whoForAr: [
      "المستأجرون الذين لديهم عقد جديد أو مجدّد",
      "الشركات التي تحتاج إيجاري للرخصة التجارية",
      "من ينتقلون من المكان ويحتاجون إلى إلغاء إيجاري القديم",
    ],
    stepsEn: [
      "Send us your signed tenancy contract.",
      "We check the details and tell you what is missing.",
      "We send you the full price.",
      "We submit the request, or tell you if you must visit a centre.",
      "You receive the Ejari certificate.",
    ],
    stepsAr: [
      "أرسل لنا عقد الإيجار الموقّع.",
      "نراجع البيانات ونخبرك بما ينقص.",
      "نرسل لك السعر الكامل.",
      "نقدّم الطلب أو نخبرك إذا كان عليك زيارة مركز.",
      "تستلم شهادة إيجاري.",
    ],
    faqs: [
      {
        qEn: "Is Ejari only for Dubai?",
        aEn: "Yes. Ejari registers tenancy contracts for property in Dubai. A contract in another emirate is registered with the authority of that emirate.",
        qAr: "هل إيجاري خاص بدبي فقط؟",
        aAr: "نعم. يسجّل نظام إيجاري عقود الإيجار للعقارات في دبي. أما العقد في إمارة أخرى فيُسجَّل لدى الجهة المختصة في تلك الإمارة.",
      },
    ],
  },

  "investor-partner-visa": {
    aboutEn:
      "An investor or partner visa is a residence visa for a person who owns a company or a share in one. We check your licence and your share papers first. Then we prepare the application, the medical test and the Emirates ID steps. The authority makes the decision.",
    aboutAr:
      "تأشيرة المستثمر أو الشريك هي تأشيرة إقامة لمن يملك شركة أو حصة فيها. نراجع أولاً الرخصة وأوراق الحصص، ثم نجهّز الطلب وخطوات الفحص الطبي والهوية الإماراتية. والقرار للجهة المختصة.",
    whoForEn: [
      "Owners of a new company",
      "Partners who hold a share in a company",
      "Owners who want to renew their residence",
    ],
    whoForAr: [
      "أصحاب الشركات الجديدة",
      "الشركاء الذين يملكون حصة في شركة",
      "أصحاب الشركات الذين يريدون تجديد إقامتهم",
    ],
    stepsEn: [
      "Send us your licence, share papers and passport copy.",
      "We check whether your papers fit the rules.",
      "We send you the full price and the document list.",
      "We submit the application and guide you through the medical test and Emirates ID.",
      "You receive the decision and the residence details.",
    ],
    stepsAr: [
      "أرسل لنا الرخصة وأوراق الحصص وصورة جواز السفر.",
      "نراجع مدى توافق أوراقك مع الشروط.",
      "نرسل لك السعر الكامل وقائمة المستندات.",
      "نقدّم الطلب ونرشدك في الفحص الطبي والهوية الإماراتية.",
      "تستلم القرار وبيانات الإقامة.",
    ],
    faqs: [
      {
        qEn: "Is an investor visa the same as a Golden Visa?",
        aEn: "No. They are different residence permits with different conditions. Tell us about your company, and we will explain which one fits your case.",
        qAr: "هل تأشيرة المستثمر هي نفسها الإقامة الذهبية؟",
        aAr: "لا. هما نوعان مختلفان من الإقامة ولكل منهما شروطه. أخبرنا عن شركتك وسنوضّح لك ما يناسب حالتك.",
      },
    ],
  },

  "municipality-services": {
    aboutEn:
      "Many businesses need a permit before they can open or change their place. Examples are food shops, salons, signboards and fit-out work. Your tenancy contract must also be registered in Ejari. We prepare these requests, submit them and follow up for you.",
    aboutAr:
      "تحتاج أنشطة كثيرة إلى تصريح قبل افتتاح المكان أو تعديله، مثل محلات الأغذية والصالونات واللوحات الإعلانية وأعمال الديكور. كما يجب تسجيل عقد الإيجار في نظام إيجاري. نجهّز هذه الطلبات ونقدّمها ونتابعها عنك.",
    whoForEn: [
      "Shops, restaurants, salons and warehouses",
      "Companies moving to a new office",
      "Tenants who need an Ejari certificate",
    ],
    whoForAr: [
      "المحلات والمطاعم والصالونات والمستودعات",
      "الشركات التي تنتقل إلى مكتب جديد",
      "المستأجرون الذين يحتاجون شهادة إيجاري",
    ],
    stepsEn: [
      "Tell us about your place and what you plan to do there.",
      "We tell you which permit you need and the cost.",
      "Send us the documents.",
      "We submit the request and answer any questions from the office.",
      "You receive the permit or certificate.",
    ],
    stepsAr: [
      "أخبرنا عن المكان وما تنوي فعله فيه.",
      "نحدّد لك التصريح المطلوب وتكلفته.",
      "أرسل لنا المستندات.",
      "نقدّم الطلب ونردّ على استفسارات الجهة المختصة.",
      "تستلم التصريح أو الشهادة.",
    ],
    faqs: [
      {
        qEn: "What is Ejari?",
        aEn: "Ejari is the system that registers tenancy contracts in Dubai. You need the Ejari certificate for your trade licence, visas and utility connections.",
        qAr: "ما هو إيجاري؟",
        aAr: "إيجاري هو نظام تسجيل عقود الإيجار في دبي. تحتاج شهادة إيجاري للرخصة التجارية والتأشيرات وتوصيل الخدمات.",
      },
      {
        qEn: "Which permit does my business need?",
        aEn: "It depends on your activity and your place. Send us your trade licence and a few photos of the place, and we will tell you.",
        qAr: "ما التصريح الذي يحتاجه نشاطي؟",
        aAr: "يعتمد ذلك على نشاطك ومكانك. أرسل لنا الرخصة التجارية وبعض الصور للمكان وسنخبرك.",
      },
    ],
  },

  "vat-corporate-tax": {
    aboutEn:
      "Companies in the UAE must follow two main tax rules: VAT and corporate tax. You may need to register, keep records and file returns by fixed dates. Late or wrong filing can lead to fines. We register you, prepare your returns and file them on time.",
    aboutAr:
      "على الشركات في الإمارات الالتزام بنظامين ضريبيين رئيسيين: ضريبة القيمة المضافة وضريبة الشركات. قد يلزمك التسجيل وحفظ السجلات وتقديم الإقرارات في مواعيد محددة. التأخير أو الخطأ في التقديم قد يؤدي إلى غرامات. نسجّل شركتك ونعدّ إقراراتك ونقدّمها في موعدها.",
    whoForEn: [
      "New companies that need to register for tax",
      "Businesses that want their VAT returns filed for them",
      "Owners who got a tax notice and are not sure what to do",
    ],
    whoForAr: [
      "الشركات الجديدة التي تحتاج إلى التسجيل الضريبي",
      "الأعمال التي تريد من يقدّم إقرارات القيمة المضافة عنها",
      "أصحاب الأعمال الذين وصلهم إشعار ضريبي ولا يعرفون ما المطلوب",
    ],
    stepsEn: [
      "Send us your trade licence and basic numbers.",
      "We check which registrations you need.",
      "We register your company with the Federal Tax Authority.",
      "We prepare each return and show it to you first.",
      "After you approve, we file it and send you the receipt.",
    ],
    stepsAr: [
      "أرسل لنا رخصتك التجارية والأرقام الأساسية.",
      "نتحقق من التسجيلات المطلوبة منك.",
      "نسجّل شركتك لدى الهيئة الاتحادية للضرائب.",
      "نعدّ كل إقرار ونعرضه عليك أولاً.",
      "بعد موافقتك نقدّمه ونرسل لك الإيصال.",
    ],
    faqs: [
      {
        qEn: "Does every company need to register for VAT?",
        aEn: "No. It depends on how much you sell in a year. We look at your numbers and tell you if you must register, may register, or do not need to.",
        qAr: "هل يجب على كل شركة التسجيل في ضريبة القيمة المضافة؟",
        aAr: "لا. يعتمد ذلك على حجم مبيعاتك السنوية. نراجع أرقامك ونخبرك إن كان التسجيل إلزامياً أو اختيارياً أو غير مطلوب.",
      },
      {
        // TODO owner: confirm this matches the current corporate tax registration rules
        qEn: "Do small companies need to register for corporate tax?",
        aEn: "In most cases yes. Companies must register even when no tax is due. We check your case and handle the registration.",
        qAr: "هل تحتاج الشركات الصغيرة إلى التسجيل في ضريبة الشركات؟",
        aAr: "في معظم الحالات نعم، يجب التسجيل حتى لو لم تكن هناك ضريبة مستحقة. ندرس حالتك ونتولى التسجيل.",
      },
    ],
  },

  "accounts-auditing": {
    // TODO owner: confirm whether audits are done in-house or through a partner auditor
    aboutEn:
      "Good accounts show you how your business is doing. They are also needed for tax returns, bank requests and some licence renewals. We record your sales and costs, prepare clear reports, and arrange an audit by a licensed auditor when you need one.",
    aboutAr:
      "الحسابات المنظمة تبيّن لك وضع عملك الحقيقي، وهي مطلوبة أيضاً للإقرارات الضريبية وطلبات البنوك وبعض تجديدات الرخص. نسجّل مبيعاتك ومصروفاتك، ونعدّ تقارير واضحة، ونرتّب تقرير التدقيق لدى مدقق مرخّص عند الحاجة.",
    whoForEn: [
      "Small businesses with no accountant",
      "Companies that need an audit report for a free zone or a bank",
      "Owners who want simple monthly numbers",
    ],
    whoForAr: [
      "الأعمال الصغيرة التي ليس لديها محاسب",
      "الشركات التي تحتاج تقرير تدقيق للمنطقة الحرة أو للبنك",
      "أصحاب الأعمال الذين يريدون أرقاماً شهرية مبسّطة",
    ],
    stepsEn: [
      "Send us your invoices, receipts and bank statements.",
      "We record everything and ask about anything unclear.",
      "We send you a simple report.",
      "If you need an audit, we prepare the file for the auditor.",
    ],
    stepsAr: [
      "أرسل لنا الفواتير والإيصالات وكشوف الحساب البنكي.",
      "نسجّل كل شيء ونسألك عما هو غير واضح.",
      "نرسل لك تقريراً مبسّطاً.",
      "إذا احتجت إلى تدقيق، نجهّز الملف للمدقق.",
    ],
    faqs: [
      {
        qEn: "Can I send my papers by WhatsApp?",
        aEn: "Yes. Clear photos or PDF files are fine. For large files we can agree on email or a shared folder.",
        qAr: "هل يمكنني إرسال أوراقي عبر واتساب؟",
        aAr: "نعم. الصور الواضحة أو ملفات PDF كافية. للملفات الكبيرة يمكن أن نتفق على البريد الإلكتروني أو مجلد مشترك.",
      },
      {
        qEn: "How often do you update my accounts?",
        aEn: "Monthly, every three months or once a year. You choose what fits your business.",
        qAr: "كم مرة تحدّثون حساباتي؟",
        aAr: "شهرياً أو كل ثلاثة أشهر أو مرة في السنة. تختار ما يناسب عملك.",
      },
    ],
  },

  "employment-visa": {
    aboutEn:
      "A company must sponsor each worker it hires. The process has several steps: work permit, entry permit, medical test, Emirates ID and the residence visa. We handle each step and tell you when the employee needs to be present. If you are hiring several workers at once, send the whole list in one message and we plan the steps for the group. You get the full price in writing before you pay.",
    aboutAr:
      "على الشركة كفالة كل موظف تعيّنه. تمرّ المعاملة بعدة خطوات: تصريح العمل، إذن الدخول، الفحص الطبي، الهوية الإماراتية، ثم الإقامة. نتولى كل خطوة ونخبرك متى يلزم حضور الموظف. إذا كنت توظّف عدة عمال دفعة واحدة، أرسل القائمة كاملة في رسالة واحدة ونرتّب الخطوات للمجموعة كلها. يصلك السعر الكامل مكتوباً قبل أن تدفع.",
    whoForEn: [
      "Contracting, technical services and cleaning companies hiring several workers at once",
      "Restaurants, cafés, salons and laundries adding staff",
      "Transport companies getting visas for drivers",
      "Companies hiring staff from outside the UAE",
      "Companies hiring someone already in the UAE",
      "New companies getting visas for the owners and first staff",
    ],
    whoForAr: [
      "شركات المقاولات والخدمات الفنية والتنظيف التي توظّف عدة عمال دفعة واحدة",
      "المطاعم والمقاهي والصالونات والمغاسل التي تضيف موظفين",
      "شركات النقل التي تستخرج تأشيرات للسائقين",
      "الشركات التي توظّف من خارج الإمارات",
      "الشركات التي توظّف شخصاً موجوداً داخل الدولة",
      "الشركات الجديدة التي تستخرج تأشيرات الملّاك والموظفين الأوائل",
    ],
    stepsEn: [
      "Send us the employee's passport copy and photo.",
      "We apply for the work permit and the entry permit.",
      "The employee does the medical test and fingerprints for the Emirates ID.",
      "We submit the residence visa and the labour contract.",
      "You receive the visa and the Emirates ID.",
    ],
    stepsAr: [
      "أرسل لنا صورة جواز سفر الموظف وصورته الشخصية.",
      "نقدّم طلب تصريح العمل وإذن الدخول.",
      "يُجري الموظف الفحص الطبي وبصمة الهوية الإماراتية.",
      "نقدّم طلب الإقامة وعقد العمل.",
      "تستلم الإقامة والهوية الإماراتية.",
    ],
    faqs: [
      {
        qEn: "Can you do the visa if the person is already in the UAE?",
        aEn: "Yes. In many cases the visa can be changed without leaving the country. We check the person's current status first.",
        qAr: "هل يمكن إصدار التأشيرة والشخص موجود داخل الإمارات؟",
        aAr: "نعم. في حالات كثيرة يمكن تعديل الوضع دون مغادرة الدولة. نتحقق أولاً من وضع الشخص الحالي.",
      },
      {
        qEn: "Does the employee need an attested degree?",
        aEn: "Only for some job titles. We check the job title and tell you before we apply.",
        qAr: "هل يحتاج الموظف إلى شهادة مصدّقة؟",
        aAr: "لبعض المسميات الوظيفية فقط. نتحقق من المسمى الوظيفي ونخبرك قبل التقديم.",
      },
      {
        qEn: "Can you process visas for several workers at the same time?",
        aEn: "Yes. Send the passport copies and photos for the whole group, with your trade licence. We first check that your company has enough quota. Then we apply for the group and tell you on which days the workers must attend the medical test and the fingerprints.",
        qAr: "هل يمكنكم إنجاز تأشيرات عدة عمال في الوقت نفسه؟",
        aAr: "نعم. أرسل صور جوازات السفر والصور الشخصية للمجموعة كلها مع رخصتك التجارية. نتحقق أولاً من توفر الحصة الكافية لشركتك، ثم نقدّم الطلبات للمجموعة ونخبرك بالأيام التي يجب أن يحضر فيها العمال للفحص الطبي والبصمة.",
      },
      {
        qEn: "How do I get a price for staff visas?",
        aEn: "Tell us on WhatsApp how many workers you need, their job titles, and whether they are inside or outside the UAE. We reply with the documents and the full price in writing, with the government fees shown separately from our fee.",
        qAr: "كيف أحصل على سعر لتأشيرات الموظفين؟",
        aAr: "أخبرنا عبر واتساب بعدد العمال ومسمياتهم الوظيفية، وهل هم داخل الإمارات أم خارجها. نردّ عليك بالمستندات والسعر الكامل مكتوباً، مع عرض الرسوم الحكومية منفصلة عن رسومنا.",
      },
    ],
  },

  "family-visa": {
    aboutEn:
      "If you live and work in the UAE, you can sponsor your close family to live here with you. You must meet the salary and housing rules. We check if you qualify, prepare the file and handle each step until the visa is issued.",
    aboutAr:
      "إذا كنت تقيم وتعمل في الإمارات، يمكنك كفالة أفراد عائلتك المقرّبين للعيش معك. يجب أن تستوفي شروط الراتب والسكن. نتحقق من أهليتك، ونجهّز الملف، ونتولى كل خطوة حتى صدور الإقامة.",
    whoForEn: [
      "Residents who want to bring a wife, husband or children",
      "Residents who want to sponsor their parents",
      "Parents of a newborn baby who needs a visa",
    ],
    whoForAr: [
      "المقيمون الراغبون في إحضار الزوجة أو الزوج أو الأبناء",
      "المقيمون الراغبون في كفالة والديهم",
      "الآباء الذين يحتاج مولودهم الجديد إلى إقامة",
    ],
    stepsEn: [
      "Send us your documents. We check that you meet the rules.",
      "We apply for the entry permit, or change the status if your family is already here.",
      "Adults do the medical test and the Emirates ID fingerprints.",
      "We submit the residence visa.",
      "You receive the visa and Emirates ID for each family member.",
    ],
    stepsAr: [
      "أرسل لنا مستنداتك. نتحقق من استيفائك للشروط.",
      "نقدّم طلب إذن الدخول، أو نعدّل الوضع إذا كانت عائلتك داخل الدولة.",
      "يُجري البالغون الفحص الطبي وبصمة الهوية الإماراتية.",
      "نقدّم طلب الإقامة.",
      "تستلم الإقامة والهوية الإماراتية لكل فرد.",
    ],
    faqs: [
      {
        // TODO owner: confirm the current minimum salary rule before quoting a number to clients
        qEn: "What salary do I need to sponsor my family?",
        aEn: "There is a minimum salary set by the immigration authority, and it can change. Send us your salary certificate and we will tell you if you qualify today.",
        qAr: "ما الراتب المطلوب لكفالة عائلتي؟",
        aAr: "هناك حدّ أدنى للراتب تحدّده جهة الإقامة، وقد يتغيّر. أرسل لنا شهادة راتبك وسنخبرك إن كنت مؤهلاً حالياً.",
      },
      {
        qEn: "Do my marriage and birth certificates need attestation?",
        aEn: "Yes. Certificates from outside the UAE must be attested, and translated into Arabic if they are in another language. We can do both for you.",
        qAr: "هل يجب تصديق عقد الزواج وشهادات الميلاد؟",
        aAr: "نعم. الشهادات الصادرة من خارج الإمارات يجب تصديقها، وترجمتها إلى العربية إن كانت بلغة أخرى. يمكننا إنجاز الأمرين لك.",
      },
    ],
  },

  "golden-visa": {
    aboutEn:
      "The Golden Visa is a long-term residence visa. It lets you live, work and study in the UAE without a sponsor. It is open to groups such as property investors, business owners, skilled professionals and top students. We check which group fits you and handle the application.",
    aboutAr:
      "الإقامة الذهبية إقامة طويلة الأمد تتيح لك العيش والعمل والدراسة في الإمارات دون كفيل. وهي متاحة لفئات مثل المستثمرين العقاريين وأصحاب الأعمال وأصحاب المهارات المتخصصة والطلاب المتفوقين. نحدّد الفئة المناسبة لك ونتولى الطلب.",
    whoForEn: [
      "Property owners and investors",
      "Skilled professionals with a high salary",
      "Business owners, top students and graduates",
    ],
    whoForAr: [
      "ملّاك العقارات والمستثمرون",
      "أصحاب المهارات المتخصصة ذوو الرواتب المرتفعة",
      "أصحاب الأعمال والطلاب والخريجون المتفوقون",
    ],
    stepsEn: [
      "Tell us about your work, property or studies.",
      "We check if you qualify and under which group.",
      "Send us the documents for that group.",
      "We submit the application and follow up.",
      "You do the medical test and Emirates ID, then receive your visa.",
    ],
    stepsAr: [
      "أخبرنا عن عملك أو عقارك أو دراستك.",
      "نتحقق من أهليتك ومن الفئة المناسبة.",
      "أرسل لنا مستندات تلك الفئة.",
      "نقدّم الطلب ونتابعه.",
      "تُجري الفحص الطبي وتستخرج الهوية الإماراتية ثم تستلم إقامتك.",
    ],
    faqs: [
      {
        qEn: "How do I know if I qualify?",
        aEn: "Each group has its own rules, and they can change. Message us with a few details and we will check for you.",
        qAr: "كيف أعرف إن كنت مؤهلاً؟",
        aAr: "لكل فئة شروطها، وقد تتغيّر. راسلنا ببعض التفاصيل وسنتحقق لك.",
      },
      {
        qEn: "Can my family get the Golden Visa too?",
        aEn: "Yes. A Golden Visa holder can sponsor close family members. We can apply for them together with you or later.",
        qAr: "هل يمكن لعائلتي الحصول على الإقامة الذهبية أيضاً؟",
        aAr: "نعم. يمكن لحامل الإقامة الذهبية كفالة أفراد عائلته المقرّبين. نستطيع التقديم لهم معك أو لاحقاً.",
      },
    ],
  },

  "visa-renewal-cancellation": {
    aboutEn:
      "A residence visa must be renewed before it ends. If a person leaves a job or leaves the UAE, the visa must be cancelled properly. Doing this late can lead to daily fines. We handle the renewal or the cancellation and tell you the dates to watch. For a company, send one list of your staff with their expiry dates. We put the renewals in date order and send the full price in writing before we start.",
    aboutAr:
      "يجب تجديد الإقامة قبل انتهائها. وإذا ترك الشخص عمله أو غادر الإمارات، وجب إلغاء الإقامة بالطريقة الصحيحة. التأخير قد يؤدي إلى غرامات يومية. نتولى التجديد أو الإلغاء ونخبرك بالمواعيد المهمة. إذا كنت صاحب شركة، أرسل قائمة واحدة بموظفيك وتواريخ انتهاء إقاماتهم. نرتّب التجديدات حسب التاريخ ونرسل السعر الكامل مكتوباً قبل البدء.",
    whoForEn: [
      "Contracting, technical services and cleaning companies with many labour cards and visas ending in the same months",
      "Restaurants, salons and transport companies that want their renewal dates watched",
      "Companies renewing staff visas",
      "Residents renewing a family visa",
      "Employers and staff ending a job",
    ],
    whoForAr: [
      "شركات المقاولات والخدمات الفنية والتنظيف التي تنتهي فيها بطاقات عمل وإقامات كثيرة في الأشهر نفسها",
      "المطاعم والصالونات وشركات النقل التي تريد من يتابع مواعيد التجديد",
      "الشركات التي تجدّد إقامات موظفيها",
      "المقيمون الذين يجدّدون إقامة العائلة",
      "أصحاب العمل والموظفون عند انتهاء العمل",
    ],
    stepsEn: [
      "Send us the passport, visa and Emirates ID copies.",
      "We check the expiry dates and any fines.",
      "For a renewal: medical test, Emirates ID renewal, then the new visa.",
      "For a cancellation: we cancel the labour card, then the visa.",
      "You receive the new visa or the cancellation paper.",
    ],
    stepsAr: [
      "أرسل لنا صور جواز السفر والإقامة والهوية الإماراتية.",
      "نتحقق من تواريخ الانتهاء ومن وجود أي غرامات.",
      "للتجديد: الفحص الطبي، ثم تجديد الهوية، ثم الإقامة الجديدة.",
      "للإلغاء: نلغي بطاقة العمل ثم الإقامة.",
      "تستلم الإقامة الجديدة أو ورقة الإلغاء.",
    ],
    faqs: [
      {
        qEn: "When should I start the renewal?",
        aEn: "Start a few weeks before the visa ends. This leaves time for the medical test and the Emirates ID.",
        qAr: "متى أبدأ التجديد؟",
        aAr: "ابدأ قبل انتهاء الإقامة ببضعة أسابيع، ليكفي الوقت للفحص الطبي والهوية الإماراتية.",
      },
      {
        qEn: "How long can a person stay after the visa is cancelled?",
        aEn: "There is a grace period after cancellation. Its length depends on the visa type. We tell you the exact last day when we cancel the visa.",
        qAr: "كم يمكن البقاء بعد إلغاء الإقامة؟",
        aAr: "هناك مهلة بعد الإلغاء تختلف مدتها حسب نوع الإقامة. نخبرك باليوم الأخير بالتحديد عند الإلغاء.",
      },
      {
        qEn: "Can you renew the labour cards and visas of all our staff together?",
        aEn: "Yes. Send one list with each worker's name and expiry dates, or send the documents themselves. We put the renewals in date order, tell you which ones are urgent, and send the full price in writing before we start.",
        qAr: "هل يمكنكم تجديد بطاقات العمل والإقامات لجميع موظفينا معاً؟",
        aAr: "نعم. أرسل قائمة واحدة بأسماء العمال وتواريخ الانتهاء، أو أرسل المستندات نفسها. نرتّب التجديدات حسب التاريخ، ونخبرك بما هو عاجل منها، ونرسل السعر الكامل مكتوباً قبل البدء.",
      },
      {
        qEn: "What does a renewal include for a company employee?",
        aEn: "For a mainland company it is usually the work permit (labour card) and the labour contract, the medical test, the Emirates ID and the new residence visa. We handle the steps in order and tell you when the worker must be present.",
        qAr: "ماذا يشمل التجديد لموظف في شركة؟",
        aAr: "في شركات البر الرئيسي يشمل عادةً تصريح العمل (بطاقة العمل) وعقد العمل، والفحص الطبي، والهوية الإماراتية، ثم الإقامة الجديدة. نتولى الخطوات بالترتيب ونخبرك متى يلزم حضور العامل.",
      },
    ],
  },

  "emirates-id": {
    aboutEn:
      "Every UAE resident needs an Emirates ID. You use it for banks, phone lines, tenancy and government services. We type the application, book your fingerprint visit if needed, and follow up until the card is delivered.",
    aboutAr:
      "يحتاج كل مقيم في الإمارات إلى الهوية الإماراتية، فهي مطلوبة في البنوك وخطوط الهاتف وعقود الإيجار والخدمات الحكومية. نطبع الطلب، ونحجز موعد البصمة عند الحاجة، ونتابع حتى تصلك البطاقة.",
    whoForEn: [
      "New residents getting their first card",
      "Residents whose card is about to expire",
      "Anyone with a lost or damaged card",
    ],
    whoForAr: [
      "المقيمون الجدد الذين يستخرجون بطاقتهم الأولى",
      "المقيمون الذين أوشكت بطاقتهم على الانتهاء",
      "من فقد بطاقته أو تلفت",
    ],
    stepsEn: [
      "Send us your passport and visa copies.",
      "We type and submit the application.",
      "You visit a centre for fingerprints and a photo, if asked.",
      "The card is printed and delivered to you.",
    ],
    stepsAr: [
      "أرسل لنا صورة جواز السفر والتأشيرة.",
      "نطبع الطلب ونقدّمه.",
      "تزور أحد المراكز لأخذ البصمة والصورة عند الطلب.",
      "تُطبع البطاقة وتُسلَّم إليك.",
    ],
    faqs: [
      {
        qEn: "I lost my Emirates ID. What should I do?",
        aEn: "Message us straight away. We apply for a replacement card for you. Keep a copy or the number of the old card if you have it.",
        qAr: "فقدت هويتي الإماراتية، ماذا أفعل؟",
        aAr: "راسلنا فوراً. نقدّم لك طلب بدل فاقد. احتفظ بصورة البطاقة القديمة أو رقمها إن وُجد.",
      },
      {
        qEn: "Do I always need to give fingerprints?",
        aEn: "Not always. First-time applicants usually do. For many renewals the old fingerprints are used again.",
        qAr: "هل أحتاج دائماً إلى أخذ البصمة؟",
        aAr: "ليس دائماً. تُطلب غالباً عند الإصدار لأول مرة، وفي كثير من التجديدات تُستخدم البصمة السابقة.",
      },
    ],
  },

  "medical-insurance": {
    aboutEn:
      "A medical fitness test is part of every residence visa for adults. Health insurance is also required for a visa in Dubai. We book your test, tell you where and when to go, and arrange an insurance plan that meets the rules.",
    aboutAr:
      "فحص اللياقة الطبية جزء من كل معاملة إقامة للبالغين، والتأمين الصحي شرط للإقامة في دبي. نحجز لك موعد الفحص، ونخبرك بالمكان والوقت، ونرتّب لك خطة تأمين توافق الشروط.",
    whoForEn: [
      "Anyone applying for or renewing a residence visa",
      "Companies that need insurance for their staff",
      "Families who need insurance for dependants",
    ],
    whoForAr: [
      "كل من يتقدّم لإقامة جديدة أو يجدّدها",
      "الشركات التي تحتاج تأميناً لموظفيها",
      "العائلات التي تحتاج تأميناً لأفرادها",
    ],
    stepsEn: [
      "Send us the passport and visa copies.",
      "We type the medical application and book the test.",
      "You go for the test at the time we give you.",
      "We collect the result and arrange the insurance.",
      "We use both to finish your visa.",
    ],
    stepsAr: [
      "أرسل لنا صورة جواز السفر والتأشيرة.",
      "نطبع طلب الفحص الطبي ونحجز الموعد.",
      "تذهب إلى الفحص في الموعد الذي نحدّده لك.",
      "نستلم النتيجة ونرتّب التأمين.",
      "نستخدم الاثنين لإكمال إقامتك.",
    ],
    faqs: [
      {
        qEn: "What does the medical test include?",
        aEn: "Usually a blood test and a chest X-ray. Some jobs need extra tests.",
        qAr: "ماذا يشمل الفحص الطبي؟",
        aAr: "يشمل عادةً فحص الدم وصورة أشعة للصدر. بعض المهن تتطلب فحوصاً إضافية.",
      },
      {
        // TODO owner: confirm you arrange insurance plans and through which provider
        qEn: "Can I choose my insurance plan?",
        aEn: "Yes. We show you plans at different prices that meet the visa rules, and you choose.",
        qAr: "هل يمكنني اختيار خطة التأمين؟",
        aAr: "نعم. نعرض عليك خططاً بأسعار مختلفة توافق شروط الإقامة، وأنت تختار.",
      },
    ],
  },

  "typing-document-clearing": {
    aboutEn:
      "Most government services in the UAE start with a typed application. One small mistake can delay your work or cost you a new fee. We type your application correctly, check your papers and submit them to the right office.",
    aboutAr:
      "تبدأ معظم الخدمات الحكومية في الإمارات بطلب مطبوع. خطأ صغير واحد قد يؤخّر معاملتك أو يكلّفك رسوماً جديدة. نطبع طلبك بشكل صحيح، ونراجع أوراقك، ونقدّمها إلى الجهة المختصة.",
    whoForEn: [
      "People applying for visas, Emirates ID or medical tests",
      "Companies with labour and immigration forms",
      "Anyone who is not sure which form to use",
    ],
    whoForAr: [
      "المتقدمون للتأشيرات أو الهوية الإماراتية أو الفحص الطبي",
      "الشركات التي لديها طلبات تخص العمل والإقامة",
      "كل من لا يعرف أي طلب يناسب معاملته",
    ],
    stepsEn: [
      "Tell us which service you need.",
      "Send photos of your documents on WhatsApp.",
      "We type the application and send it to you to check.",
      "After you confirm, we submit it and send you the receipt.",
    ],
    stepsAr: [
      "أخبرنا بالخدمة المطلوبة.",
      "أرسل صور مستنداتك عبر واتساب.",
      "نطبع الطلب ونرسله إليك للمراجعة.",
      "بعد تأكيدك نقدّمه ونرسل لك الإيصال.",
    ],
    faqs: [
      {
        qEn: "Can I send my documents by WhatsApp?",
        aEn: "Yes. Clear photos are enough for most applications. We tell you if we need an original paper.",
        qAr: "هل يمكنني إرسال مستنداتي عبر واتساب؟",
        aAr: "نعم. الصور الواضحة تكفي لمعظم الطلبات. نخبرك إذا احتجنا إلى ورقة أصلية.",
      },
      {
        qEn: "Are you a government office?",
        aEn: "No. We are a private company. We prepare and submit your applications to the government offices for you.",
        qAr: "هل أنتم جهة حكومية؟",
        aAr: "لا. نحن شركة خاصة. نجهّز طلباتك ونقدّمها إلى الجهات الحكومية نيابةً عنك.",
      },
    ],
  },

  "legal-translation": {
    // TODO owner: confirm whether the licensed translator is in-house or a partner
    aboutEn:
      "Courts, ministries and many other offices in the UAE accept papers only in Arabic, or with a legal translation. A legal translation is done by a translator licensed by the UAE Ministry of Justice and carries their stamp. We arrange this for your papers.",
    aboutAr:
      "تقبل المحاكم والوزارات وجهات كثيرة في الإمارات المستندات بالعربية فقط، أو مع ترجمة قانونية. الترجمة القانونية يُنجزها مترجم مرخّص من وزارة العدل الإماراتية وتحمل ختمه. نرتّب ذلك لمستنداتك.",
    whoForEn: [
      "People with certificates for a visa or a court case",
      "Companies with contracts and company papers",
      "Anyone asked for an Arabic copy of a document",
    ],
    whoForAr: [
      "أصحاب الشهادات المطلوبة لتأشيرة أو دعوى قضائية",
      "الشركات التي لديها عقود ومستندات تأسيس",
      "كل من طُلبت منه نسخة عربية من مستند",
    ],
    stepsEn: [
      "Send us a clear scan or photo of the document.",
      "We tell you the price and the time.",
      "The document is translated and stamped.",
      "You receive a scan first, then the stamped copy.",
    ],
    stepsAr: [
      "أرسل لنا نسخة أو صورة واضحة من المستند.",
      "نخبرك بالسعر والمدة.",
      "يُترجَم المستند ويُختَم.",
      "تستلم نسخة مصوّرة أولاً، ثم النسخة المختومة.",
    ],
    faqs: [
      {
        qEn: "What is the difference between a normal and a legal translation?",
        aEn: "A legal translation has the stamp and signature of a licensed translator. Government offices and courts accept it. A normal translation has no stamp.",
        qAr: "ما الفرق بين الترجمة العادية والترجمة القانونية؟",
        aAr: "الترجمة القانونية تحمل ختم وتوقيع مترجم مرخّص، وتقبلها الجهات الحكومية والمحاكم. الترجمة العادية لا تحمل ختماً.",
      },
      {
        qEn: "How will names be spelled?",
        aEn: "We follow the spelling in your passport. That is why we ask for a passport copy.",
        qAr: "كيف تُكتب الأسماء؟",
        aAr: "نعتمد الكتابة الموجودة في جواز سفرك، ولهذا نطلب صورة الجواز.",
      },
    ],
  },

  "certificate-attestation": {
    aboutEn:
      "A certificate from another country must be attested before it is accepted in the UAE. It passes through offices in the home country, the UAE embassy there, and then the UAE Ministry of Foreign Affairs (MOFA). We manage the full chain for you.",
    aboutAr:
      "الشهادة الصادرة من دولة أخرى يجب تصديقها قبل قبولها في الإمارات. تمرّ الشهادة على جهات في بلد الإصدار، ثم سفارة الإمارات هناك، ثم وزارة الخارجية الإماراتية. نتولى هذه السلسلة كاملة عنك.",
    whoForEn: [
      "Workers who need an attested degree for a visa or a job",
      "Parents who need attested birth certificates for a family visa or school",
      "Couples who need an attested marriage certificate",
    ],
    whoForAr: [
      "الموظفون الذين يحتاجون شهادة مصدّقة لتأشيرة أو وظيفة",
      "الآباء الذين يحتاجون شهادات ميلاد مصدّقة لتأشيرة العائلة أو المدرسة",
      "الأزواج الذين يحتاجون عقد زواج مصدّقاً",
    ],
    stepsEn: [
      "Tell us the type of certificate and the country it is from.",
      "We give you the steps, the price and the time for that country.",
      "You hand over or courier the original certificate.",
      "We take it through each office and send you updates.",
      "You receive the attested certificate.",
    ],
    stepsAr: [
      "أخبرنا بنوع الشهادة والدولة التي أصدرتها.",
      "نعطيك الخطوات والسعر والمدة الخاصة بتلك الدولة.",
      "تسلّمنا الشهادة الأصلية أو ترسلها بالبريد السريع.",
      "نمرّرها على كل جهة ونرسل لك التحديثات.",
      "تستلم الشهادة مصدّقة.",
    ],
    faqs: [
      {
        qEn: "Do you need my original certificate?",
        aEn: "Yes. The stamps go on the original paper. We give you a receipt when we take it and keep it safe.",
        qAr: "هل تحتاجون إلى الشهادة الأصلية؟",
        aAr: "نعم، فالأختام توضع على الورقة الأصلية. نعطيك إيصالاً عند الاستلام ونحفظها بأمان.",
      },
      {
        qEn: "How long does attestation take?",
        aEn: "It depends on the country and the type of certificate. We give you the expected time before you pay.",
        qAr: "كم يستغرق التصديق؟",
        aAr: "يعتمد ذلك على الدولة ونوع الشهادة. نخبرك بالمدة المتوقعة قبل الدفع.",
      },
    ],
  },

  "court-notary": {
    aboutEn:
      "Some papers only count when a notary public signs and stamps them. Examples are a power of attorney, a company agreement or a signed statement. We draft the paper in the right form, arrange the notary appointment and guide you through the signing.",
    aboutAr:
      "بعض المستندات لا يُعتدّ بها إلا إذا وثّقها الكاتب العدل، مثل الوكالات وعقود الشركات والإقرارات. نصوغ المستند بالصيغة الصحيحة، ونرتّب موعد الكاتب العدل، ونرافقك في خطوات التوقيع.",
    whoForEn: [
      "People giving a power of attorney to someone they trust",
      "Company owners changing partners or managers",
      "Anyone who must file a paper at a court",
    ],
    whoForAr: [
      "من يمنح وكالة لشخص يثق به",
      "ملّاك الشركات عند تغيير الشركاء أو المديرين",
      "كل من عليه تقديم مستند إلى المحكمة",
    ],
    stepsEn: [
      "Tell us what the document is for.",
      "We draft it in Arabic, or in Arabic and English.",
      "You read the draft and confirm it.",
      "We book the notary. You sign in person or by video call, as the notary allows.",
      "You receive the notarised document.",
    ],
    stepsAr: [
      "أخبرنا بالغرض من المستند.",
      "نصوغه بالعربية، أو بالعربية والإنجليزية.",
      "تقرأ المسودة وتؤكدها.",
      "نحجز موعد الكاتب العدل. توقّع حضورياً أو عبر الاتصال المرئي حسب ما يتيحه الكاتب العدل.",
      "تستلم المستند موثّقاً.",
    ],
    faqs: [
      {
        qEn: "Do I need to be there in person?",
        aEn: "The person who signs must prove who they are. This is done in person or by video call, depending on the document. We tell you which one applies.",
        qAr: "هل يجب أن أحضر شخصياً؟",
        aAr: "على الموقّع إثبات هويته، ويتم ذلك حضورياً أو عبر الاتصال المرئي حسب نوع المستند. نخبرك بما ينطبق على حالتك.",
      },
      {
        qEn: "Do you give legal advice?",
        aEn: "No. We prepare and process documents. If you need legal advice or a lawyer in court, we will tell you so.",
        qAr: "هل تقدّمون استشارات قانونية؟",
        aAr: "لا. نحن نجهّز المستندات وننجز إجراءاتها. إذا احتجت إلى استشارة قانونية أو محامٍ أمام المحكمة فسنخبرك بذلك.",
      },
    ],
  },

  "wps-payroll": {
    aboutEn:
      "WPS is the Wages Protection System. Companies registered with the labour ministry must pay staff salaries through it. Late or missing payments can block new work permits and bring fines. We set up WPS for you and prepare the salary file each month. Tell us your number of staff on WhatsApp and we reply with the documents and the price in writing before you start.",
    aboutAr:
      "نظام حماية الأجور هو النظام الذي تدفع الشركات المسجّلة لدى وزارة الموارد البشرية والتوطين رواتب موظفيها من خلاله. التأخر في الدفع أو عدمه قد يوقف تصاريح العمل الجديدة ويؤدي إلى غرامات. نُعدّ لك النظام ونجهّز ملف الرواتب كل شهر. أخبرنا بعدد موظفيك عبر واتساب، ونردّ عليك بالمستندات والسعر مكتوباً قبل البدء.",
    whoForEn: [
      "Cleaning, contracting and technical services companies that pay many workers every month",
      "Transport companies paying drivers, and restaurants and cafés paying shift staff",
      "New companies paying staff for the first time",
      "Companies with a WPS block or fine",
      "Owners who want payroll done for them each month",
    ],
    whoForAr: [
      "شركات التنظيف والمقاولات والخدمات الفنية التي تدفع رواتب عدد كبير من العمال كل شهر",
      "شركات النقل التي تدفع رواتب السائقين، والمطاعم والمقاهي التي تدفع رواتب موظفي الورديات",
      "الشركات الجديدة التي تدفع الرواتب لأول مرة",
      "الشركات التي عليها إيقاف أو غرامة بسبب نظام حماية الأجور",
      "أصحاب الأعمال الذين يريدون من يتولى الرواتب شهرياً",
    ],
    stepsEn: [
      "Send us your staff list and salaries.",
      "We set up WPS with a bank or an exchange house.",
      "Each month you confirm the salaries.",
      "We prepare the salary file and send it for payment.",
      "We send you the proof that salaries were paid.",
    ],
    stepsAr: [
      "أرسل لنا قائمة الموظفين ورواتبهم.",
      "نُعدّ نظام حماية الأجور لدى بنك أو شركة صرافة.",
      "تؤكد الرواتب كل شهر.",
      "نجهّز ملف الرواتب ونرسله للدفع.",
      "نرسل لك ما يثبت دفع الرواتب.",
    ],
    faqs: [
      {
        qEn: "Do I need a company bank account for WPS?",
        aEn: "Not always. Salaries can also be paid through an approved exchange house. We explain both ways.",
        qAr: "هل أحتاج حساباً بنكياً للشركة من أجل نظام حماية الأجور؟",
        aAr: "ليس دائماً. يمكن دفع الرواتب أيضاً عبر شركة صرافة معتمدة. نشرح لك الطريقتين.",
      },
      {
        qEn: "What happens if salaries are paid late?",
        aEn: "The labour ministry may stop new work permits for the company and may issue fines. We help you fix the problem and get the block removed.",
        qAr: "ماذا يحدث إذا تأخر دفع الرواتب؟",
        aAr: "قد توقف الوزارة إصدار تصاريح عمل جديدة للشركة وقد تفرض غرامات. نساعدك على حل المشكلة ورفع الإيقاف.",
      },
      {
        qEn: "Can you run WPS every month for a company with many workers?",
        aEn: "Yes. Each month you send the salary sheet, with overtime, deductions and any workers who joined or left. We prepare the salary file, send it for payment through your bank or exchange house, and send you the proof.",
        qAr: "هل يمكنكم تولّي نظام حماية الأجور شهرياً لشركة لديها عدد كبير من العمال؟",
        aAr: "نعم. ترسل لنا كل شهر كشف الرواتب مع العمل الإضافي والخصومات وأسماء من التحق أو غادر من العمال. نجهّز ملف الرواتب ونرسله للدفع عبر بنكك أو شركة الصرافة، ثم نرسل لك ما يثبت الدفع.",
      },
      {
        qEn: "How do I get a price for monthly WPS work?",
        aEn: "Tell us on WhatsApp how many staff you have and whether the company is already registered in WPS. We reply with the documents we need and the price in writing before you start.",
        qAr: "كيف أحصل على سعر لخدمة نظام حماية الأجور الشهرية؟",
        aAr: "أخبرنا عبر واتساب بعدد موظفيك، وهل الشركة مسجّلة في نظام حماية الأجور أم لا. نردّ عليك بالمستندات المطلوبة والسعر مكتوباً قبل البدء.",
      },
    ],
  },

  "bank-account-opening": {
    aboutEn:
      "A company needs a bank account to receive payments and pay bills. Banks in the UAE ask many questions before they open one. A weak file is often the reason for a delay or a refusal. We prepare your file, suggest banks that fit your business, and stay with you through the process.",
    aboutAr:
      "تحتاج الشركة إلى حساب بنكي لاستلام المدفوعات وسداد التزاماتها. البنوك في الإمارات تطرح أسئلة كثيرة قبل فتح الحساب، والملف الضعيف سبب شائع للتأخير أو الرفض. نجهّز ملفك، ونقترح البنوك المناسبة لنشاطك، ونبقى معك حتى نهاية الإجراءات.",
    whoForEn: [
      "New companies opening their first account",
      "Free zone companies",
      "Owners whose bank application was refused",
    ],
    whoForAr: [
      "الشركات الجديدة التي تفتح حسابها الأول",
      "شركات المناطق الحرة",
      "أصحاب الأعمال الذين رُفض طلبهم لدى أحد البنوك",
    ],
    stepsEn: [
      "Send us your company papers.",
      "We suggest banks that fit your business.",
      "We prepare the file and the forms.",
      "You meet the bank, in person or by video call.",
      "The bank reviews the file and opens the account.",
    ],
    stepsAr: [
      "أرسل لنا مستندات شركتك.",
      "نقترح البنوك المناسبة لنشاطك.",
      "نجهّز الملف والنماذج.",
      "تقابل البنك حضورياً أو عبر الاتصال المرئي.",
      "يراجع البنك الملف ويفتح الحساب.",
    ],
    faqs: [
      {
        qEn: "Can you promise that the bank will say yes?",
        aEn: "No one can promise that. The bank makes the final decision. What we do is prepare a complete, clear file, which gives you the best chance.",
        qAr: "هل تضمنون موافقة البنك؟",
        aAr: "لا أحد يستطيع ضمان ذلك، فالقرار النهائي للبنك. ما نفعله هو تجهيز ملف كامل وواضح يمنحك أفضل فرصة.",
      },
      {
        qEn: "Do I need to be in the UAE?",
        aEn: "Most banks want to meet the person who signs for the account. Some accept a video call. We tell you what each bank asks for.",
        qAr: "هل يجب أن أكون داخل الإمارات؟",
        aAr: "معظم البنوك تطلب مقابلة المفوّض بالتوقيع، وبعضها يقبل الاتصال المرئي. نخبرك بما يطلبه كل بنك.",
      },
    ],
  },

  "trademark-registration": {
    aboutEn:
      "A trademark protects your brand name and logo. Once it is registered, others cannot use it for the same kind of products or services in the UAE. We check if your mark is free, file the application with the Ministry of Economy and follow it until you get the certificate.",
    aboutAr:
      "العلامة التجارية تحمي اسم علامتك وشعارها. بعد تسجيلها لا يحقّ لغيرك استخدامها للنوع نفسه من المنتجات أو الخدمات في الإمارات. نتحقق من توفر العلامة، ونقدّم الطلب لدى وزارة الاقتصاد، ونتابعه حتى صدور الشهادة.",
    whoForEn: [
      "New brands that want protection from day one",
      "Shops and restaurants with a known name",
      "Online sellers and app owners",
    ],
    whoForAr: [
      "العلامات الجديدة التي تريد الحماية من اليوم الأول",
      "المحلات والمطاعم ذات الاسم المعروف",
      "أصحاب المتاجر الإلكترونية والتطبيقات",
    ],
    stepsEn: [
      "Send us your logo or brand name.",
      "We search for marks that are the same or too similar.",
      "We file the application.",
      "The ministry checks it and publishes it.",
      "If no one objects, you receive the registration certificate.",
    ],
    stepsAr: [
      "أرسل لنا الشعار أو اسم العلامة.",
      "نبحث عن علامات مطابقة أو مشابهة.",
      "نقدّم الطلب.",
      "تفحص الوزارة الطلب وتنشره.",
      "إذا لم يعترض أحد، تستلم شهادة التسجيل.",
    ],
    faqs: [
      {
        qEn: "How long is a trademark protected?",
        aEn: "A UAE trademark is protected for 10 years. You can renew it again and again.",
        qAr: "كم مدة حماية العلامة التجارية؟",
        aAr: "تُحمى العلامة التجارية في الإمارات لمدة 10 سنوات، ويمكن تجديدها مرة بعد مرة.",
      },
      {
        qEn: "Does my trade name protect my brand?",
        aEn: "No. A trade name on your licence and a trademark are two different things. Only a registered trademark protects your brand.",
        qAr: "هل يحمي الاسم التجاري علامتي؟",
        aAr: "لا. الاسم التجاري في الرخصة والعلامة التجارية أمران مختلفان. العلامة المسجّلة وحدها تحمي علامتك.",
      },
      {
        qEn: "How much does trademark registration cost in the UAE?",
        aEn: "The Ministry of Economy and Tourism lists three government fees for a regular application: AED 750 for examination, AED 750 for publication and AED 5,000 for registration. That is AED 6,500 in total for one mark in one class (checked on 20 December 2026). Our service fee is separate, and we show it to you before you pay.",
        qAr: "كم تكلفة تسجيل علامة تجارية في الإمارات؟",
        aAr: "تذكر وزارة الاقتصاد والسياحة ثلاثة رسوم حكومية للطلب العادي: 750 درهماً للفحص، و750 درهماً للنشر، و5,000 درهم للتسجيل، أي 6,500 درهم للعلامة الواحدة في فئة واحدة (تم التحقق في 20 ديسمبر 2026). رسوم خدمتنا منفصلة، ونوضّحها لك قبل الدفع.",
      },
      {
        qEn: "How do I register a trademark in Dubai?",
        aEn: "Trademarks are registered with the Ministry of Economy and Tourism for the whole UAE, so the steps are the same in Dubai and in every emirate. The application is made online and the examination fee is paid. The ministry examines the mark, an accepted mark is published in the trademark bulletin, and after a 30-day objection period the registration fee is paid and the certificate is issued.",
        qAr: "كيف أسجّل علامة تجارية في دبي؟",
        aAr: "تُسجَّل العلامات التجارية لدى وزارة الاقتصاد والسياحة لكل دولة الإمارات، ولذلك فالخطوات واحدة في دبي وفي كل إمارة. يُقدَّم الطلب إلكترونياً وتُدفع رسوم الفحص، ثم تفحص الوزارة العلامة، وتُنشر العلامة المقبولة في نشرة العلامات التجارية، وبعد فترة اعتراض مدتها 30 يوماً تُدفع رسوم التسجيل وتصدر الشهادة.",
      },
      {
        qEn: "Is there a trademark registration office in Dubai?",
        aEn: "There is no separate trademark registry for Dubai. Registration is a federal service of the Ministry of Economy and Tourism, and the application is made online. BizzAxiss is a private company in Al Qusais 2, Dubai. We prepare your documents, and we follow the application until the decision.",
        qAr: "هل يوجد مكتب لتسجيل العلامات التجارية في دبي؟",
        aAr: "لا يوجد سجل خاص بالعلامات التجارية لإمارة دبي. التسجيل خدمة اتحادية تقدّمها وزارة الاقتصاد والسياحة، ويُقدَّم الطلب إلكترونياً. BizzAxiss شركة خاصة في القصيص 2 بدبي، نجهّز مستنداتك ونتابع الطلب حتى صدور القرار.",
      },
      {
        qEn: "What documents does the ministry ask for?",
        aEn: "The ministry asks for a copy of the mark as a JPEG image, and a copy of the trade licence if the applicant is a company. If the application is made through a registered trademark agent, it also asks for a certified and notarised power of attorney.",
        qAr: "ما المستندات التي تطلبها الوزارة؟",
        aAr: "تطلب الوزارة صورة العلامة بصيغة JPEG، وصورة الرخصة التجارية إذا كان مقدّم الطلب شركة. وإذا قُدِّم الطلب عن طريق وكيل تسجيل معتمد، تطلب أيضاً وكالة قانونية موثّقة ومصدّقة.",
      },
      {
        qEn: "How long does trademark registration take?",
        aEn: "It depends on the examination and on whether anyone objects. The ministry offers a faster examination within one business day for AED 2,250 in place of AED 750. After the mark is published there is a 30-day objection period, and the ministry says the certificate is issued within 30 days from the end of that period, once the registration fee is paid.",
        qAr: "كم يستغرق تسجيل العلامة التجارية؟",
        aAr: "يعتمد ذلك على الفحص وعلى وجود اعتراض من عدمه. تتيح الوزارة فحصاً مستعجلاً خلال يوم عمل واحد مقابل 2,250 درهماً بدلاً من 750 درهماً. وبعد نشر العلامة تبدأ فترة اعتراض مدتها 30 يوماً، وتذكر الوزارة أن الشهادة تصدر خلال 30 يوماً من انتهاء هذه الفترة بعد دفع رسوم التسجيل.",
      },
      {
        qEn: "Can someone object to my trademark?",
        aEn: "Yes. The ministry allows an objection within 30 days from the date the trademark bulletin is issued, and it lists a fee of AED 7,500 for the person who objects. This is why we search for the same or similar marks before the application is filed.",
        qAr: "هل يمكن لأحد الاعتراض على علامتي التجارية؟",
        aAr: "نعم. تسمح الوزارة بتقديم اعتراض خلال 30 يوماً من تاريخ صدور نشرة العلامات التجارية، وتحدّد رسماً قدره 7,500 درهم على مقدّم الاعتراض. ولهذا نبحث عن العلامات المطابقة أو المشابهة قبل تقديم الطلب.",
      },
    ],
  },

  "company-liquidation": {
    aboutEn:
      "If you stop doing business, you must close the company the right way. A licence that is just left to expire keeps adding fines, and it can cause problems for the owners later. We cancel the visas, get the clearances and cancel the licence.",
    aboutAr:
      "إذا توقفت عن العمل التجاري، فعليك إغلاق الشركة بالطريقة الصحيحة. الرخصة التي تُترك حتى تنتهي تتراكم عليها الغرامات، وقد تسبّب مشكلات للملّاك لاحقاً. نلغي التأشيرات، ونستخرج براءات الذمة، ونلغي الرخصة.",
    whoForEn: [
      "Owners closing a business",
      "Partners who want to end a company",
      "Owners with an expired licence and growing fines",
    ],
    whoForAr: [
      "أصحاب الأعمال الذين يغلقون نشاطهم",
      "الشركاء الراغبون في إنهاء الشركة",
      "أصحاب الرخص المنتهية التي تتراكم عليها الغرامات",
    ],
    stepsEn: [
      "Send us your company papers. We check for fines and open files.",
      "The owners sign the decision to close the company.",
      "We cancel staff visas and labour files.",
      "We get clearance from the offices that need to approve.",
      "We cancel the licence and give you the cancellation paper.",
    ],
    stepsAr: [
      "أرسل لنا مستندات الشركة. نتحقق من الغرامات والملفات المفتوحة.",
      "يوقّع الملّاك قرار إغلاق الشركة.",
      "نلغي تأشيرات الموظفين وملفات العمل.",
      "نستخرج براءات الذمة من الجهات المطلوبة.",
      "نلغي الرخصة ونسلّمك شهادة الإلغاء.",
    ],
    faqs: [
      {
        qEn: "Can I just let my licence expire?",
        aEn: "It is not a good idea. Fines keep adding up, and the open file can block you from new licences or visas. It is safer to cancel it properly.",
        qAr: "هل يمكنني ترك الرخصة حتى تنتهي؟",
        aAr: "لا ننصح بذلك. الغرامات تتراكم، والملف المفتوح قد يمنعك من رخص أو تأشيرات جديدة. الأسلم إلغاؤها بالطريقة الصحيحة.",
      },
      {
        qEn: "How long does it take to close a company?",
        aEn: "It depends on the type of company and how many visas and files are open. We give you a clear plan and time after we check your papers.",
        qAr: "كم يستغرق إغلاق الشركة؟",
        aAr: "يعتمد ذلك على نوع الشركة وعدد التأشيرات والملفات المفتوحة. نعطيك خطة واضحة ومدة متوقعة بعد مراجعة أوراقك.",
      },
    ],
  },
};

/** Used on a service page when the service has no entry above. */
export const defaultSteps = {
  en: [
    "Message us on WhatsApp and tell us what you need.",
    "We send you the list of documents and the full price.",
    "Send us photos of your documents.",
    "We do the work and update you on WhatsApp at every step.",
  ],
  ar: [
    "راسلنا عبر واتساب وأخبرنا بما تحتاجه.",
    "نرسل لك قائمة المستندات والسعر الكامل.",
    "أرسل لنا صور مستنداتك.",
    "ننجز المعاملة ونبلغك عبر واتساب في كل خطوة.",
  ],
};
