/**
 * Text of the landing page "Business setup in Dubai".
 *
 * Page address: /en/business-setup-uae and /ar/business-setup-uae
 * Use these addresses as the "final URL" of your adverts. The page is also
 * in Google and in the sitemap.
 *
 * Owner's rules for this page (20 December 2026):
 * - No prices at all, not ours and not the government's. Visitors ask for a quote on WhatsApp.
 * - No links to other websites. The page keeps its visitors.
 * - Dubai first: Al Qusais, Deira and Business Bay. The office is in Al Qusais ONLY:
 *   never write that there is an office in Deira or Business Bay.
 * - The layout follows a reference page the owner chose. Every sentence here is our own.
 *   Do not copy text, figures, reviews or claims from any other company's website.
 *
 * Keep the English and the Arabic parts in step. `{brand}` is replaced with the business name
 * and `{address}` with the office address.
 */
import type { IconKey } from "@/components/Icon";

type Card = { icon: IconKey; title: string; text: string };

export type Route = {
  id: "mainland" | "free-zone" | "offshore";
  icon: IconKey;
  title: string;
  /** One line under the title. */
  sub: string;
  description: string;
  benefitsTitle: string;
  benefits: string[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  docsTitle: string;
  docs: { group: string; items: string[] }[];
  /** Note under the documents, such as "the authority confirms the full list". */
  docsNote: string;
  /** Places or authorities to ask about, each with its own WhatsApp message. Empty for the mainland, which shows the area cards. */
  optionsTitle: string;
  options: { name: string; text: string; message: string }[];
  cta: string;
  message: string;
};

export type LandingCopy = {
  /** Shown in the browser tab and when the page is shared. */
  metaTitle: string;
  metaDescription: string;
  /** Name of the page. Used in the footer link, the breadcrumb and for search engines. */
  pageName: string;

  /* Top of the page */
  eyebrow: string;
  /** The main heading (H1). */
  heroTitle: string;
  /** The last word or words of `heroTitle`, shown in gold. */
  heroMark: string;
  heroSub: string;
  heroTrust: { icon: IconKey; text: string }[];
  cta: string;
  ctaShort: string;
  /** The message that opens in WhatsApp. It tells you the lead came from this page. */
  whatsappMessage: string;

  /* Consultation form */
  formTitle: string;
  formName: string;
  formPhone: string;
  formActivity: string;
  activityOptions: string[];
  activityOther: string;
  routeLabel: string;
  routeOptions: string[];
  formVisas: string;
  visaOptions: string[];
  msgVisas: string;
  formStart: string;
  startOptions: string[];
  msgStart: string;
  formSubmit: string;
  formNote: string;
  msgIntro: string;
  msgPhone: string;
  msgActivity: string;
  msgRoute: string;
  /** Added when the visitor came from a tagged advert (?utm_campaign=name). */
  msgRef: string;

  /* Short answer first, for readers and AI assistants */
  introTitle: string;
  intro: string[];

  whyDubaiTitle: string;
  whyDubaiSub: string;
  whyDubai: Card[];

  licencesTitle: string;
  licencesSub: string;
  licences: Card[];

  /** Mainland, free zone, offshore. */
  routesTitle: string;
  routesSub: string;
  routes: Route[];
  optionCta: string;

  /** Busy Dubai areas, shown inside the mainland section. */
  areasTitle: string;
  areasSub: string;
  areasNote: string;
  areasMetroLabel: string;
  areas: { name: string; text: string; metro: string; cta: string; message: string }[];

  compareTitle: string;
  compareFeature: string;
  compareColumns: string[];
  compareRows: { label: string; values: string[] }[];
  compareNote: string;

  costTitle: string;
  costText: string[];
  costFactorsTitle: string;
  costFactors: string[];
  costCta: string;
  costMessage: string;

  whyUsTitle: string;
  whyUsSub: string;
  whyUs: Card[];

  /* "Help me choose": three taps, no typing */
  quickTitle: string;
  quickText: string;
  quickQuestions: { label: string; short: string; options: string[] }[];
  quickIntro: string;
  quickOutro: string;
  quickCta: string;
  quickNote: string;

  faqTitle: string;
  faq: { question: string; answer: string }[];

  /* Plain facts about who we are. Advertising platforms expect them on the page. */
  noteTitle: string;
  notePrivate: string;
  noteDirect: string;

  /** Link shown on the "Business Setup" service page. It leads to this page. */
  fromService: string;

  endTitle: string;
  endText: string;
  endCta: string;
};

export const landingBusinessSetup: Record<"en" | "ar", LandingCopy> = {
  en: {
    metaTitle: "Business Setup in Dubai: Al Qusais, Deira, Business Bay",
    metaDescription:
      "Start a mainland, free zone or offshore company in Dubai. Steps, documents and licence types explained. Free consultation from our Al Qusais office.",
    pageName: "Business setup in Dubai",

    eyebrow: "Al Qusais · Deira · Business Bay",
    heroTitle: "Business Setup in Dubai, Made Simple",
    heroMark: "Made Simple",
    heroSub:
      "Mainland, free zone or offshore: we explain your options in plain words and handle the paperwork, from our office in Al Qusais, Dubai.",
    heroTrust: [
      { icon: "headset", text: "Free consultation" },
      { icon: "mapPin", text: "Office in Al Qusais, Dubai" },
      { icon: "layers", text: "Mainland, free zone and offshore" },
    ],
    cta: "Get a free consultation on WhatsApp",
    ctaShort: "Get a free consultation",
    whatsappMessage:
      "Hello, I saw your business setup in Dubai page. I would like a free consultation about starting a company.",

    formTitle: "Get Your Free Business Setup Consultation",
    formName: "Your name",
    formPhone: "Phone / WhatsApp",
    formActivity: "Your planned business activity",
    activityOptions: [
      "General trading or import and export",
      "E-commerce or online shop",
      "Consulting or professional services",
      "IT and technology",
      "Restaurant or café",
      "Construction and contracting",
      "Real estate",
      "Beauty salon or spa",
      "Transport and logistics",
    ],
    activityOther: "Another activity or not sure yet",
    routeLabel: "Preferred setup route",
    routeOptions: ["Mainland", "Free Zone", "Offshore", "Not sure"],
    formVisas: "How many visas do you need?",
    visaOptions: ["None", "1", "2 to 3", "4 or more", "Not sure"],
    msgVisas: "Visas needed: {answer}",
    formStart: "When do you want to start?",
    startOptions: ["This month", "In 1 to 3 months", "Just checking"],
    msgStart: "Start: {answer}",
    formSubmit: "Get My Free Consultation",
    formNote:
      "WhatsApp opens with your details ready to send. We use them only to reply about your business setup.",
    msgIntro:
      "Hello, my name is {name}. I saw your business setup in Dubai page and I would like a free consultation.",
    msgPhone: "Phone: {phone}",
    msgActivity: "Business activity: {activity}",
    msgRoute: "Preferred route: {route}",
    msgRef: "Advert: {ref}",

    introTitle: "How do you start a business in Dubai?",
    intro: [
      "You choose where the company is licensed (the Dubai mainland, a free zone or an offshore registry), pick your business activity, reserve a trade name, get the approvals and receive your trade licence. After the licence come the company's immigration and labour files, residence visas and a bank account.",
      "{brand} is a private business services company with an office in Al Qusais, Dubai. We help you choose the right route, prepare the documents and follow your file until the licence is in your hands.",
    ],

    whyDubaiTitle: "Why start your business in Dubai?",
    whyDubaiSub: "Four reasons entrepreneurs from around the world choose Dubai.",
    whyDubai: [
      {
        icon: "globe",
        title: "Between three continents",
        text: "Dubai sits between Europe, Asia and Africa, with a major international airport and Jebel Ali Port, so customers and suppliers are within easy reach.",
      },
      {
        icon: "percent",
        title: "Low taxes",
        text: "There is no personal income tax, and corporate tax is 0% on smaller profits, with a 9% rate above the set threshold.",
      },
      {
        icon: "monitorCheck",
        title: "Fast, digital setup",
        text: "Mainland licences are applied for online through the Invest in Dubai portal, and most free zones also take applications online.",
      },
      {
        icon: "heart",
        title: "A good place to live",
        text: "A safe city with international schools, modern hospitals, good roads and a metro, so you can bring your family too.",
      },
    ],

    licencesTitle: "Types of business licence in Dubai",
    licencesSub:
      "Your licence type follows your activity. On the mainland, the Department of Economy and Tourism (DET) issues these four kinds.",
    licences: [
      {
        icon: "briefcase",
        title: "Commercial licence",
        text: "For buying and selling goods, general trading, import and export, and shops.",
      },
      {
        icon: "users",
        title: "Professional licence",
        text: "For services and skills, such as consultancies, IT services, design, marketing and training.",
      },
      {
        icon: "building",
        title: "Industrial licence",
        text: "For manufacturing, assembling, packing or processing goods in a factory or workshop.",
      },
      {
        icon: "passport",
        title: "Tourism licence",
        text: "For travel agencies, tour operators, holiday homes and other tourism activities.",
      },
    ],

    routesTitle: "Three ways to set up your company",
    routesSub: "Mainland, free zone or offshore. Here is what each one means, step by step.",
    routes: [
      {
        id: "mainland",
        icon: "building",
        title: "Mainland company",
        sub: "Licensed by the Department of Economy and Tourism (DET)",
        description:
          "A mainland company can trade anywhere in the UAE, work with government clients and open offices or shops across Dubai, from Al Qusais and Deira to Business Bay. It needs a real office or shop address with a tenancy contract registered in Ejari.",
        benefitsTitle: "Why choose the mainland",
        benefits: [
          "Sell to customers anywhere in the UAE",
          "Bid for government and semi-government work",
          "100% foreign ownership for most activities",
          "Residence visas for owners and staff",
        ],
        stepsTitle: "How to set up a mainland company",
        steps: [
          { title: "Choose the activity and legal form", text: "For example a limited liability company (LLC) or a sole establishment." },
          { title: "Reserve the trade name", text: "The name must show your activity and legal form." },
          { title: "Get the initial approval", text: "The government's first yes. It lets you rent your office." },
          { title: "Rent the office and register Ejari", text: "The tenancy contract is registered with Dubai Land Department." },
          { title: "Sign the memorandum of association", text: "Needed for an LLC, signed in front of a notary." },
          { title: "Receive the trade licence", text: "Then open the immigration and labour files and apply for visas." },
        ],
        docsTitle: "Documents for a mainland company",
        docs: [
          {
            group: "Individual owners",
            items: [
              "Passport copy of each owner",
              "UAE visa or entry stamp copy, if you have one",
              "Emirates ID copy, if you live in the UAE",
              "Passport-size photo",
            ],
          },
          {
            group: "Company owners",
            items: [
              "Certificate of incorporation of the parent company",
              "Its memorandum and articles of association",
              "A board resolution to open the Dubai company",
              "Documents legalised for use in the UAE",
            ],
          },
          {
            group: "Also needed",
            items: [
              "Two or three ideas for the company name",
              "A short description of the business activity",
              "Tenancy contract for the office or shop",
            ],
          },
        ],
        docsNote: "The authority confirms the final list for your activity. We check it with you before you apply.",
        optionsTitle: "",
        options: [],
        cta: "Ask about a mainland company",
        message:
          "Hello, I saw your business setup page. I want a mainland company in Dubai. Please send me the steps and a full quote.",
      },
      {
        id: "free-zone",
        icon: "city",
        title: "Free zone company",
        sub: "Licensed by the free zone's own authority",
        description:
          "Dubai has many free zones, each with its own authority, activities and rules. A free zone company is fully foreign owned and often starts with a shared desk. It works inside its zone and with clients abroad. Selling directly to customers on the mainland has limits.",
        benefitsTitle: "Why choose a free zone",
        benefits: [
          "100% foreign ownership",
          "A shared desk is often enough to start",
          "Simple setup, often fully online",
          "Residence visas for owners and staff",
        ],
        stepsTitle: "How to set up a free zone company",
        steps: [
          { title: "Choose the free zone and activities", text: "Each zone has its own list of activities." },
          { title: "Send the application", text: "With the owners' documents and the company name." },
          { title: "Get the approval", text: "The free zone checks the name, the activities and the owners." },
          { title: "Choose a desk or office", text: "Sign the lease for a flexi desk or an office in the zone." },
          { title: "Receive the licence", text: "The free zone issues the trade licence and company documents." },
          { title: "Get the establishment card and visas", text: "The free zone handles the immigration card and visa applications." },
        ],
        docsTitle: "Documents for a free zone company",
        docs: [
          {
            group: "Usually asked for",
            items: [
              "Passport copy of each owner and manager",
              "Passport-size photo",
              "UAE visa or entry stamp copy, if you have one",
              "Proof of home address",
              "Signed application forms of the free zone",
              "Company documents, if a company is an owner",
            ],
          },
        ],
        docsNote: "Some free zones also ask for a business plan or a bank reference. We tell you the exact list for the zone you choose.",
        optionsTitle: "Popular free zones in Dubai",
        options: [
          {
            name: "DMCC",
            text: "A large free zone in Jumeirah Lakes Towers, popular for trading and commodities.",
            message: "Hello, I want to set up a company in DMCC free zone. Please send me the steps and a full quote.",
          },
          {
            name: "JAFZA",
            text: "Jebel Ali Free Zone, next to Jebel Ali Port, for trading, logistics and industry.",
            message: "Hello, I want to set up a company in JAFZA. Please send me the steps and a full quote.",
          },
          {
            name: "Meydan Free Zone",
            text: "A free zone in central Dubai, often chosen by small service and trading companies.",
            message: "Hello, I want to set up a company in Meydan Free Zone. Please send me the steps and a full quote.",
          },
          {
            name: "Dubai Silicon Oasis",
            text: "A technology park for IT, software and tech start-ups.",
            message: "Hello, I want to set up a company in Dubai Silicon Oasis. Please send me the steps and a full quote.",
          },
        ],
        cta: "Ask about a free zone company",
        message:
          "Hello, I saw your business setup page. I want a free zone company in Dubai. Please compare the free zones for my activity and send a full quote.",
      },
      {
        id: "offshore",
        icon: "shield",
        title: "Offshore company",
        sub: "Registered with an offshore registry",
        description:
          "An offshore company is registered with a registry such as JAFZA Offshore or RAK ICC. It is used to hold shares, property or other assets and to do business outside the UAE. It cannot trade inside the UAE and does not give residence visas.",
        benefitsTitle: "Why choose offshore",
        benefits: [
          "Hold shares and other assets in one company",
          "Do business with clients outside the UAE",
          "No office or residence visa needed",
          "Can apply for a UAE bank account, subject to the bank's checks",
        ],
        stepsTitle: "How to set up an offshore company",
        steps: [
          { title: "Choose the registry", text: "For example JAFZA Offshore or RAK ICC." },
          { title: "Appoint a registered agent", text: "The registry works through an approved agent." },
          { title: "Send the documents", text: "Owners' passports, proof of address and the company details." },
          { title: "Receive the certificate", text: "The registry issues the certificate of incorporation." },
          { title: "Open a bank account", text: "With the company documents, if you need one." },
        ],
        docsTitle: "Documents for an offshore company",
        docs: [
          {
            group: "Individual owners",
            items: ["Passport copy", "Proof of home address", "A short CV or business profile"],
          },
          {
            group: "Company owners",
            items: [
              "Certificate of incorporation",
              "Memorandum and articles of association",
              "A board resolution to set up the offshore company",
            ],
          },
        ],
        docsNote: "The registry confirms the final list. We check it with you before you apply.",
        optionsTitle: "Offshore registries",
        options: [
          {
            name: "JAFZA Offshore",
            text: "The offshore registry of Jebel Ali Free Zone in Dubai.",
            message: "Hello, I want to set up a JAFZA Offshore company. Please send me the steps and a full quote.",
          },
          {
            name: "RAK ICC",
            text: "The international corporate centre of Ras Al Khaimah, often used for holding companies.",
            message: "Hello, I want to set up a RAK ICC offshore company. Please send me the steps and a full quote.",
          },
        ],
        cta: "Ask about an offshore company",
        message:
          "Hello, I saw your business setup page. I want an offshore company. Please send me the steps and a full quote.",
      },
    ],
    optionCta: "Ask about this",

    areasTitle: "Business setup in Al Qusais, Deira and Business Bay",
    areasSub:
      "Looking for a business setup company in Al Qusais, or business setup consultants in Deira or Business Bay? All three busy areas are on the Dubai mainland.",
    areasNote:
      "Our office is in Al Qusais. For companies in Deira and Business Bay we prepare the file from there and keep you updated on WhatsApp.",
    areasMetroLabel: "Metro",
    areas: [
      {
        name: "Al Qusais",
        text: "Shops, offices, workshops and warehouses near the Sharjah border. Our office is here, in Al Qusais 2 near Al Tawar Centre.",
        metro: "Al Qusais station, Green Line",
        cta: "Set up in Al Qusais",
        message: "Hello, I want to set up a company in Al Qusais, Dubai. Please send me the steps and a full quote.",
      },
      {
        name: "Deira",
        text: "Dubai's old trading district around the creek and the souks, popular for trading, general trading, travel and retail.",
        metro: "Union station, where the Red and Green lines meet",
        cta: "Set up in Deira",
        message: "Hello, I want to set up a company in Deira, Dubai. Please send me the steps and a full quote.",
      },
      {
        name: "Business Bay",
        text: "An office district beside Downtown Dubai, popular with consulting, marketing, real estate and IT firms.",
        metro: "Business Bay station, Red Line",
        cta: "Set up in Business Bay",
        message: "Hello, I want to set up a company in Business Bay, Dubai. Please send me the steps and a full quote.",
      },
    ],

    compareTitle: "Mainland vs free zone vs offshore",
    compareFeature: "Compare",
    compareColumns: ["Mainland", "Free zone", "Offshore"],
    compareRows: [
      { label: "Ownership", values: ["100% for most activities", "100%", "100%"] },
      {
        label: "Office",
        values: ["A real office or shop with Ejari", "A shared desk or office in the zone", "Not needed"],
      },
      { label: "Local partner", values: ["Not needed for most activities", "Not needed", "Not needed"] },
      { label: "Residence visas", values: ["Yes", "Yes", "No"] },
      {
        label: "Where you can trade",
        values: ["Anywhere in the UAE and abroad", "Inside the zone and abroad", "Outside the UAE only"],
      },
    ],
    compareNote:
      "A general guide. Rules differ between activities and free zones. We check the rules for your activity before you start.",

    costTitle: "How much does business setup in Dubai cost?",
    costText: [
      "There is no single price. The cost of a company in Dubai depends on where it is licensed, what it does, how many owners and visas it has, and what kind of office it needs.",
      "Tell us your activity and how many visas you need on WhatsApp, and we send you a full quote before you decide.",
    ],
    costFactorsTitle: "What the cost depends on",
    costFactors: [
      "Mainland, free zone or offshore",
      "Your business activity and licence type",
      "The number of owners",
      "The number of residence visas",
      "Office, shop or shared desk",
    ],
    costCta: "Get my full quote on WhatsApp",
    costMessage:
      "Hello, I saw your business setup in Dubai page. Please send me a full quote. My activity is: … Visas I need: …",

    whyUsTitle: "Why set up your company with {brand}?",
    whyUsSub: "What you can count on when you work with us.",
    whyUs: [
      {
        icon: "mapPin",
        title: "A real office in Dubai",
        text: "Visit us at our office in Al Qusais 2, near Al Tawar Centre.",
      },
      {
        icon: "chat",
        title: "One person on WhatsApp",
        text: "One contact follows your file and updates you at every step.",
      },
      {
        icon: "receipt",
        title: "A full quote before you pay",
        text: "You see the complete quote before any work starts.",
      },
      {
        icon: "passport",
        title: "Help after the licence",
        text: "Establishment card, residence visas, Emirates ID and help with your company bank account.",
      },
      {
        icon: "languages",
        title: "We speak your language",
        text: "English, Arabic, Urdu and Hindi.",
      },
      {
        icon: "lock",
        title: "Your documents stay private",
        text: "We use your details only for your application.",
      },
    ],

    quickTitle: "Not sure which route? Answer 3 quick questions",
    quickText:
      "Tap your answers. WhatsApp opens with them ready to send. We reply with the company type that fits and a full quote.",
    quickQuestions: [
      { label: "Where will your customers be?", short: "Customers", options: ["Inside the UAE", "Outside the UAE", "Both"] },
      { label: "How many residence visas do you need?", short: "Visas", options: ["None", "1 or 2", "3 or more", "Not sure"] },
      { label: "When do you want to start?", short: "Start", options: ["This month", "In 1 to 3 months", "Just checking"] },
    ],
    quickIntro: "Hello, I saw your business setup in Dubai page. I want to start a company.",
    quickOutro: "Please tell me which company type fits and send a full quote.",
    quickCta: "Send my answers on WhatsApp",
    quickNote: "No typing needed. You can add more details in WhatsApp before you send.",

    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "How much does it cost to set up a business in Dubai?",
        answer:
          "It depends on the route (mainland, free zone or offshore), your activity, the number of owners and visas, and the office you need. Send us these details on WhatsApp and we reply with a full quote before you decide.",
      },
      {
        question: "Can a foreigner set up a company in Dubai?",
        answer:
          "Yes. Foreigners can open mainland, free zone and offshore companies in Dubai. A mainland or free zone company can then sponsor residence visas for its owners and staff.",
      },
      {
        question: "Can I own 100% of my company in Dubai?",
        answer:
          "Yes in a free zone and for offshore companies. On the mainland, most activities also allow 100% foreign ownership. A few activities have special rules, and we check yours before you start.",
      },
      {
        question: "What are the rules for a company name in Dubai?",
        answer:
          "The name must be unique and show your activity and legal form, as in \"XYZ Trading LLC\". It is shown in English and Arabic. Some words and symbols are not allowed, so we check your name ideas before we reserve one.",
      },
      {
        question: "Can I register my company online?",
        answer:
          "Yes. Mainland licences are applied for through the Invest in Dubai portal with a verified account, and most free zones have their own online portals. Some steps, such as the medical test for a residence visa, still need you in person.",
      },
      {
        question: "Do I need a business setup consultant?",
        answer:
          "No, you can apply directly to the authority yourself. A consultant saves you time: we choose the right route and activity, prepare the documents and follow up with each department, so mistakes do not delay your licence.",
      },
      {
        question: "How do I choose a business setup consultant in Dubai?",
        answer:
          "Choose one with a real office you can visit, who explains your options plainly and gives you a complete quote before you pay. Ask what is included and who will follow your file.",
      },
      {
        question: "Does my new company need to register for corporate tax?",
        answer:
          "Yes. The Federal Tax Authority says a company set up on or after 1 March 2024 must register within three months. This applies to mainland and free zone companies, and registration is done online.",
      },
      {
        question: "Can you set up a company in Deira or Business Bay?",
        answer:
          "Yes. Deira and Business Bay are both on the Dubai mainland, so the licence comes from DET and the office lease is registered in Ejari. Our office is in Al Qusais, and we handle files for Deira and Business Bay from there and on WhatsApp.",
      },
      {
        question: "Where is your office in Dubai?",
        answer: "Our office is at {address}. You can also start everything on WhatsApp and visit us when you need to.",
      },
      {
        question: "Is {brand} a government office?",
        answer:
          "No. {brand} is a private business services company in Dubai. We prepare your application and submit it to the licensing authority for you. The authority makes the decision.",
      },
    ],

    noteTitle: "Good to know before you start",
    notePrivate:
      "{brand} is a private company. We are not a government office and we are not linked to any government authority.",
    noteDirect:
      "You can also apply for a trade licence yourself, directly with the licensing authority. Official information is on the UAE Government portal, u.ae, and on Invest in Dubai.",

    fromService: "Mainland, free zone or offshore? See our business setup in Dubai page",

    endTitle: "Ready to Start Your Business in Dubai?",
    endText: "Book your free consultation on WhatsApp and get clear advice before you start.",
    endCta: "Get a Free Consultation",
  },

  ar: {
    metaTitle: "تأسيس شركة في دبي: القصيص وديرة والخليج التجاري",
    metaDescription:
      "أسّس شركتك في البر الرئيسي أو منطقة حرة أو أوفشور في دبي. الخطوات والمستندات وأنواع الرخص بشرح واضح، واستشارة مجانية من مكتبنا في القصيص.",
    pageName: "تأسيس الشركات في دبي",

    eyebrow: "القصيص · ديرة · الخليج التجاري",
    heroTitle: "تأسيس شركتك في دبي بكل سهولة",
    heroMark: "بكل سهولة",
    heroSub:
      "البر الرئيسي أو المنطقة الحرة أو أوفشور: نشرح لك خياراتك بكلمات بسيطة ونتولّى المعاملات، من مكتبنا في القصيص، دبي.",
    heroTrust: [
      { icon: "headset", text: "استشارة مجانية" },
      { icon: "mapPin", text: "مكتبنا في القصيص، دبي" },
      { icon: "layers", text: "بر رئيسي ومناطق حرة وأوفشور" },
    ],
    cta: "احصل على استشارة مجانية عبر واتساب",
    ctaShort: "احصل على استشارة مجانية",
    whatsappMessage: "مرحباً، شاهدت صفحة تأسيس الشركات في دبي. أرغب في استشارة مجانية حول تأسيس شركة.",

    formTitle: "احصل على استشارة مجانية لتأسيس شركتك",
    formName: "اسمك",
    formPhone: "الهاتف / واتساب",
    formActivity: "نشاطك التجاري المخطط له",
    activityOptions: [
      "التجارة العامة أو الاستيراد والتصدير",
      "التجارة الإلكترونية أو متجر إلكتروني",
      "الاستشارات أو الخدمات المهنية",
      "تقنية المعلومات والتكنولوجيا",
      "مطعم أو مقهى",
      "البناء والمقاولات",
      "العقارات",
      "صالون تجميل أو سبا",
      "النقل والخدمات اللوجستية",
    ],
    activityOther: "نشاط آخر أو لم أحدّد بعد",
    routeLabel: "مسار التأسيس المفضّل",
    routeOptions: ["البر الرئيسي", "المنطقة الحرة", "أوفشور", "لست متأكداً"],
    formVisas: "كم تأشيرة تحتاج؟",
    visaOptions: ["لا شيء", "1", "من 2 إلى 3", "4 أو أكثر", "لست متأكداً"],
    msgVisas: "عدد التأشيرات: {answer}",
    formStart: "متى تريد أن تبدأ؟",
    startOptions: ["هذا الشهر", "خلال 1 إلى 3 أشهر", "أستفسر فقط"],
    msgStart: "موعد البدء: {answer}",
    formSubmit: "احصل على استشارتك المجانية",
    formNote: "سيُفتح واتساب وفيه بياناتك جاهزة للإرسال. نستخدمها فقط للرد عليك بشأن تأسيس شركتك.",
    msgIntro: "مرحباً، اسمي {name}. شاهدت صفحة تأسيس الشركات في دبي وأرغب في استشارة مجانية.",
    msgPhone: "الهاتف: {phone}",
    msgActivity: "النشاط التجاري: {activity}",
    msgRoute: "المسار المفضّل: {route}",
    msgRef: "الإعلان: {ref}",

    introTitle: "كيف تبدأ عملك في دبي؟",
    intro: [
      "تختار مكان ترخيص الشركة (البر الرئيسي لدبي أو منطقة حرة أو سجلّ أوفشور)، ثم تحدّد نشاطك التجاري، وتحجز الاسم التجاري، وتحصل على الموافقات، وتستلم رخصتك التجارية. وبعد الرخصة يأتي ملفّا الإقامة والعمل للشركة، وتأشيرات الإقامة، والحساب البنكي.",
      "{brand} شركة خاصة لخدمات الأعمال ولها مكتب في القصيص، دبي. نساعدك في اختيار المسار المناسب، ونجهّز المستندات، ونتابع ملفك حتى تستلم رخصتك.",
    ],

    whyDubaiTitle: "لماذا تبدأ عملك في دبي؟",
    whyDubaiSub: "أربعة أسباب تجعل رواد الأعمال من أنحاء العالم يختارون دبي.",
    whyDubai: [
      {
        icon: "globe",
        title: "موقع بين ثلاث قارات",
        text: "تقع دبي بين أوروبا وآسيا وأفريقيا، ولديها مطار دولي كبير وميناء جبل علي، فيصبح العملاء والموردون في متناولك.",
      },
      {
        icon: "percent",
        title: "ضرائب منخفضة",
        text: "لا توجد ضريبة على الدخل الشخصي، وضريبة الشركات 0% على الأرباح الصغيرة، و9% على ما يزيد على الحد المحدد.",
      },
      {
        icon: "monitorCheck",
        title: "تأسيس سريع وإلكتروني",
        text: "يُقدَّم طلب رخصة البر الرئيسي إلكترونياً عبر منصة استثمر في دبي، ومعظم المناطق الحرة تقبل الطلبات إلكترونياً أيضاً.",
      },
      {
        icon: "heart",
        title: "مكان جيد للعيش",
        text: "مدينة آمنة فيها مدارس دولية ومستشفيات حديثة وطرق جيدة ومترو، فيمكنك أن تُحضر عائلتك أيضاً.",
      },
    ],

    licencesTitle: "أنواع الرخص التجارية في دبي",
    licencesSub: "يتبع نوع رخصتك نشاطك. وفي البر الرئيسي تُصدر دائرة الاقتصاد والسياحة هذه الأنواع الأربعة.",
    licences: [
      { icon: "briefcase", title: "رخصة تجارية", text: "لبيع السلع وشرائها، والتجارة العامة، والاستيراد والتصدير، والمحلات." },
      { icon: "users", title: "رخصة مهنية", text: "للخدمات والمهارات، مثل الاستشارات وخدمات تقنية المعلومات والتصميم والتسويق والتدريب." },
      { icon: "building", title: "رخصة صناعية", text: "للتصنيع أو التجميع أو التعبئة أو معالجة السلع في مصنع أو ورشة." },
      { icon: "passport", title: "رخصة سياحية", text: "لوكالات السفر ومنظّمي الرحلات وبيوت العطلات وغيرها من الأنشطة السياحية." },
    ],

    routesTitle: "ثلاث طرق لتأسيس شركتك",
    routesSub: "البر الرئيسي أو المنطقة الحرة أو أوفشور. هذا ما يعنيه كل منها، خطوة بخطوة.",
    routes: [
      {
        id: "mainland",
        icon: "building",
        title: "شركة في البر الرئيسي",
        sub: "ترخّصها دائرة الاقتصاد والسياحة",
        description:
          "يمكن لشركة البر الرئيسي العمل في أي مكان داخل الإمارات، والتعامل مع الجهات الحكومية، وفتح مكاتب أو محلات في أنحاء دبي، من القصيص وديرة إلى الخليج التجاري. وتحتاج إلى عنوان فعلي لمكتب أو محل بعقد إيجار مسجّل في إيجاري.",
        benefitsTitle: "لماذا تختار البر الرئيسي",
        benefits: [
          "البيع للعملاء في أي مكان داخل الإمارات",
          "التقدّم لأعمال الجهات الحكومية وشبه الحكومية",
          "ملكية أجنبية 100% لمعظم الأنشطة",
          "تأشيرات إقامة للملّاك والموظفين",
        ],
        stepsTitle: "كيف تؤسّس شركة في البر الرئيسي",
        steps: [
          { title: "اختر النشاط والشكل القانوني", text: "مثل الشركة ذات المسؤولية المحدودة أو المؤسسة الفردية." },
          { title: "احجز الاسم التجاري", text: "يجب أن يدلّ الاسم على نشاطك وشكلك القانوني." },
          { title: "احصل على الموافقة المبدئية", text: "أول موافقة من الحكومة، وتتيح لك استئجار مكتبك." },
          { title: "استأجر المكتب وسجّله في إيجاري", text: "يُسجَّل عقد الإيجار لدى دائرة الأراضي والأملاك." },
          { title: "وقّع عقد التأسيس", text: "مطلوب للشركة ذات المسؤولية المحدودة، ويُوقَّع أمام الكاتب العدل." },
          { title: "استلم الرخصة التجارية", text: "ثم افتح ملفّي الإقامة والعمل وقدّم طلبات التأشيرات." },
        ],
        docsTitle: "مستندات شركة البر الرئيسي",
        docs: [
          {
            group: "الملّاك الأفراد",
            items: [
              "صورة جواز السفر لكل مالك",
              "صورة التأشيرة أو ختم الدخول، إن وُجد",
              "صورة الهوية الإماراتية، إن كنت مقيماً",
              "صورة شخصية",
            ],
          },
          {
            group: "الملّاك من الشركات",
            items: [
              "شهادة تأسيس الشركة الأم",
              "عقد التأسيس والنظام الأساسي لها",
              "قرار مجلس الإدارة بتأسيس الشركة في دبي",
              "مستندات مصدّقة للاستخدام في الإمارات",
            ],
          },
          {
            group: "مطلوب أيضاً",
            items: ["اسمان أو ثلاثة أسماء مقترحة للشركة", "وصف قصير للنشاط التجاري", "عقد إيجار المكتب أو المحل"],
          },
        ],
        docsNote: "تؤكّد الجهة المختصة القائمة النهائية لنشاطك، ونراجعها معك قبل التقديم.",
        optionsTitle: "",
        options: [],
        cta: "اسأل عن شركة البر الرئيسي",
        message: "مرحباً، شاهدت صفحة تأسيس الشركات. أرغب في شركة في البر الرئيسي بدبي. أرجو إرسال الخطوات وعرض سعر كامل.",
      },
      {
        id: "free-zone",
        icon: "city",
        title: "شركة في المنطقة الحرة",
        sub: "ترخّصها سلطة المنطقة الحرة",
        description:
          "في دبي مناطق حرة كثيرة، لكل منها سلطتها وأنشطتها وقواعدها. شركة المنطقة الحرة مملوكة بالكامل للأجانب وتبدأ غالباً بمكتب مشترك. تعمل داخل منطقتها ومع العملاء في الخارج، وللبيع المباشر للعملاء في البر الرئيسي قيود.",
        benefitsTitle: "لماذا تختار المنطقة الحرة",
        benefits: [
          "ملكية أجنبية 100%",
          "المكتب المشترك يكفي غالباً للبداية",
          "تأسيس بسيط، وكثيراً ما يكون إلكترونياً بالكامل",
          "تأشيرات إقامة للملّاك والموظفين",
        ],
        stepsTitle: "كيف تؤسّس شركة في المنطقة الحرة",
        steps: [
          { title: "اختر المنطقة الحرة والأنشطة", text: "لكل منطقة قائمة أنشطتها الخاصة." },
          { title: "أرسل الطلب", text: "مع مستندات الملّاك واسم الشركة." },
          { title: "احصل على الموافقة", text: "تراجع المنطقة الحرة الاسم والأنشطة والملّاك." },
          { title: "اختر مكتباً", text: "وقّع عقد مكتب مرن أو مكتب داخل المنطقة." },
          { title: "استلم الرخصة", text: "تُصدر المنطقة الحرة الرخصة التجارية ومستندات الشركة." },
          { title: "بطاقة المنشأة والتأشيرات", text: "تتولّى المنطقة الحرة بطاقة المنشأة وطلبات التأشيرات." },
        ],
        docsTitle: "مستندات شركة المنطقة الحرة",
        docs: [
          {
            group: "المطلوب عادةً",
            items: [
              "صورة جواز السفر لكل مالك ومدير",
              "صورة شخصية",
              "صورة التأشيرة أو ختم الدخول، إن وُجد",
              "إثبات عنوان السكن",
              "نماذج طلب المنطقة الحرة موقّعة",
              "مستندات الشركة، إن كانت شركة من الملّاك",
            ],
          },
        ],
        docsNote: "تطلب بعض المناطق الحرة أيضاً خطة عمل أو خطاباً من البنك. نخبرك بالقائمة الدقيقة للمنطقة التي تختارها.",
        optionsTitle: "مناطق حرة شائعة في دبي",
        options: [
          {
            name: "مركز دبي للسلع المتعددة",
            text: "منطقة حرة كبيرة في أبراج بحيرات جميرا، يقصدها أصحاب التجارة والسلع.",
            message: "مرحباً، أرغب في تأسيس شركة في مركز دبي للسلع المتعددة. أرجو إرسال الخطوات وعرض سعر كامل.",
          },
          {
            name: "جافزا",
            text: "المنطقة الحرة بجبل علي بجوار ميناء جبل علي، للتجارة والخدمات اللوجستية والصناعة.",
            message: "مرحباً، أرغب في تأسيس شركة في جافزا. أرجو إرسال الخطوات وعرض سعر كامل.",
          },
          {
            name: "المنطقة الحرة ميدان",
            text: "منطقة حرة في وسط دبي، تختارها كثيراً شركات الخدمات والتجارة الصغيرة.",
            message: "مرحباً، أرغب في تأسيس شركة في المنطقة الحرة ميدان. أرجو إرسال الخطوات وعرض سعر كامل.",
          },
          {
            name: "واحة دبي للسيليكون",
            text: "مجمّع تقني لشركات تقنية المعلومات والبرمجيات والشركات الناشئة التقنية.",
            message: "مرحباً، أرغب في تأسيس شركة في واحة دبي للسيليكون. أرجو إرسال الخطوات وعرض سعر كامل.",
          },
        ],
        cta: "اسأل عن شركة المنطقة الحرة",
        message:
          "مرحباً، شاهدت صفحة تأسيس الشركات. أرغب في شركة في منطقة حرة بدبي. أرجو مقارنة المناطق الحرة لنشاطي وإرسال عرض سعر كامل.",
      },
      {
        id: "offshore",
        icon: "shield",
        title: "شركة أوفشور",
        sub: "مسجّلة في سجلّ أوفشور",
        description:
          "تُسجَّل شركة الأوفشور في سجلّ مثل جافزا أوفشور أو مركز رأس الخيمة الدولي للشركات. وتُستخدم لتملّك الأسهم أو العقارات أو الأصول الأخرى وللعمل خارج الإمارات. لا يمكنها العمل داخل الدولة ولا تمنح تأشيرات إقامة.",
        benefitsTitle: "لماذا تختار الأوفشور",
        benefits: [
          "تملّك الأسهم والأصول الأخرى في شركة واحدة",
          "العمل مع عملاء خارج الإمارات",
          "لا حاجة إلى مكتب أو تأشيرة إقامة",
          "يمكن طلب حساب بنكي في الإمارات، وفق تدقيق البنك",
        ],
        stepsTitle: "كيف تؤسّس شركة أوفشور",
        steps: [
          { title: "اختر السجلّ", text: "مثل جافزا أوفشور أو مركز رأس الخيمة الدولي للشركات." },
          { title: "عيّن وكيلاً مسجّلاً", text: "يعمل السجلّ عن طريق وكيل معتمد." },
          { title: "أرسل المستندات", text: "جوازات الملّاك وإثبات العنوان وبيانات الشركة." },
          { title: "استلم الشهادة", text: "يُصدر السجلّ شهادة التأسيس." },
          { title: "افتح حساباً بنكياً", text: "بمستندات الشركة، إذا احتجت إليه." },
        ],
        docsTitle: "مستندات شركة الأوفشور",
        docs: [
          { group: "الملّاك الأفراد", items: ["صورة جواز السفر", "إثبات عنوان السكن", "سيرة ذاتية قصيرة أو نبذة عن الأعمال"] },
          {
            group: "الملّاك من الشركات",
            items: ["شهادة التأسيس", "عقد التأسيس والنظام الأساسي", "قرار مجلس الإدارة بتأسيس شركة الأوفشور"],
          },
        ],
        docsNote: "يؤكّد السجلّ القائمة النهائية، ونراجعها معك قبل التقديم.",
        optionsTitle: "سجلّات الأوفشور",
        options: [
          {
            name: "جافزا أوفشور",
            text: "سجلّ الأوفشور التابع للمنطقة الحرة بجبل علي في دبي.",
            message: "مرحباً، أرغب في تأسيس شركة جافزا أوفشور. أرجو إرسال الخطوات وعرض سعر كامل.",
          },
          {
            name: "مركز رأس الخيمة الدولي للشركات",
            text: "مركز الشركات الدولي في رأس الخيمة، ويُستخدم كثيراً للشركات القابضة.",
            message: "مرحباً، أرغب في تأسيس شركة أوفشور في مركز رأس الخيمة الدولي للشركات. أرجو إرسال الخطوات وعرض سعر كامل.",
          },
        ],
        cta: "اسأل عن شركة الأوفشور",
        message: "مرحباً، شاهدت صفحة تأسيس الشركات. أرغب في شركة أوفشور. أرجو إرسال الخطوات وعرض سعر كامل.",
      },
    ],
    optionCta: "اسأل عنها",

    areasTitle: "تأسيس الشركات في القصيص وديرة والخليج التجاري",
    areasSub:
      "تبحث عن شركة تأسيس أعمال في القصيص، أو مستشاري تأسيس شركات في ديرة أو الخليج التجاري؟ المناطق الثلاث من أكثر مناطق دبي حركة، وجميعها في البر الرئيسي.",
    areasNote: "مكتبنا في القصيص. وللشركات في ديرة والخليج التجاري نجهّز الملف من هناك ونبقيك على اطلاع عبر واتساب.",
    areasMetroLabel: "المترو",
    areas: [
      {
        name: "القصيص",
        text: "محلات ومكاتب وورش ومستودعات قرب حدود الشارقة. مكتبنا هنا، في القصيص 2 قرب مركز الطوار.",
        metro: "محطة القصيص، الخط الأخضر",
        cta: "أسّس في القصيص",
        message: "مرحباً، أرغب في تأسيس شركة في القصيص، دبي. أرجو إرسال الخطوات وعرض سعر كامل.",
      },
      {
        name: "ديرة",
        text: "حيّ التجارة القديم في دبي حول الخور والأسواق، ويقصده أصحاب التجارة والتجارة العامة والسفر والتجزئة.",
        metro: "محطة الاتحاد، ملتقى الخطين الأحمر والأخضر",
        cta: "أسّس في ديرة",
        message: "مرحباً، أرغب في تأسيس شركة في ديرة، دبي. أرجو إرسال الخطوات وعرض سعر كامل.",
      },
      {
        name: "الخليج التجاري",
        text: "حيّ مكاتب بجوار وسط مدينة دبي، تختاره شركات الاستشارات والتسويق والعقارات وتقنية المعلومات.",
        metro: "محطة الخليج التجاري، الخط الأحمر",
        cta: "أسّس في الخليج التجاري",
        message: "مرحباً، أرغب في تأسيس شركة في الخليج التجاري، دبي. أرجو إرسال الخطوات وعرض سعر كامل.",
      },
    ],

    compareTitle: "البر الرئيسي أم المنطقة الحرة أم الأوفشور",
    compareFeature: "المقارنة",
    compareColumns: ["البر الرئيسي", "المنطقة الحرة", "أوفشور"],
    compareRows: [
      { label: "الملكية", values: ["100% لمعظم الأنشطة", "100%", "100%"] },
      { label: "المكتب", values: ["مكتب أو محل فعلي مسجّل في إيجاري", "مكتب مشترك أو مكتب داخل المنطقة", "غير مطلوب"] },
      { label: "الشريك المحلي", values: ["غير مطلوب لمعظم الأنشطة", "غير مطلوب", "غير مطلوب"] },
      { label: "تأشيرات الإقامة", values: ["نعم", "نعم", "لا"] },
      { label: "أين يمكنك العمل", values: ["في أي مكان داخل الإمارات وخارجها", "داخل المنطقة وخارج الدولة", "خارج الإمارات فقط"] },
    ],
    compareNote: "دليل عام. تختلف القواعد بين الأنشطة والمناطق الحرة، ونراجع قواعد نشاطك قبل أن تبدأ.",

    costTitle: "كم تكلفة تأسيس شركة في دبي؟",
    costText: [
      "لا يوجد سعر واحد. تعتمد تكلفة الشركة في دبي على مكان ترخيصها، ونشاطها، وعدد ملّاكها وتأشيراتها، ونوع المكتب الذي تحتاجه.",
      "أخبرنا عبر واتساب بنشاطك وعدد التأشيرات التي تحتاجها، ونرسل لك عرض سعر كاملاً قبل أن تقرّر.",
    ],
    costFactorsTitle: "على ماذا تعتمد التكلفة",
    costFactors: [
      "البر الرئيسي أو المنطقة الحرة أو أوفشور",
      "نشاطك التجاري ونوع الرخصة",
      "عدد الملّاك",
      "عدد تأشيرات الإقامة",
      "مكتب أو محل أو مكتب مشترك",
    ],
    costCta: "أرسلوا لي عرض السعر الكامل عبر واتساب",
    costMessage: "مرحباً، شاهدت صفحة تأسيس الشركات في دبي. أرجو إرسال عرض سعر كامل. نشاطي: … عدد التأشيرات: …",

    whyUsTitle: "لماذا تؤسّس شركتك مع {brand}؟",
    whyUsSub: "ما يمكنك الاعتماد عليه عندما تعمل معنا.",
    whyUs: [
      { icon: "mapPin", title: "مكتب فعلي في دبي", text: "زُرنا في مكتبنا في القصيص 2 قرب مركز الطوار." },
      { icon: "chat", title: "شخص واحد عبر واتساب", text: "شخص واحد يتابع ملفك ويطلعك على كل خطوة." },
      { icon: "receipt", title: "عرض سعر كامل قبل الدفع", text: "ترى عرض السعر الكامل قبل بدء أي عمل." },
      { icon: "passport", title: "مساعدة بعد الرخصة", text: "بطاقة المنشأة وتأشيرات الإقامة والهوية الإماراتية والمساعدة في الحساب البنكي للشركة." },
      { icon: "languages", title: "نتحدث لغتك", text: "العربية والإنجليزية والأردية والهندية." },
      { icon: "lock", title: "مستنداتك تبقى خاصة", text: "نستخدم بياناتك فقط لطلبك." },
    ],

    quickTitle: "لست متأكداً من المسار المناسب؟ أجب عن 3 أسئلة سريعة",
    quickText: "اختر إجاباتك، وسيُفتح واتساب وهي جاهزة للإرسال. نرد عليك بنوع الشركة المناسب وعرض سعر كامل.",
    quickQuestions: [
      { label: "أين سيكون عملاؤك؟", short: "العملاء", options: ["داخل الإمارات", "خارج الإمارات", "كلاهما"] },
      { label: "كم تأشيرة إقامة تحتاج؟", short: "التأشيرات", options: ["لا شيء", "1 أو 2", "3 أو أكثر", "لست متأكداً"] },
      { label: "متى تريد أن تبدأ؟", short: "البدء", options: ["هذا الشهر", "خلال 1 إلى 3 أشهر", "أستفسر فقط"] },
    ],
    quickIntro: "مرحباً، شاهدت صفحة تأسيس الشركات في دبي. أرغب في تأسيس شركة.",
    quickOutro: "أرجو إخباري بنوع الشركة المناسب وإرسال عرض سعر كامل.",
    quickCta: "أرسل إجاباتي عبر واتساب",
    quickNote: "لا حاجة للكتابة. يمكنك إضافة تفاصيل أخرى في واتساب قبل الإرسال.",

    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        question: "كم تكلفة تأسيس شركة في دبي؟",
        answer:
          "تعتمد على المسار (البر الرئيسي أو المنطقة الحرة أو أوفشور)، ونشاطك، وعدد الملّاك والتأشيرات، والمكتب الذي تحتاجه. أرسل لنا هذه التفاصيل عبر واتساب ونرد عليك بعرض سعر كامل قبل أن تقرّر.",
      },
      {
        question: "هل يمكن للأجنبي تأسيس شركة في دبي؟",
        answer:
          "نعم. يمكن للأجانب تأسيس شركات في البر الرئيسي والمناطق الحرة والأوفشور في دبي. ويمكن لشركة البر الرئيسي أو المنطقة الحرة بعد ذلك كفالة تأشيرات الإقامة لملّاكها وموظفيها.",
      },
      {
        question: "هل يمكنني تملّك شركتي في دبي بنسبة 100%؟",
        answer:
          "نعم في المناطق الحرة وشركات الأوفشور. وفي البر الرئيسي تسمح معظم الأنشطة أيضاً بملكية أجنبية 100%. لبعض الأنشطة قواعد خاصة، ونراجع نشاطك قبل أن تبدأ.",
      },
      {
        question: "ما قواعد اسم الشركة في دبي؟",
        answer:
          "يجب أن يكون الاسم فريداً وأن يدلّ على نشاطك وشكلك القانوني، مثل \"XYZ للتجارة ذ.م.م\"، ويُكتب بالعربية والإنجليزية. بعض الكلمات والرموز غير مسموح بها، لذا نراجع أفكارك للاسم قبل أن نحجز أحدها.",
      },
      {
        question: "هل يمكنني تسجيل شركتي إلكترونياً؟",
        answer:
          "نعم. يُقدَّم طلب رخصة البر الرئيسي عبر منصة استثمر في دبي بحساب موثّق، ولمعظم المناطق الحرة منصاتها الإلكترونية. وتبقى بعض الخطوات، مثل الفحص الطبي لتأشيرة الإقامة، بحضورك شخصياً.",
      },
      {
        question: "هل أحتاج إلى مستشار لتأسيس الشركات؟",
        answer:
          "لا، يمكنك التقدّم مباشرة لدى الجهة المختصة بنفسك. المستشار يوفّر وقتك: نختار المسار والنشاط المناسبين، ونجهّز المستندات، ونتابع مع كل دائرة، حتى لا تؤخّر الأخطاء رخصتك.",
      },
      {
        question: "كيف أختار مستشار تأسيس شركات في دبي؟",
        answer:
          "اختر مستشاراً لديه مكتب فعلي يمكنك زيارته، يشرح لك خياراتك بوضوح، ويعطيك عرض سعر كاملاً قبل الدفع. واسأل عمّا يشمله العرض ومن سيتابع ملفك.",
      },
      {
        question: "هل يجب أن تسجّل شركتي الجديدة في ضريبة الشركات؟",
        answer:
          "نعم. تقول الهيئة الاتحادية للضرائب إن الشركة التي تأسست في 1 مارس 2024 أو بعده يجب أن تسجّل خلال ثلاثة أشهر. وينطبق ذلك على شركات البر الرئيسي والمناطق الحرة، والتسجيل إلكتروني.",
      },
      {
        question: "هل يمكنكم تأسيس شركة في ديرة أو الخليج التجاري؟",
        answer:
          "نعم. ديرة والخليج التجاري كلاهما في البر الرئيسي لدبي، فتصدر الرخصة من دائرة الاقتصاد والسياحة ويُسجَّل عقد إيجار المكتب في إيجاري. مكتبنا في القصيص، ونتولّى ملفات ديرة والخليج التجاري من هناك وعبر واتساب.",
      },
      {
        question: "أين مكتبكم في دبي؟",
        answer: "مكتبنا في {address}. ويمكنك أيضاً البدء بكل شيء عبر واتساب وزيارتنا عند الحاجة.",
      },
      {
        question: "هل {brand} جهة حكومية؟",
        answer:
          "لا. {brand} شركة خاصة لخدمات الأعمال في دبي. نجهّز طلبك ونقدّمه إلى جهة الترخيص نيابةً عنك، والقرار للجهة المختصة.",
      },
    ],

    noteTitle: "معلومات مهمة قبل أن تبدأ",
    notePrivate: "{brand} شركة خاصة. لسنا جهة حكومية ولا نتبع أي جهة حكومية.",
    noteDirect:
      "يمكنك أيضاً التقدّم بطلب الرخصة التجارية بنفسك مباشرةً لدى الجهة المرخِّصة. المعلومات الرسمية متوفرة على بوابة حكومة الإمارات u.ae وعلى منصة استثمر في دبي.",

    fromService: "بر رئيسي أم منطقة حرة أم أوفشور؟ اطّلع على صفحة تأسيس الشركات في دبي",

    endTitle: "مستعد لبدء عملك في دبي؟",
    endText: "احجز استشارتك المجانية عبر واتساب واحصل على نصيحة واضحة قبل أن تبدأ.",
    endCta: "احصل على استشارة مجانية",
  },
};
