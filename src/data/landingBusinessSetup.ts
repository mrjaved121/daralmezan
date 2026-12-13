/**
 * Text of the landing page "Business setup in the UAE".
 *
 * Page address: /en/business-setup-uae and /ar/business-setup-uae
 * Use these addresses as the "final URL" of your adverts. The page is also
 * listed in Google and in the sitemap, so people can find it in search.
 *
 * To change the page, edit the text below and save. Keep the English and
 * the Arabic parts in step.
 *
 * - The price and the document list are not here. They come from the
 *   "business-setup" service in `src/data/services.ts`.
 * - `{brand}` is replaced with the business name.
 *
 * TODO owner: the points about company types, ownership, offices and visas
 * are general descriptions. Rules change. Please read them and correct what
 * is not true for the licences you handle before you pay for adverts.
 * An advert must never promise something the page does not say.
 */
import type { IconKey } from "@/components/Icon";

export type LandingCopy = {
  /** Shown in the browser tab and when the page is shared. */
  metaTitle: string;
  metaDescription: string;

  /* Top of the page */
  eyebrow: string;
  h1: string;
  /** The last words of `h1`. They get the green underline. */
  h1Mark: string;
  heroLine: string;
  lead: string;
  /** Text on the green WhatsApp buttons. */
  cta: string;
  /** Shorter button text for narrow phone screens. */
  ctaShort: string;
  secondary: string;
  /** The message that opens in WhatsApp. It tells you the lead came from this page. */
  whatsappMessage: string;
  trust: string[];
  /** `{languages}` is replaced with the languages from `src/config/site.ts`. */
  languagesLine: string;

  /* Quote form */
  formTitle: string;
  formIntro: string;
  typeLabel: string;
  typeChoose: string;
  typeOptions: string[];
  typeOther: string;
  messageLabel: string;
  messagePlaceholder: string;
  /** Parts of the WhatsApp message built by the form. */
  msgIntro: string;
  msgPhone: string;
  msgType: string;
  /**
   * Line added to a form message when the visitor came from a tagged advert
   * (?utm_campaign=name in the address). `{ref}` is the campaign name.
   */
  msgRef: string;

  /* Company types */
  typesEyebrow: string;
  typesTitle: string;
  typesSub: string;
  /** One short paragraph that says what business setup is. Search engines and AI assistants quote it. */
  about: string;
  types: {
    icon: IconKey;
    title: string;
    bestFor: string;
    points: string[];
    /** Text on the card's WhatsApp button, and the message it opens. */
    cta: string;
    message: string;
  }[];

  /* Table: the three company types side by side */
  compareTitle: string;
  compareFeature: string;
  compareColumns: [string, string, string];
  compareRows: { label: string; values: [string, string, string] }[];
  compareNote: string;

  /* Quick questions. The visitor taps the answers, with no typing. */
  quickEyebrow: string;
  quickTitle: string;
  quickText: string;
  /** `short` is the word used for the answer in the WhatsApp message. */
  quickQuestions: { label: string; short: string; options: string[] }[];
  quickIntro: string;
  quickOutro: string;
  quickCta: string;
  quickNote: string;

  /* What we do */
  includedEyebrow: string;
  includedTitle: string;
  includedText: string;
  included: { title: string; text: string }[];

  /* Steps */
  stepsEyebrow: string;
  stepsTitle: string;
  stepsSub: string;
  steps: { title: string; text: string }[];

  /* Documents and cost */
  docsTitle: string;
  costTitle: string;
  costText: string;
  costListTitle: string;
  costList: string[];
  costEnd: string;
  costCta: string;

  /* Questions */
  faqEyebrow: string;
  faqTitle: string;
  faq: { question: string; answer: string }[];

  /* Plain facts about who we are. Advertising platforms expect them on the page. */
  noteTitle: string;
  notePrivate: string;
  noteDirect: string;
  noteLinkLabel: string;
  noteFees: string;

  /* Links to other services */
  relatedEyebrow: string;
  relatedTitle: string;
  relatedText: string;
  /** Name of the link to the "Business Setup" service page, which is about Dubai. */
  relatedDubai: string;
  /** Link shown on the "Business Setup" service page. It leads to this page. */
  fromService: string;

  /* Last call to action */
  endTitle: string;
  endText: string;
};

/** Official UAE Government page about business. Shown in the note near the end. */
export const officialBusinessUrl = {
  en: "https://u.ae/en/information-and-services/business",
  ar: "https://u.ae/ar/information-and-services/business",
};

export const landingBusinessSetup: Record<"en" | "ar", LandingCopy> = {
  en: {
    metaTitle: "Business Setup in UAE: Mainland & Free Zone",
    metaDescription:
      "Start your company in the UAE: mainland, free zone or offshore. We handle the trade licence from start to finish. Get a full quote on WhatsApp.",

    eyebrow: "Mainland · Free zone · Offshore",
    h1: "Business setup in the UAE",
    h1Mark: "in the UAE",
    heroLine: "Your trade licence, from start to finish.",
    lead: "Tell us what your business will do. We suggest the right company type, prepare the papers and get your trade licence. You see the full price before you pay.",
    cta: "Get a free quote on WhatsApp",
    ctaShort: "Get a free quote",
    secondary: "See the steps",
    whatsappMessage:
      "Hello, I saw your UAE business setup page. I want to start a company. Please send me the options and the full price.",
    trust: [
      "Full price before you pay",
      "Government fees shown separately",
      "One person handles your file",
    ],
    languagesLine: "We speak {languages}",

    formTitle: "Get your free quote",
    formIntro: "Tell us a little about your plan. WhatsApp opens with your details ready to send.",
    typeLabel: "Company type",
    typeChoose: "Choose a type",
    typeOptions: ["Mainland company", "Free zone company", "Offshore company"],
    typeOther: "Not sure. Please advise me",
    messageLabel: "What will your business do?",
    messagePlaceholder: "Example: online shop for clothes, two partners",
    msgIntro:
      "Hello, my name is {name}. I saw your UAE business setup page and I want to start a company.",
    msgPhone: "Phone: {phone}",
    msgType: "Company type: {service}",
    msgRef: "Advert: {ref}",

    typesEyebrow: "Your options",
    typesTitle: "Three ways to set up a company in the UAE",
    typesSub:
      "Not sure which one fits? Tell us what you plan to do and we explain it in plain words.",
    about:
      "Business setup in the UAE has four parts: you choose the company type (mainland, free zone or offshore), reserve a trade name, get the approvals, and receive your trade licence from the licensing authority. {brand} is a private company in Dubai. We prepare this file and submit it for you.",
    types: [
      {
        icon: "building",
        title: "Mainland company",
        bestFor: "For shops, restaurants, contracting and any business that sells inside the UAE.",
        points: [
          "Licensed by the economic department of the emirate, such as DET in Dubai",
          "Can trade anywhere in the UAE and work with government clients",
          "Most activities allow 100% foreign ownership",
          "Usually needs an office address with a tenancy contract",
        ],
        cta: "Ask about mainland",
        message:
          "Hello, I saw your UAE business setup page. I want to open a mainland company. Please send me the steps and the full price.",
      },
      {
        icon: "globe",
        title: "Free zone company",
        bestFor: "For trading, online business, consulting and services for clients abroad.",
        points: [
          "Licensed by the free zone's own authority",
          "100% foreign ownership",
          "A shared desk is often enough, so you may not need a full office",
          "Selling directly to customers on the mainland has limits",
        ],
        cta: "Ask about free zone",
        message:
          "Hello, I saw your UAE business setup page. I want to open a free zone company. Please send me the steps and the full price.",
      },
      {
        icon: "shield",
        title: "Offshore company",
        bestFor: "For holding property, shares or other assets, and for international business.",
        points: [
          "Registered with an offshore authority, such as JAFZA Offshore or RAK ICC",
          "Cannot do business inside the UAE",
          "Does not give UAE residence visas",
          "No office in the UAE is needed",
        ],
        cta: "Ask about offshore",
        message:
          "Hello, I saw your UAE business setup page. I want to open an offshore company. Please send me the steps and the full price.",
      },
    ],

    compareTitle: "Mainland, free zone and offshore side by side",
    compareFeature: "Compare",
    compareColumns: ["Mainland", "Free zone", "Offshore"],
    compareRows: [
      {
        label: "Who gives the licence",
        values: [
          "The economic department of the emirate (DET in Dubai)",
          "The free zone authority",
          "An offshore authority, such as JAFZA Offshore or RAK ICC",
        ],
      },
      {
        label: "Where you can do business",
        values: [
          "Anywhere in the UAE and abroad",
          "Inside the free zone and abroad. Sales on the mainland have limits",
          "Outside the UAE only",
        ],
      },
      {
        label: "Foreign ownership",
        values: ["100% for most activities", "100%", "100%"],
      },
      {
        label: "Office",
        values: [
          "Usually an office with a tenancy contract",
          "A shared desk is often enough",
          "Not needed",
        ],
      },
      {
        label: "Residence visas",
        values: ["Yes", "Yes", "No"],
      },
      {
        label: "Good for",
        values: [
          "Shops, restaurants, contracting and local services",
          "Trading, online business and consulting",
          "Holding property, shares or other assets",
        ],
      },
    ],
    compareNote:
      "This table is a general guide. Rules differ between emirates, free zones and activities, and they change. We check the rules for your activity before you pay.",

    quickEyebrow: "Quick quote",
    quickTitle: "Not sure which one? Answer 3 quick questions",
    quickText:
      "Tap your answers. WhatsApp opens with them ready to send. We reply with the company type that fits and the full price.",
    quickQuestions: [
      {
        label: "Where will your customers be?",
        short: "Customers",
        options: ["Inside the UAE", "Outside the UAE", "Both"],
      },
      {
        label: "How many residence visas do you need?",
        short: "Visas",
        options: ["None", "1 or 2", "3 or more", "Not sure"],
      },
      {
        label: "When do you want to start?",
        short: "Start",
        options: ["This month", "In 1 to 3 months", "Just checking prices"],
      },
    ],
    quickIntro: "Hello, I saw your UAE business setup page. I want to start a company.",
    quickOutro: "Please tell me which company type fits and the full price.",
    quickCta: "Send my answers on WhatsApp",
    quickNote: "No typing needed. You can add more details in WhatsApp before you send.",

    includedEyebrow: "What we do for you",
    includedTitle: "We handle the paperwork. You run the business.",
    includedText:
      "From the first name check to the licence in your hand, one person looks after your file and updates you on WhatsApp.",
    included: [
      {
        title: "The right company type",
        text: "We compare mainland, free zone and offshore for your activity and your budget.",
      },
      {
        title: "Trade name and first approval",
        text: "We reserve your company name and get the initial approval.",
      },
      {
        title: "Company papers",
        text: "We prepare the company agreement and the other papers for you to sign.",
      },
      {
        title: "Office or desk",
        text: "We help you arrange the office, shared desk or tenancy contract your licence needs.",
      },
      {
        title: "Trade licence",
        text: "We submit your file, follow up and hand you the licence.",
      },
      {
        title: "After the licence",
        text: "Establishment card, residence visas, Emirates ID and help with the company bank account, if you need them.",
      },
    ],

    stepsEyebrow: "5 simple steps",
    stepsTitle: "How we set up your company",
    stepsSub: "Most of the work is done on WhatsApp.",
    steps: [
      {
        title: "Tell us your plan",
        text: "Message us what your business will do. We suggest mainland, free zone or offshore and send you the full price.",
      },
      {
        title: "Send your documents",
        text: "Send photos of your passport and the other papers on WhatsApp.",
      },
      {
        title: "Name and first approval",
        text: "We reserve the company name and get the first approval.",
      },
      {
        title: "Company papers and office",
        text: "We prepare the company agreement and the office or desk contract.",
      },
      {
        title: "Receive your licence",
        text: "You pay the government fees and receive your trade licence. Then we can help with visas and the bank account.",
      },
    ],

    docsTitle: "Documents to start",
    costTitle: "What does it cost?",
    costText:
      "The price depends on your activity, the company type, the number of visas and the office you choose. So there is no single price for everyone.",
    costListTitle: "Your quote shows each part:",
    costList: [
      "Our service fee",
      "Government and authority fees",
      "Office, desk or tenancy cost, if needed",
      "Visa and Emirates ID costs, if needed",
    ],
    costEnd:
      "You see the full price before you pay. Government fees are set by the authorities and can change.",
    costCta: "Ask for my price",

    faqEyebrow: "FAQ",
    faqTitle: "Questions about business setup in the UAE",
    faq: [
      {
        question: "How much does business setup in the UAE cost?",
        answer:
          "There is no single price. The cost depends on four things: your activity, the company type, the number of visas and the office you choose. Your quote lists our service fee and the government fees separately, so you see the full price before you pay.",
      },
      {
        question: "How long does it take to set up a company in the UAE?",
        answer:
          "It depends on the company type and your activity. Some licences are quick. Others need extra approvals and take longer. We tell you the expected time before you pay.",
      },
      {
        // TODO owner: confirm this matches the current ownership rules for the activities you handle
        question: "Can a foreigner own 100% of a company in the UAE?",
        answer:
          "Yes, in most cases. Free zone companies are 100% foreign owned. For most mainland activities a foreign owner can also hold 100%. A few activities still have special rules. We check your activity and tell you before you start.",
      },
      {
        question: "Mainland or free zone: which one is better?",
        answer:
          "It depends on your work. A mainland company can trade anywhere in the UAE. A free zone company is often simpler and can cost less, but it has limits on trading inside the UAE. Tell us about your business and we explain the best choice.",
      },
      {
        question: "What is a trade licence?",
        answer:
          "A trade licence is the official permit to do business in the UAE. It lists the activities your company may do. The main kinds are commercial for trading, professional for services and industrial for manufacturing.",
      },
      {
        // TODO owner: say here which emirates and free zones you handle
        question: "In which emirate should I set up my company?",
        answer:
          "It depends on where your customers and your office will be. Each emirate has its own economic department for mainland licences and its own free zones: Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. We are based in Dubai. Tell us your plan and we tell you which options we can handle for you.",
      },
      {
        // TODO owner: confirm which steps you can do for a client who is abroad
        question: "Can I start the company from outside the UAE?",
        answer:
          "In many cases, yes. You send your documents on WhatsApp and we start the file. Some steps need you in the UAE, such as the medical test and fingerprints for your residence visa. We tell you which steps before you start.",
      },
      {
        question: "Do I need an office?",
        answer:
          "It depends on the company type. A mainland company usually needs an office address with a tenancy contract. Many free zones accept a shared desk. We tell you the lowest-cost option that fits your activity.",
      },
      {
        question: "Will I get a UAE residence visa with my company?",
        answer:
          "A mainland or free zone company can sponsor residence visas for its owners and staff. The number of visas depends on the licence and the office. An offshore company does not give visas.",
      },
      {
        question: "Is {brand} a government office?",
        answer:
          "No. {brand} is a private business services company in Dubai. We prepare your application and submit it to the licensing authority for you. The authority makes the decision and sets its own fees.",
      },
    ],

    noteTitle: "Good to know before you start",
    notePrivate:
      "{brand} is a private company. We are not a government office and we are not linked to any government authority.",
    noteDirect:
      "You can apply for a trade licence yourself, directly with the licensing authority. Official information is on the UAE Government website:",
    noteLinkLabel: "u.ae: Business (official platform of the UAE Government)",
    noteFees:
      "If you use our service, you pay our service fee in addition to the government fees. We show both separately in your quote before you pay.",

    relatedEyebrow: "After your licence",
    relatedTitle: "Services you may need next",
    relatedText: "The same team can handle these for your new company.",
    relatedDubai: "Business setup in Dubai",
    fromService: "Comparing the whole country? See business setup in the UAE: mainland, free zone and offshore",

    endTitle: "Ready to start your company?",
    endText: "Send us a message. We reply with your options and the full price.",
  },

  ar: {
    metaTitle: "تأسيس شركة في الإمارات: بر رئيسي ومناطق حرة",
    metaDescription:
      "أسّس شركتك في الإمارات: البر الرئيسي أو المنطقة الحرة أو أوفشور. نتولى الرخصة التجارية من البداية إلى النهاية. اطلب عرض سعر كاملاً عبر واتساب.",

    eyebrow: "البر الرئيسي · المنطقة الحرة · أوفشور",
    h1: "تأسيس الشركات في الإمارات",
    h1Mark: "في الإمارات",
    heroLine: "رخصتك التجارية من البداية إلى النهاية.",
    lead: "أخبرنا عن نشاط شركتك. نقترح عليك نوع الشركة الأنسب، ونجهّز الأوراق، ونستخرج رخصتك التجارية. وترى السعر الكامل قبل أن تدفع.",
    cta: "اطلب عرض سعر مجاناً عبر واتساب",
    ctaShort: "اطلب عرض سعر مجاناً",
    secondary: "شاهد الخطوات",
    whatsappMessage:
      "مرحباً، شاهدت صفحة تأسيس الشركات في الإمارات وأريد تأسيس شركة. أرجو إرسال الخيارات والسعر الكامل.",
    trust: ["السعر الكامل قبل الدفع", "الرسوم الحكومية تُعرض منفصلة", "شخص واحد يتابع ملفك"],
    languagesLine: "نتحدث {languages}",

    formTitle: "اطلب عرض السعر مجاناً",
    formIntro: "أخبرنا قليلاً عن خطتك. سيُفتح واتساب وفيه بياناتك جاهزة للإرسال.",
    typeLabel: "نوع الشركة",
    typeChoose: "اختر النوع",
    typeOptions: ["شركة في البر الرئيسي", "شركة في منطقة حرة", "شركة أوفشور"],
    typeOther: "لست متأكداً، أرجو النصيحة",
    messageLabel: "ما نشاط شركتك؟",
    messagePlaceholder: "مثال: متجر إلكتروني للملابس، شريكان",
    msgIntro: "مرحباً، اسمي {name}. شاهدت صفحة تأسيس الشركات في الإمارات وأريد تأسيس شركة.",
    msgPhone: "الهاتف: {phone}",
    msgType: "نوع الشركة: {service}",
    msgRef: "الإعلان: {ref}",

    typesEyebrow: "خياراتك",
    typesTitle: "ثلاث طرق لتأسيس شركة في الإمارات",
    typesSub: "لست متأكداً أيها يناسبك؟ أخبرنا بما تنوي القيام به ونشرح لك الأمر بكلمات بسيطة.",
    about:
      "تأسيس شركة في الإمارات يمرّ بأربع مراحل: تختار نوع الشركة (البر الرئيسي أو المنطقة الحرة أو أوفشور)، ثم تحجز الاسم التجاري، ثم تحصل على الموافقات، ثم تستلم رخصتك التجارية من الجهة المرخِّصة. {brand} شركة خاصة في دبي. نجهّز هذا الملف ونقدّمه عنك.",
    types: [
      {
        icon: "building",
        title: "شركة في البر الرئيسي",
        bestFor: "للمحلات والمطاعم والمقاولات وكل نشاط يبيع داخل الإمارات.",
        points: [
          "ترخّصها الدائرة الاقتصادية في الإمارة، مثل دائرة الاقتصاد والسياحة في دبي",
          "يمكنها العمل في أي مكان داخل الإمارات والتعامل مع الجهات الحكومية",
          "معظم الأنشطة تسمح بتملّك أجنبي بنسبة 100%",
          "تحتاج عادةً إلى عنوان مكتب بعقد إيجار",
        ],
        cta: "اسأل عن شركة البر الرئيسي",
        message:
          "مرحباً، شاهدت صفحة تأسيس الشركات في الإمارات وأريد تأسيس شركة في البر الرئيسي. أرجو إرسال الخطوات والسعر الكامل.",
      },
      {
        icon: "globe",
        title: "شركة في منطقة حرة",
        bestFor: "للتجارة والأعمال الإلكترونية والاستشارات والخدمات لعملاء خارج الدولة.",
        points: [
          "ترخّصها سلطة المنطقة الحرة نفسها",
          "تملّك أجنبي بنسبة 100%",
          "يكفي غالباً مكتب مشترك، فقد لا تحتاج إلى مكتب كامل",
          "البيع المباشر لعملاء البر الرئيسي عليه قيود",
        ],
        cta: "اسأل عن شركة المنطقة الحرة",
        message:
          "مرحباً، شاهدت صفحة تأسيس الشركات في الإمارات وأريد تأسيس شركة في منطقة حرة. أرجو إرسال الخطوات والسعر الكامل.",
      },
      {
        icon: "shield",
        title: "شركة أوفشور",
        bestFor: "لتملّك العقارات أو الأسهم أو الأصول الأخرى، وللأعمال الدولية.",
        points: [
          "تُسجَّل لدى سلطة أوفشور، مثل جافزا أوفشور أو راك آيسك (RAK\u00A0ICC)",
          "لا يمكنها ممارسة النشاط داخل الإمارات",
          "لا تمنح تأشيرات إقامة في الإمارات",
          "لا تحتاج إلى مكتب داخل الإمارات",
        ],
        cta: "اسأل عن شركة الأوفشور",
        message:
          "مرحباً، شاهدت صفحة تأسيس الشركات في الإمارات وأريد تأسيس شركة أوفشور. أرجو إرسال الخطوات والسعر الكامل.",
      },
    ],

    compareTitle: "مقارنة بين البر الرئيسي والمنطقة الحرة والأوفشور",
    compareFeature: "وجه المقارنة",
    compareColumns: ["البر الرئيسي", "المنطقة الحرة", "أوفشور"],
    compareRows: [
      {
        label: "الجهة المرخِّصة",
        values: [
          "الدائرة الاقتصادية في الإمارة (دائرة الاقتصاد والسياحة في دبي)",
          "سلطة المنطقة الحرة",
          "سلطة أوفشور، مثل جافزا أوفشور أو راك آيسك (RAK\u00A0ICC)",
        ],
      },
      {
        label: "أين يمكنك ممارسة النشاط",
        values: [
          "في أي مكان داخل الإمارات وخارجها",
          "داخل المنطقة الحرة وخارج الدولة. البيع في البر الرئيسي عليه قيود",
          "خارج الإمارات فقط",
        ],
      },
      {
        label: "التملّك الأجنبي",
        values: ["100% في معظم الأنشطة", "100%", "100%"],
      },
      {
        label: "المكتب",
        values: ["عادةً مكتب بعقد إيجار", "يكفي غالباً مكتب مشترك", "غير مطلوب"],
      },
      {
        label: "تأشيرات الإقامة",
        values: ["نعم", "نعم", "لا"],
      },
      {
        label: "مناسبة لـ",
        values: [
          "المحلات والمطاعم والمقاولات والخدمات المحلية",
          "التجارة والأعمال الإلكترونية والاستشارات",
          "تملّك العقارات أو الأسهم أو الأصول الأخرى",
        ],
      },
    ],
    compareNote:
      "هذا الجدول دليل عام. تختلف القواعد بين الإمارات والمناطق الحرة والأنشطة، وقد تتغيّر. نتحقق من قواعد نشاطك قبل أن تدفع.",

    quickEyebrow: "عرض سعر سريع",
    quickTitle: "لست متأكداً من النوع المناسب؟ أجب عن 3 أسئلة سريعة",
    quickText:
      "اختر إجاباتك بالضغط عليها. سيُفتح واتساب وفيه إجاباتك جاهزة للإرسال. نردّ عليك بنوع الشركة المناسب والسعر الكامل.",
    quickQuestions: [
      {
        label: "أين سيكون عملاؤك؟",
        short: "العملاء",
        options: ["داخل الإمارات", "خارج الإمارات", "كلاهما"],
      },
      {
        label: "كم تأشيرة إقامة تحتاج؟",
        short: "التأشيرات",
        options: ["لا أحتاج", "1 أو 2", "3 أو أكثر", "لست متأكداً"],
      },
      {
        label: "متى تريد أن تبدأ؟",
        short: "موعد البدء",
        options: ["هذا الشهر", "خلال شهر إلى 3 أشهر", "أستفسر عن الأسعار فقط"],
      },
    ],
    quickIntro: "مرحباً، شاهدت صفحة تأسيس الشركات في الإمارات وأريد تأسيس شركة.",
    quickOutro: "أرجو إخباري بنوع الشركة المناسب والسعر الكامل.",
    quickCta: "أرسل إجاباتي عبر واتساب",
    quickNote: "لا حاجة إلى الكتابة. يمكنك إضافة تفاصيل أخرى في واتساب قبل الإرسال.",

    includedEyebrow: "ما نقوم به عنك",
    includedTitle: "نحن نتولى الأوراق، وأنت تدير عملك.",
    includedText:
      "من التحقق من الاسم التجاري إلى استلام الرخصة، يتابع ملفك شخص واحد ويبلغك عبر واتساب.",
    included: [
      {
        title: "نوع الشركة الأنسب",
        text: "نقارن لك بين البر الرئيسي والمنطقة الحرة والأوفشور بحسب نشاطك وميزانيتك.",
      },
      {
        title: "الاسم التجاري والموافقة المبدئية",
        text: "نحجز اسم شركتك ونحصل على الموافقة المبدئية.",
      },
      {
        title: "أوراق الشركة",
        text: "نجهّز عقد التأسيس وباقي الأوراق لتوقّعها.",
      },
      {
        title: "المكتب أو المكتب المشترك",
        text: "نساعدك في ترتيب المكتب أو المكتب المشترك أو عقد الإيجار الذي تتطلبه رخصتك.",
      },
      {
        title: "الرخصة التجارية",
        text: "نقدّم ملفك ونتابعه ونسلّمك الرخصة.",
      },
      {
        title: "بعد الرخصة",
        text: "بطاقة المنشأة وتأشيرات الإقامة والهوية الإماراتية والمساعدة في فتح حساب الشركة البنكي، إن احتجت إليها.",
      },
    ],

    stepsEyebrow: "5 خطوات بسيطة",
    stepsTitle: "كيف نؤسس شركتك",
    stepsSub: "معظم العمل يتم عبر واتساب.",
    steps: [
      {
        title: "أخبرنا بخطتك",
        text: "راسلنا وأخبرنا عن نشاط شركتك. نقترح عليك البر الرئيسي أو المنطقة الحرة أو الأوفشور ونرسل لك السعر الكامل.",
      },
      {
        title: "أرسل مستنداتك",
        text: "أرسل صور جواز سفرك وباقي الأوراق عبر واتساب.",
      },
      {
        title: "الاسم والموافقة المبدئية",
        text: "نحجز الاسم التجاري ونحصل على الموافقة المبدئية.",
      },
      {
        title: "أوراق الشركة والمكتب",
        text: "نجهّز عقد التأسيس وعقد المكتب أو المكتب المشترك.",
      },
      {
        title: "استلم رخصتك",
        text: "تدفع الرسوم الحكومية وتستلم رخصتك التجارية. بعدها نساعدك في التأشيرات والحساب البنكي.",
      },
    ],

    docsTitle: "المستندات المطلوبة للبدء",
    costTitle: "كم تكلّف؟",
    costText:
      "يعتمد السعر على نشاطك ونوع الشركة وعدد التأشيرات والمكتب الذي تختاره. لذلك لا يوجد سعر واحد للجميع.",
    costListTitle: "عرض السعر يبيّن كل جزء:",
    costList: [
      "رسوم خدمتنا",
      "الرسوم الحكومية ورسوم الجهة المرخِّصة",
      "تكلفة المكتب أو المكتب المشترك أو عقد الإيجار، عند الحاجة",
      "تكاليف التأشيرة والهوية الإماراتية، عند الحاجة",
    ],
    costEnd: "ترى السعر الكامل قبل أن تدفع. الرسوم الحكومية تحدّدها الجهات المختصة وقد تتغيّر.",
    costCta: "اسأل عن سعري",

    faqEyebrow: "أسئلة شائعة",
    faqTitle: "أسئلة عن تأسيس الشركات في الإمارات",
    faq: [
      {
        question: "كم تكلفة تأسيس شركة في الإمارات؟",
        answer:
          "لا يوجد سعر واحد. تعتمد التكلفة على أربعة أمور: نشاطك، ونوع الشركة، وعدد التأشيرات، والمكتب الذي تختاره. عرض السعر يبيّن رسوم خدمتنا والرسوم الحكومية منفصلتين، فترى السعر الكامل قبل أن تدفع.",
      },
      {
        question: "كم يستغرق تأسيس شركة في الإمارات؟",
        answer:
          "يعتمد ذلك على نوع الشركة ونشاطك. بعض الرخص تصدر سريعاً، وبعضها يحتاج إلى موافقات إضافية ويستغرق وقتاً أطول. نخبرك بالمدة المتوقعة قبل الدفع.",
      },
      {
        question: "هل يمكن للأجنبي تملّك شركة في الإمارات بنسبة 100%؟",
        answer:
          "نعم، في معظم الحالات. شركات المناطق الحرة مملوكة للأجانب بنسبة 100%. وفي معظم أنشطة البر الرئيسي يمكن للمستثمر الأجنبي التملّك بنسبة 100% أيضاً. تبقى لبعض الأنشطة شروط خاصة. نتحقق من نشاطك ونخبرك قبل أن تبدأ.",
      },
      {
        question: "البر الرئيسي أم المنطقة الحرة: أيهما أفضل؟",
        answer:
          "يعتمد ذلك على طبيعة عملك. شركة البر الرئيسي يمكنها العمل في أي مكان داخل الإمارات. شركة المنطقة الحرة غالباً أبسط وقد تكون أقل تكلفة، لكن عليها قيود في التعامل داخل الدولة. أخبرنا عن نشاطك ونشرح لك الخيار الأنسب.",
      },
      {
        question: "ما هي الرخصة التجارية؟",
        answer:
          "الرخصة التجارية هي التصريح الرسمي لممارسة النشاط التجاري في الإمارات. تُذكر فيها الأنشطة المسموح بها لشركتك. أهم أنواعها: الرخصة التجارية لأنشطة التجارة، والرخصة المهنية للخدمات، والرخصة الصناعية للتصنيع.",
      },
      {
        question: "في أي إمارة أؤسس شركتي؟",
        answer:
          "يعتمد ذلك على مكان عملائك ومكتبك. لكل إمارة دائرة اقتصادية خاصة برخص البر الرئيسي ومناطق حرة خاصة بها: أبوظبي ودبي والشارقة وعجمان وأم القيوين ورأس الخيمة والفجيرة. مقرّنا في دبي. أخبرنا بخطتك ونخبرك بالخيارات التي نستطيع تولّيها لك.",
      },
      {
        question: "هل يمكنني البدء بتأسيس الشركة من خارج الإمارات؟",
        answer:
          "نعم، في كثير من الحالات. ترسل مستنداتك عبر واتساب ونبدأ الملف. بعض الخطوات تتطلب وجودك في الإمارات، مثل الفحص الطبي والبصمة لتأشيرة إقامتك. نخبرك بهذه الخطوات قبل أن تبدأ.",
      },
      {
        question: "هل أحتاج إلى مكتب؟",
        answer:
          "يعتمد ذلك على نوع الشركة. شركة البر الرئيسي تحتاج عادةً إلى عنوان مكتب بعقد إيجار. كثير من المناطق الحرة تقبل مكتباً مشتركاً. نخبرك بالخيار الأقل تكلفة الذي يناسب نشاطك.",
      },
      {
        question: "هل أحصل على تأشيرة إقامة في الإمارات مع شركتي؟",
        answer:
          "شركة البر الرئيسي أو المنطقة الحرة يمكنها كفالة تأشيرات إقامة لمالكيها وموظفيها. يعتمد عدد التأشيرات على الرخصة والمكتب. شركة الأوفشور لا تمنح تأشيرات.",
      },
      {
        question: "هل {brand} جهة حكومية؟",
        answer:
          "لا. {brand} شركة خاصة لخدمات الأعمال في دبي. نجهّز طلبك ونقدّمه إلى الجهة المرخِّصة عنك. الجهة المرخِّصة هي التي تتخذ القرار وتحدّد رسومها.",
      },
    ],

    noteTitle: "معلومات مهمة قبل أن تبدأ",
    notePrivate: "{brand} شركة خاصة. لسنا جهة حكومية ولا نتبع أي جهة حكومية.",
    noteDirect:
      "يمكنك التقدّم بطلب الرخصة التجارية بنفسك مباشرةً لدى الجهة المرخِّصة. المعلومات الرسمية متوفرة على موقع حكومة الإمارات:",
    noteLinkLabel: "u.ae: الشركات والأعمال (المنصة الرسمية لحكومة الإمارات)",
    noteFees:
      "إذا استخدمت خدمتنا، فستدفع رسوم خدمتنا إضافةً إلى الرسوم الحكومية. نعرض الاثنين منفصلين في عرض السعر قبل أن تدفع.",

    relatedEyebrow: "بعد الرخصة",
    relatedTitle: "خدمات قد تحتاج إليها بعد ذلك",
    relatedText: "الفريق نفسه يتولى هذه الخدمات لشركتك الجديدة.",
    relatedDubai: "تأسيس شركة في دبي",
    fromService: "تقارن بين خيارات الدولة كلها؟ اقرأ عن تأسيس الشركات في الإمارات: البر الرئيسي والمنطقة الحرة والأوفشور",

    endTitle: "مستعد لتأسيس شركتك؟",
    endText: "أرسل لنا رسالة. نردّ عليك بالخيارات والسعر الكامل.",
  },
};
