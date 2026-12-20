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

  /** Name of the page. Used in the footer link, the breadcrumb and for search engines. */
  pageName: string;

  /* Top of the page */
  eyebrow: string;
  /** The main heading (H1). */
  heroTitle: string;
  /** The last word or words of `heroTitle`. They are shown in gold. */
  heroMark: string;
  heroSub: string;
  /** Three short promises under the text, each with an icon. */
  heroTrust: { icon: IconKey; text: string }[];
  /** Text on the gold WhatsApp buttons. */
  cta: string;
  /** Shorter button text for narrow phone screens. */
  ctaShort: string;
  /** The message that opens in WhatsApp. It tells you the lead came from this page. */
  whatsappMessage: string;

  /* Consultation form */
  formTitle: string;
  formName: string;
  formPhone: string;
  /** First line of the activity list. */
  formActivity: string;
  activityOptions: string[];
  activityOther: string;
  routeLabel: string;
  routeOptions: string[];
  formSubmit: string;
  formNote: string;
  /** Parts of the WhatsApp message built by the form. */
  msgIntro: string;
  msgPhone: string;
  msgActivity: string;
  msgRoute: string;
  /**
   * Line added to a form message when the visitor came from a tagged advert
   * (?utm_campaign=name in the address). `{ref}` is the campaign name.
   */
  msgRef: string;

  /*
   * Packages: the lowest starting price for company formation only (no visa).
   * `{fee}`, `{zone}`, `{dubai}`, `{etrader}`, `{chamber}`, `{govmain}`, `{rakez}`, `{ejari}`, `{chamberSimple}`, `{chamberTrading}` and `{name}`
   * are replaced with the amounts in
   * `packagePrices` below and `setupFeeFrom` in src/config/site.ts.
   */
  packagesTitle: string;
  packagesSub: string;
  packagesIncludesTitle: string;
  packagesNote: string;
  packages: {
    icon: IconKey;
    title: string;
    forWho: string;
    /** Small line above the big price, the big price itself, and the line under it. */
    priceLabel: string;
    price: string;
    priceNote: string;
    /** The quote slip: what the price is made of. */
    /** `strong` marks the line that carries the price. */
    rows: { label: string; value: string; strong?: boolean }[];
    includes: string[];
    /** What is not in the price. */
    extra: string;
    cta: string;
    message: string;
  }[];

  /* Company types. The first two are shown as large cards, the third as a line under them. */
  typesTitle: string;
  typesSub: string;
  /** Button under the cards. It leads to the quick questions. */
  routesCta: string;
  /** One short paragraph that says what business setup is. Search engines and AI assistants quote it. */
  about: string;
  types: {
    icon: IconKey;
    title: string;
    /** One or two sentences under the title. */
    summary: string;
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
  stepsTitle: string;
  stepsSub: string;
  steps: { icon: IconKey; title: string; text: string }[];

  /* Documents and cost */
  docsTitle: string;
  costTitle: string;
  costText: string;
  costListTitle: string;
  costList: string[];
  costEnd: string;
  costCta: string;

  /* Questions */
  faqTitle: string;
  faq: { question: string; answer: string }[];

  /* Plain facts about who we are. Advertising platforms expect them on the page. */
  noteTitle: string;
  notePrivate: string;
  noteDirect: string;
  noteLinkLabel: string;
  /** Sentence before the link to the official Dubai guide (Invest in Dubai). */
  noteGuide: string;
  noteGuideLabel: string;
  noteFees: string;

  /* Links to other services */
  relatedTitle: string;
  relatedText: string;
  /** Name of the link to the "Business Setup" service page, which is about Dubai. */
  relatedDubai: string;
  /** Link shown on the "Business Setup" service page. It leads to this page. */
  fromService: string;

  /* Last call to action */
  endTitle: string;
  endText: string;
  endCta: string;
};

/** Official UAE Government page about business. Shown in the note near the end. */
/**
 * Amounts used in the packages section, in AED.
 *
 * - `freeZoneLicenceFrom`: the lowest free zone licence price found on a free zone's
 *   own website. Sharjah Media City (Shams) prints "Start your UAE company with
 *   Shams FZ from AED 5,760" (shamsfz.ae/start-with-shams, read on 20 December 2026).
 *   Seen on the same day and not used: Sharjah's SRTIP "Zero Visa Package AED 5,500"
 *   (an article of August 2025) and RAKEZ "Company set-up for only AED 6,000"
 *   (an article of May 2025).
 * - `rakezBizStarter`: RAKEZ (Ras Al Khaimah) prints "Set up your company in the UAE
 *   for only AED 6,000" for its Biz Starter package (rakez.com/en/promotions/
 *   biz-starter-package, read on 20 December 2026).
 * - `dubaiFreeZoneLicenceFrom`: the lowest Dubai free zone licence with no visa.
 *   Dubai South Business Hub prints "Zero-visa licenses start from AED 12,500"
 *   (dubaisouthbh.com) and Meydan Free Zone prints "Standard Business License:
 *   AED 12,500" (meydanfz.ae). Both read on 20 December 2026.
 * - `eTraderLicence`: Dubai's cheapest mainland licence, the eTrader licence for home
 *   and online sellers (one owner, sole establishment). DET lists AED 1,070 for the
 *   licence, knowledge and innovation fees (Invest in Dubai, "Request to issue a trade
 *   licence", read on 19 December 2026).
 * - `eTraderChamber`: Dubai Chamber membership for e-traders, AED 300 a year
 *   (dubaichambers.com/en/new-membership, read on 20 December 2026).
 * - `ejariCentre`: registering a tenancy contract at a Dubai Land Department trustee
 *   centre, AED 220 (dubailand.gov.ae, read on 20 December 2026).
 * - `chamberSimpleTrade`, `chamberGeneralTradingFrom` / `To`: Dubai Chamber yearly
 *   membership, AED 500 for "various simple trade" and AED 1,200 to 2,200 for general
 *   trading (dubaichambers.com/en/new-membership, read on 20 December 2026).
 * - Not used on the page: Dubai's fee schedule of 2011 (Executive Council Resolution
 *   No. 13 of 2011, dlp.dubai.gov.ae) lists AED 600 to issue a licence, AED 100 for
 *   the initial approval, AED 15,000 for a general trading activity and AED 10,000
 *   for a contracting activity. The portal does not say whether these amounts are
 *   still current, so the owner must confirm them before they are shown.
 * - `tradeName`: the Dubai (DET) fee to book a trade name, AED 620
 *   (app.invest.dubai.ae/kb/KA-09506, read on 20 December 2026).
 * - Our own fee is `setupFeeFrom` in src/config/site.ts.
 *
 * TODO owner: these are the authorities' own prices and they change. Check them,
 * and change the numbers here, before you run adverts on the packages.
 */
export const packagePrices = {
  freeZoneLicenceFrom: 5760,
  rakezBizStarter: 6000,
  dubaiFreeZoneLicenceFrom: 12500,
  eTraderLicence: 1070,
  eTraderChamber: 300,
  ejariCentre: 220,
  chamberSimpleTrade: 500,
  chamberGeneralTradingFrom: 1200,
  chamberGeneralTradingTo: 2200,
  tradeName: 620,
};

export const officialBusinessUrl = {
  en: "https://u.ae/en/information-and-services/business",
  ar: "https://u.ae/ar/information-and-services/business",
};

/** Official Dubai guide to setting up a business (Department of Economy and Tourism). */
export const investInDubaiUrl = {
  en: "https://www.investindubai.gov.ae/en/business-setup",
  ar: "https://www.investindubai.gov.ae/ar/business-setup",
};

export const landingBusinessSetup: Record<"en" | "ar", LandingCopy> = {
  en: {
    metaTitle: "UAE Business Setup & Dubai Company Formation",
    metaDescription:
      "Business setup and company formation in Dubai and across the UAE: mainland or free zone. Free consultation, clear fees and a full quote on WhatsApp.",

    pageName: "Business setup in the UAE",

    eyebrow: "Business setup in UAE",
    heroTitle: "Start Your Business in the UAE with Confidence",
    heroMark: "Confidence",
    heroSub:
      "Mainland or free zone? Get clear guidance, document support and a transparent quote for your business setup.",
    // TODO owner: confirm the first consultation is free of charge
    heroTrust: [
      { icon: "headset", text: "Free consultation" },
      { icon: "layers", text: "Clear service fees" },
      { icon: "fileText", text: "Government fees shown separately" },
    ],
    cta: "Get a free consultation on WhatsApp",
    ctaShort: "Get a free consultation",
    whatsappMessage:
      "Hello, I saw your UAE business setup page. I would like a free consultation about starting a company.",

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
    routeOptions: ["Mainland", "Free Zone", "Not sure"],
    formSubmit: "Get My Free Consultation",
    formNote:
      "WhatsApp opens with your details ready to send. We use them only to reply about your business setup.",
    msgIntro:
      "Hello, my name is {name}. I saw your UAE business setup page and I would like a free consultation.",
    msgPhone: "Phone: {phone}",
    msgActivity: "Business activity: {activity}",
    msgRoute: "Preferred route: {route}",
    msgRef: "Advert: {ref}",

    packagesTitle: "Company formation packages",
    packagesSub:
      "General starting prices for company formation only, as the authorities publish them. Visas, a bigger office or more activities are added only if you ask for them.",
    packagesIncludesTitle: "What you get",
    packagesNote:
      "These are the authorities' own published starting prices for company formation, read on 19 and 20 December 2026: Dubai's licensing department, Dubai Chamber, Dubai Land Department and each free zone named above. They can change. Our service fee is separate, and you see the full total before you pay.",
    packages: [
      {
        icon: "building",
        title: "Mainland company",
        forWho: "For shops, services, contracting and any business that sells inside the UAE.",
        priceLabel: "Price starts from",
        price: "AED {govmain}",
        priceNote: "Dubai's smallest licence, the eTrader licence: AED {etrader} licence fee plus AED {chamber} Dubai Chamber, with no visa. Our service fee from AED {fee} is added.",
        rows: [
          { label: "eTrader licence (online seller)", value: "from AED {govmain}", strong: true },
          { label: "Trade name booking", value: "AED {name}" },
          { label: "Chamber fee, simple trade", value: "AED {chamberSimple} a year" },
          { label: "Chamber fee, general trading", value: "AED {chamberTrading} a year" },
          { label: "Office lease registration (Ejari)", value: "AED {ejari}" },
          { label: "Company licence fee (LLC)", value: "set by your activity" },
          { label: "Our service fee", value: "from AED {fee}" },
        ],
        includes: [
          "Check of your activity and the right licence type",
          "Application prepared and sent to Dubai's licensing department",
          "Updates on WhatsApp at every step",
          "The full total sent before you pay",
        ],
        extra: "The starting price is for the eTrader licence: a home-based licence for one owner who sells online or on social media. For a company licence (LLC), a shop or an office, Dubai sets the licence fee by your activity, so it is on your quote. Office rent, other approvals and visas are extra.",
        cta: "Get my mainland price",
        message:
          "Hello, I saw the mainland prices on your website (starting from AED {govmain}). Please send me the full price for my activity.",
      },
      {
        icon: "city",
        title: "Free zone company",
        forWho: "For trading, online business, consulting and services for clients abroad.",
        priceLabel: "Price starts from",
        price: "AED {zone}",
        priceNote: "the lowest licence price a free zone publishes, with no visa. Our service fee from AED {fee} is added.",
        rows: [
          { label: "Sharjah Media City", value: "from AED {zone}", strong: true },
          { label: "RAKEZ, Ras Al Khaimah", value: "AED {rakez}" },
          { label: "Dubai South Business Hub", value: "from AED {dubai}" },
          { label: "Meydan Free Zone, Dubai", value: "AED {dubai}" },
          { label: "Our service fee", value: "from AED {fee}" },
        ],
        includes: [
          "Free zone trade licence",
          "Shared desk and lease agreement from the free zone",
          "Help choosing the zone and the activities",
          "Application prepared and sent to the free zone",
        ],
        extra: "Not in these prices: visas, the establishment card, medical test and Emirates ID. Each free zone charges these separately.",
        cta: "Get my free zone price",
        message:
          "Hello, I saw the free zone prices on your website (starting from AED {zone}). Please send me the full price for my activity.",
      },
    ],

    typesTitle: "Choose the right setup route",
    typesSub:
      "The best option for you depends on your business activity, where your customers are and how you plan to work.",
    routesCta: "Help me choose",
    about:
      "Business setup, also called company formation, in the UAE has four parts: you choose the company type (mainland, free zone or offshore), reserve a trade name, get the approvals, and receive your trade licence from the licensing authority. {brand} is a private company in Dubai. We prepare this file and submit it for you.",
    types: [
      {
        icon: "building",
        title: "Mainland company",
        summary:
          "Ideal if you want to do business across the UAE, work with government and private clients, and have more freedom in how you operate.",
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
        icon: "city",
        title: "Free zone company",
        summary:
          "A popular option for trading, online business and consulting, often with a simpler setup, 100% foreign ownership and a shared desk instead of a full office.",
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
        summary:
          "For holding property, shares or other assets, and for business outside the UAE. It does not give residence visas.",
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

    quickTitle: "Not sure which route? Answer 3 quick questions",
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

    stepsTitle: "We guide you through the setup",
    stepsSub: "A simple, clear process from your first message to your business licence.",
    steps: [
      {
        icon: "chat",
        title: "Discuss your activity",
        text: "Share your business idea and what you need.",
      },
      {
        icon: "scale",
        title: "Compare setup options",
        text: "Get the right recommendation: mainland or free zone.",
      },
      {
        icon: "fileText",
        title: "Prepare documents",
        text: "We guide you on the documents you need.",
      },
      {
        icon: "monitorCheck",
        title: "Name reservation and initial approval",
        text: "We reserve your trade name and get the approvals needed.",
      },
      {
        icon: "certificate",
        title: "Licence and next steps",
        text: "Receive your licence and our help with what comes next, such as visas and a bank account.",
      },
    ],

    docsTitle: "Documents to prepare",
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

    faqTitle: "Frequently asked questions",
    faq: [
      {
        question: "Mainland or free zone: which one is better?",
        answer:
          "It depends on your work. A mainland company can trade anywhere in the UAE. A free zone company is often simpler and can cost less, but it has limits on trading inside the UAE. Tell us about your business and we explain the best choice.",
      },
      {
        // TODO owner: confirm the consultation is free and what you send after it
        question: "What happens during the free consultation?",
        answer:
          "You tell us on WhatsApp what your business will do, where your customers will be and how many visas you need. We explain the mainland and free zone options for your activity, list the documents and send a quote with our fee and the government fees shown separately. The consultation is free, and you decide later whether to go ahead.",
      },
      {
        question: "How long does it take to set up a company in the UAE?",
        answer:
          "It depends on the company type and your activity. Some licences are quick. Others need extra approvals and take longer. We tell you the expected time before you pay.",
      },
      {
        // TODO owner: confirm this matches the current ownership rules for the activities you handle
        question: "Do I need a local partner?",
        answer:
          "For a free zone company, no. For most mainland activities, a foreign owner no longer needs a UAE national partner and can own 100% of the company. A few activities still have special rules. We check your activity and tell you before you start.",
      },
      {
        question: "How much does business setup in the UAE cost?",
        answer:
          "There is no single price. The cost depends on four things: your activity, the company type, the number of visas and the office you choose. Your quote lists our service fee and the government fees separately, so you see the full price before you pay.",
      },
      {
        // TODO owner: confirm this matches the current ownership rules for the activities you handle
        question: "Can a foreigner own 100% of a company in the UAE?",
        answer:
          "Yes, in most cases. Free zone companies are 100% foreign owned. For most mainland activities a foreign owner can also hold 100%. A few activities still have special rules. We check your activity and tell you before you start.",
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
    noteGuide:
      "For Dubai, the Department of Economy and Tourism explains mainland and free zone setup step by step:",
    noteGuideLabel: "Invest in Dubai: Business set-up (official guide)",
    noteFees:
      "If you use our service, you pay our service fee in addition to the government fees. We show both separately in your quote before you pay.",

    relatedTitle: "Services you may need next",
    relatedText: "The same team can handle these for your new company.",
    relatedDubai: "Business setup in Dubai",
    fromService: "Comparing the whole country? See business setup in the UAE: mainland, free zone and offshore",

    endTitle: "Ready to Set Up Your Business in the UAE?",
    endText: "Book your free consultation on WhatsApp and get clear guidance before you start.",
    endCta: "Get a Free Consultation",
  },

  ar: {
    metaTitle: "تأسيس شركة في الإمارات ودبي: بر رئيسي ومناطق حرة",
    metaDescription:
      "تأسيس الشركات في دبي وجميع أنحاء الإمارات: البر الرئيسي أو المنطقة الحرة. استشارة مجانية ورسوم واضحة وعرض سعر كامل عبر واتساب.",

    pageName: "تأسيس الشركات في الإمارات",

    eyebrow: "تأسيس الشركات في الإمارات",
    heroTitle: "ابدأ عملك في الإمارات بثقة",
    heroMark: "بثقة",
    heroSub:
      "البر الرئيسي أم المنطقة الحرة؟ احصل على إرشاد واضح، ومساعدة في المستندات، وعرض سعر شفاف لتأسيس شركتك.",
    heroTrust: [
      { icon: "headset", text: "استشارة مجانية" },
      { icon: "layers", text: "رسوم خدمة واضحة" },
      { icon: "fileText", text: "الرسوم الحكومية تُعرض منفصلة" },
    ],
    cta: "احصل على استشارة مجانية عبر واتساب",
    ctaShort: "احصل على استشارة مجانية",
    whatsappMessage:
      "مرحباً، شاهدت صفحة تأسيس الشركات في الإمارات. أرغب في استشارة مجانية حول تأسيس شركة.",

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
    routeOptions: ["البر الرئيسي", "المنطقة الحرة", "لست متأكداً"],
    formSubmit: "احصل على استشارتك المجانية",
    formNote: "سيُفتح واتساب وفيه بياناتك جاهزة للإرسال. نستخدمها فقط للرد عليك بشأن تأسيس شركتك.",
    msgIntro: "مرحباً، اسمي {name}. شاهدت صفحة تأسيس الشركات في الإمارات وأرغب في استشارة مجانية.",
    msgPhone: "الهاتف: {phone}",
    msgActivity: "النشاط التجاري: {activity}",
    msgRoute: "المسار المفضّل: {route}",
    msgRef: "الإعلان: {ref}",

    packagesTitle: "باقات تأسيس الشركات",
    packagesSub:
      "أسعار ابتدائية عامة لتأسيس الشركة فقط، كما تنشرها الجهات نفسها. التأشيرات أو مكتب أكبر أو أنشطة إضافية تُضاف فقط إذا طلبتها.",
    packagesIncludesTitle: "ما تحصل عليه",
    packagesNote:
      "هذه هي الأسعار الابتدائية المنشورة من الجهات نفسها لتأسيس الشركة، وقد قُرئت في 19 و20 ديسمبر 2026: جهة الترخيص في دبي وغرفة دبي ودائرة الأراضي والأملاك في دبي وكل منطقة حرة مذكورة أعلاه. يمكن أن تتغيّر. أتعاب خدمتنا منفصلة، وترى المجموع الكامل قبل الدفع.",
    packages: [
      {
        icon: "building",
        title: "شركة في البر الرئيسي",
        forWho: "للمحلات والخدمات والمقاولات وأي نشاط يبيع داخل الإمارات.",
        priceLabel: "السعر يبدأ من",
        price: "{govmain} درهم",
        priceNote: "أصغر رخصة في دبي، رخصة التاجر الإلكتروني: {etrader} درهم رسوم الرخصة و{chamber} درهم لغرفة دبي، بدون تأشيرة. تُضاف أتعاب خدمتنا ابتداءً من {fee} درهم.",
        rows: [
          { label: "رخصة التاجر الإلكتروني", value: "ابتداءً من {govmain} درهم", strong: true },
          { label: "حجز الاسم التجاري", value: "{name} درهم" },
          { label: "رسوم الغرفة، تجارة بسيطة", value: "{chamberSimple} درهم سنوياً" },
          { label: "رسوم الغرفة، تجارة عامة", value: "{chamberTrading} درهم سنوياً" },
          { label: "تسجيل عقد إيجار المكتب (إيجاري)", value: "{ejari} درهم" },
          { label: "رسوم رخصة الشركة (ذ.م.م)", value: "تُحدَّد حسب نشاطك" },
          { label: "أتعاب خدمتنا", value: "ابتداءً من {fee} درهم" },
        ],
        includes: [
          "مراجعة نشاطك واختيار نوع الرخصة المناسب",
          "تجهيز الطلب وتقديمه إلى جهة الترخيص في دبي",
          "تحديثات عبر واتساب في كل خطوة",
          "المجموع الكامل يُرسل قبل الدفع",
        ],
        extra: "السعر الابتدائي لرخصة التاجر الإلكتروني: رخصة منزلية لمالك واحد يبيع عبر الإنترنت أو وسائل التواصل. لرخصة الشركة (ذ.م.م) أو المحل أو المكتب تحدّد دبي رسوم الرخصة حسب نشاطك، فتظهر في عرض السعر. إيجار المكتب والموافقات الأخرى والتأشيرات إضافية.",
        cta: "أرسلوا لي سعر البر الرئيسي",
        message:
          "مرحباً، رأيت أسعار البر الرئيسي في موقعكم (تبدأ من {govmain} درهم). أرجو إرسال السعر الكامل لنشاطي.",
      },
      {
        icon: "city",
        title: "شركة في المنطقة الحرة",
        forWho: "للتجارة والأعمال عبر الإنترنت والاستشارات والخدمات لعملاء خارج الدولة.",
        priceLabel: "السعر يبدأ من",
        price: "{zone} درهم",
        priceNote: "أقل سعر رخصة تنشره منطقة حرة، بدون تأشيرة. تُضاف أتعاب خدمتنا ابتداءً من {fee} درهم.",
        rows: [
          { label: "مدينة الشارقة للإعلام (شمس)", value: "ابتداءً من {zone} درهم", strong: true },
          { label: "راكز، رأس الخيمة", value: "{rakez} درهم" },
          { label: "دبي الجنوب بزنس هب", value: "ابتداءً من {dubai} درهم" },
          { label: "المنطقة الحرة ميدان، دبي", value: "{dubai} درهم" },
          { label: "أتعاب خدمتنا", value: "ابتداءً من {fee} درهم" },
        ],
        includes: [
          "رخصة تجارية من المنطقة الحرة",
          "مكتب مشترك وعقد إيجار من المنطقة الحرة",
          "مساعدتك في اختيار المنطقة والأنشطة",
          "تجهيز الطلب وتقديمه إلى المنطقة الحرة",
        ],
        extra: "غير مشمول في هذه الأسعار: التأشيرات وبطاقة المنشأة والفحص الطبي والهوية الإماراتية. تحصّلها كل منطقة حرة بشكل منفصل.",
        cta: "أرسلوا لي سعر المنطقة الحرة",
        message:
          "مرحباً، رأيت أسعار المنطقة الحرة في موقعكم (تبدأ من {zone} درهم). أرجو إرسال السعر الكامل لنشاطي.",
      },
    ],

    typesTitle: "اختر مسار التأسيس المناسب",
    typesSub: "يعتمد الخيار الأنسب لك على نشاطك التجاري، ومكان عملائك، وطريقة عملك.",
    routesCta: "ساعدني في الاختيار",
    about:
      "تأسيس شركة في الإمارات يمرّ بأربع مراحل: تختار نوع الشركة (البر الرئيسي أو المنطقة الحرة أو أوفشور)، ثم تحجز الاسم التجاري، ثم تحصل على الموافقات، ثم تستلم رخصتك التجارية من الجهة المرخِّصة. {brand} شركة خاصة في دبي. نجهّز هذا الملف ونقدّمه عنك.",
    types: [
      {
        icon: "building",
        title: "شركة في البر الرئيسي",
        summary:
          "مناسبة إذا أردت العمل في جميع أنحاء الإمارات، والتعامل مع الجهات الحكومية وعملاء القطاع الخاص، ومرونة أكبر في إدارة عملك.",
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
        icon: "city",
        title: "شركة في منطقة حرة",
        summary:
          "خيار شائع للتجارة والأعمال الإلكترونية والاستشارات، وغالباً بإجراءات أبسط وتملّك أجنبي بنسبة 100% ومكتب مشترك بدلاً من مكتب كامل.",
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
        summary: "لتملّك العقارات أو الأسهم أو الأصول الأخرى، وللأعمال خارج الإمارات. لا تمنح تأشيرات إقامة.",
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

    quickTitle: "لست متأكداً من المسار المناسب؟ أجب عن 3 أسئلة سريعة",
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

    stepsTitle: "نرافقك في كل خطوة من التأسيس",
    stepsSub: "إجراءات بسيطة وواضحة من رسالتك الأولى حتى استلام رخصتك التجارية.",
    steps: [
      {
        icon: "chat",
        title: "ناقش نشاطك",
        text: "أخبرنا بفكرة مشروعك وما تحتاج إليه.",
      },
      {
        icon: "scale",
        title: "قارن خيارات التأسيس",
        text: "احصل على التوصية المناسبة: البر الرئيسي أو المنطقة الحرة.",
      },
      {
        icon: "fileText",
        title: "جهّز المستندات",
        text: "نرشدك إلى المستندات المطلوبة.",
      },
      {
        icon: "monitorCheck",
        title: "حجز الاسم والموافقة المبدئية",
        text: "نحجز اسمك التجاري ونحصل على الموافقات اللازمة.",
      },
      {
        icon: "certificate",
        title: "الرخصة والخطوات التالية",
        text: "تستلم رخصتك ونساعدك فيما بعدها، مثل التأشيرات والحساب البنكي.",
      },
    ],

    docsTitle: "المستندات المطلوب تجهيزها",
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

    faqTitle: "الأسئلة الشائعة",
    faq: [
      {
        question: "البر الرئيسي أم المنطقة الحرة: أيهما أفضل؟",
        answer:
          "يعتمد ذلك على طبيعة عملك. شركة البر الرئيسي يمكنها العمل في أي مكان داخل الإمارات. شركة المنطقة الحرة غالباً أبسط وقد تكون أقل تكلفة، لكن عليها قيود في التعامل داخل الدولة. أخبرنا عن نشاطك ونشرح لك الخيار الأنسب.",
      },
      {
        question: "ماذا يحدث خلال الاستشارة المجانية؟",
        answer:
          "تخبرنا عبر واتساب عن نشاط شركتك، ومكان عملائك، وعدد التأشيرات التي تحتاج إليها. نشرح لك خيارات البر الرئيسي والمنطقة الحرة المناسبة لنشاطك، ونرسل قائمة المستندات وعرض سعر يبيّن رسوم خدمتنا والرسوم الحكومية منفصلة. الاستشارة مجانية، والقرار بعدها لك.",
      },
      {
        question: "كم يستغرق تأسيس شركة في الإمارات؟",
        answer:
          "يعتمد ذلك على نوع الشركة ونشاطك. بعض الرخص تصدر سريعاً، وبعضها يحتاج إلى موافقات إضافية ويستغرق وقتاً أطول. نخبرك بالمدة المتوقعة قبل الدفع.",
      },
      {
        question: "هل أحتاج إلى شريك مواطن؟",
        answer:
          "في شركات المنطقة الحرة لا. وفي معظم أنشطة البر الرئيسي لم يعد المستثمر الأجنبي بحاجة إلى شريك مواطن، ويمكنه تملّك الشركة بنسبة 100%. تبقى لبعض الأنشطة شروط خاصة. نتحقق من نشاطك ونخبرك قبل أن تبدأ.",
      },
      {
        question: "كم تكلفة تأسيس شركة في الإمارات؟",
        answer:
          "لا يوجد سعر واحد. تعتمد التكلفة على أربعة أمور: نشاطك، ونوع الشركة، وعدد التأشيرات، والمكتب الذي تختاره. عرض السعر يبيّن رسوم خدمتنا والرسوم الحكومية منفصلتين، فترى السعر الكامل قبل أن تدفع.",
      },
      {
        question: "هل يمكن للأجنبي تملّك شركة في الإمارات بنسبة 100%؟",
        answer:
          "نعم، في معظم الحالات. شركات المناطق الحرة مملوكة للأجانب بنسبة 100%. وفي معظم أنشطة البر الرئيسي يمكن للمستثمر الأجنبي التملّك بنسبة 100% أيضاً. تبقى لبعض الأنشطة شروط خاصة. نتحقق من نشاطك ونخبرك قبل أن تبدأ.",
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
    noteGuide: "وفي دبي، تشرح دائرة الاقتصاد والسياحة خطوات التأسيس في البر الرئيسي والمناطق الحرة:",
    noteGuideLabel: "استثمر في دبي: تأسيس الشركات (الدليل الرسمي)",
    noteFees:
      "إذا استخدمت خدمتنا، فستدفع رسوم خدمتنا إضافةً إلى الرسوم الحكومية. نعرض الاثنين منفصلين في عرض السعر قبل أن تدفع.",

    relatedTitle: "خدمات قد تحتاج إليها بعد ذلك",
    relatedText: "الفريق نفسه يتولى هذه الخدمات لشركتك الجديدة.",
    relatedDubai: "تأسيس شركة في دبي",
    fromService: "تقارن بين خيارات الدولة كلها؟ اقرأ عن تأسيس الشركات في الإمارات: البر الرئيسي والمنطقة الحرة والأوفشور",

    endTitle: "مستعد لتأسيس شركتك في الإمارات؟",
    endText: "احجز استشارتك المجانية عبر واتساب واحصل على إرشاد واضح قبل أن تبدأ.",
    endCta: "احصل على استشارة مجانية",
  },
};
