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
   * Prices: two summary cards and the complete price list.
   * The amounts are not here. They are in `src/data/setupPrices.ts`.
   * `{fee}` is replaced with `setupFeeFrom` from src/config/site.ts.
   */
  packagesNote: string;
  /** Row labels and words used on the cards and in the list. */
  listTitle: string;
  listSub: string;
  listFreeZones: string;
  listMainland: string;
  listNoPriceTitle: string;
  visaNone: string;
  visaOne: string;
  setByActivity: string;
  sourceLabel: string;
  /**
   * "What will I pay the government?": one card for the mainland, one for free zones.
   * Values may use {fzLow}, {dubaiLow}, {dmcc} and {etrader}, filled from the price data.
   */
  costCards: {
    icon: IconKey;
    title: string;
    sub: string;
    rows: { label: string; value: string }[];
    foot: string;
    cta: string;
    message: string;
  }[];
  /** Summary line under the price list toggle. */
  priceListToggle: string;

  /* "How it works": a short visual timeline of what we do. */
  processTitle: string;
  processSub: string;
  process: { icon: IconKey; title: string; text: string }[];

  /*
   * The busy Dubai areas the page targets first. The office is in Al Qusais ONLY:
   * never write that there is an office in Deira or Business Bay.
   */
  areasTitle: string;
  areasSub: string;
  areasNote: string;
  areas: { name: string; text: string; metro: string; cta: string; message: string }[];
  areasMetroLabel: string;

  /* Words a first-time visitor meets, in plain language. */
  glossaryTitle: string;
  glossarySub: string;
  glossary: { term: string; text: string }[];

  /* Call to action between the steps and the price list. */
  midTitle: string;
  midText: string;

  /* Two extra questions in the hero form. */
  formVisas: string;
  visaOptions: string[];
  msgVisas: string;
  formStart: string;
  startOptions: string[];
  msgStart: string;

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
  /** Labels and summaries for the two step lists. The steps are in src/data/setupSteps.ts. */
  stepsMainlandTitle: string;
  stepsMainlandSub: string;
  stepsMainlandSum: string;
  stepsFreeZoneTitle: string;
  stepsFreeZoneSub: string;
  /** `{total}` is the DMCC first-year total, `{dmccPkg}` its cheapest package. */
  stepsFreeZoneSum: string;
  stepsPaidTo: string;
  stepsFee: string;
  stepsSource: string;
  /** `{date}` is the date the fees were read. */
  stepsChecked: string;

  /*
   * Short answer near the top of the page, for readers in a hurry and for search
   * engines and AI assistants. Placeholders: {fzLow}, {dubaiLow}, {dmcc}, {address}.
   */
  quickTitle2: string;
  quickAnswer: string;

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
    metaTitle: "Business Setup Cost in Dubai: Al Qusais, Deira, Business Bay",
    metaDescription:
      "Every step and government fee to open a company in Dubai, from official sites. Business setup in Al Qusais, Deira and Business Bay from our Al Qusais office.",

    pageName: "Business setup in the UAE",

    eyebrow: "Al Qusais · Deira · Business Bay",
    heroTitle: "Business Setup in Dubai: Every Step and Government Fee",
    heroMark: "Government Fee",
    heroSub:
      "New to business setup? We explain your options in plain words, show you the government fees, and handle the paperwork from our office in Al Qusais, Dubai.",
    // TODO owner: confirm the first consultation is free of charge
    heroTrust: [
      { icon: "headset", text: "Free consultation" },
      { icon: "mapPin", text: "Office in Al Qusais, Dubai" },
      { icon: "fileText", text: "Fees from government websites" },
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

    packagesNote:
      "We read every price on the authority's own website on 20 December 2026 (the Dubai eTrader fee on 19 December). They are the authorities' prices, not ours, and they can change at any time. Most pages do not say whether VAT is included. Send us your activity on WhatsApp for your full quote.",
    listTitle: "Complete price list",
    listSub:
      "Every Dubai free zone and the Dubai mainland fees we checked, with the cheapest package each one publishes. Each price was read on that authority's own website.",
    listFreeZones: "Free zones",
    listMainland: "Mainland",
    listNoPriceTitle: "No price on their websites",
    visaNone: "no visa",
    visaOne: "1 visa",
    setByActivity: "set by your activity",
    sourceLabel: "official page",
    costCards: [
      {
        icon: "building",
        title: "Mainland company in Dubai",
        sub: "Government fees you can already count, before the licence itself:",
        rows: [
          { label: "Trade name (DET)", value: "AED 620" },
          { label: "Office lease registered in Ejari (DLD)", value: "AED 177.75 to AED 220" },
          { label: "Dubai Chambers membership", value: "AED 300 to AED 2,200 a year" },
          { label: "Establishment card (GDRFA Dubai)", value: "AED 200 + 5% VAT + AED 70" },
          { label: "Labour file (MOHRE)", value: "AED 406" },
          { label: "Trade licence (DET)", value: "Depends on your activity" },
        ],
        foot: "The smallest Dubai licence, the eTrader licence for one owner working online or from home, is AED {etrader} with the Dubai Chambers fee. Office rent and visas are extra.",
        cta: "Get my mainland total",
        message:
          "Hello, I saw your business setup page. I want a mainland company in Dubai. Please tell me the full cost for my activity.",
      },
      {
        icon: "city",
        title: "Free zone company",
        sub: "Each free zone sets one price list. What they publish:",
        rows: [
          { label: "Cheapest Dubai free zone package with a desk", value: "from AED {dubaiLow} a year" },
          { label: "JAFZA licence fee alone", value: "from AED 5,000 a year" },
          { label: "DMCC, all first-year fees before desk and visas", value: "AED {dmcc}" },
          { label: "Establishment card at DMCC", value: "AED 1,825 a year" },
          { label: "Employment visa at DMCC", value: "from AED 2,237" },
          { label: "Corporate tax registration (FTA)", value: "Free" },
        ],
        foot: "Prices differ a lot between free zones. Tell us your activity and how many visas you need, and we compare the zones for you.",
        cta: "Get my free zone total",
        message:
          "Hello, I saw your business setup page. I want a free zone company. Please compare the free zones and tell me the full cost for my activity.",
      },
    ],
    priceListToggle: "See every published price in Dubai",

    areasTitle: "Business setup in Al Qusais, Deira and Business Bay",
    areasSub:
      "Looking for a business setup company in Al Qusais, or business setup consultants in Deira or Business Bay? All three busy areas are on the Dubai mainland.",
    areasNote:
      "Our office is in Al Qusais. For companies in Deira and Business Bay we prepare the file from there and keep you updated on WhatsApp.",
    areasMetroLabel: "Metro",
    areas: [
      {
        name: "Al Qusais",
        text: "Shops, offices, workshops and warehouses near the Sharjah border. Our office is here, in Al Qusais 2 near Al Tawar Centre. A company here is licensed by DET and registers its lease in Ejari.",
        metro: "Al Qusais station, Green Line",
        cta: "Set up in Al Qusais",
        message: "Hello, I want to set up a company in Al Qusais, Dubai. Please send me the steps and the full price.",
      },
      {
        name: "Deira",
        text: "Dubai's old trading district around the creek and the souks, popular for trading, general trading, travel and retail. A company here is licensed by DET and registers its lease in Ejari.",
        metro: "Union station, where the Red and Green lines meet",
        cta: "Set up in Deira",
        message: "Hello, I want to set up a company in Deira, Dubai. Please send me the steps and the full price.",
      },
      {
        name: "Business Bay",
        text: "An office district beside Downtown Dubai, popular with consulting, marketing, real estate and IT firms. A company here is licensed by DET and registers its office lease in Ejari.",
        metro: "Business Bay station, Red Line",
        cta: "Set up in Business Bay",
        message: "Hello, I want to set up a company in Business Bay, Dubai. Please send me the steps and the full price.",
      },
    ],

    processTitle: "How it works with BizzAxiss",
    processSub: "You talk to one person on WhatsApp. We do the paperwork.",
    process: [
      {
        icon: "chat",
        title: "Message us",
        text: "Tell us your business idea and how many visas you need. The first consultation is free.",
      },
      {
        icon: "scale",
        title: "Get a clear plan",
        text: "We tell you mainland or free zone, the documents you need and the full total before you pay.",
      },
      {
        icon: "fileText",
        title: "We handle the applications",
        text: "Trade name, approvals and the licence application, with updates on WhatsApp at every step.",
      },
      {
        icon: "certificate",
        title: "Receive your licence",
        text: "Your trade licence is issued and your company can start working.",
      },
      {
        icon: "passport",
        title: "Visas and next steps",
        text: "Residence visas, Emirates ID and help with the company bank account, if you need them.",
      },
    ],

    glossaryTitle: "Words you will hear, explained simply",
    glossarySub: "New to business setup? These are the terms that come up most.",
    glossary: [
      {
        term: "Mainland company",
        text: "A company licensed by the emirate's economic department (DET in Dubai). It can sell anywhere in the UAE.",
      },
      {
        term: "Free zone company",
        text: "A company licensed by a free zone's own authority. It works inside its zone and abroad, and selling on the mainland has limits.",
      },
      {
        term: "Trade licence",
        text: "The official permit that lists what your company may do. It is renewed every year.",
      },
      {
        term: "Trade name",
        text: "Your company's registered name. It must show the activity and the legal form, as in \"XYZ Trading LLC\".",
      },
      {
        term: "Initial approval",
        text: "The government's first yes. It lets you rent an office, but not start trading yet.",
      },
      {
        term: "Ejari",
        text: "Dubai's system for registering an office or shop tenancy contract, run by Dubai Land Department.",
      },
      {
        term: "Memorandum of association (MoA)",
        text: "The founding contract of a limited liability company (LLC), signed by the owners in front of a notary.",
      },
      {
        term: "Establishment card",
        text: "The company's immigration file. Without it, the company cannot sponsor visas.",
      },
      {
        term: "Corporate tax registration",
        text: "Every new company registers with the Federal Tax Authority within three months. Registration is free.",
      },
    ],

    midTitle: "Tell us your activity. We send your exact total.",
    midText: "Free consultation on WhatsApp, with no payment to ask.",

    formVisas: "How many visas do you need?",
    visaOptions: ["None", "1", "2 to 3", "4 or more", "Not sure"],
    msgVisas: "Visas needed: {answer}",
    formStart: "When do you want to start?",
    startOptions: ["This month", "In 1 to 3 months", "Just checking prices"],
    msgStart: "Start: {answer}",

    typesTitle: "Mainland or free zone: which one is right for you?",
    typesSub:
      "There are two main ways to open a company in Dubai. The right one depends on where your customers are and what you sell.",
    routesCta: "Help me choose",
    about:
      "Business setup, also called company formation, in the UAE has four parts: you choose the company type (mainland, free zone or offshore), reserve a trade name, get the approvals, and receive your trade licence from the licensing authority. {brand} is a private business services company with an office in Al Qusais, Dubai. We prepare this file and submit it for you.",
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

    stepsTitle: "Steps and government fees to open a company in Dubai",
    stepsSub:
      "Each step, who you pay and the fee the authority publishes on its own website, with the official source named under each fee.",
    stepsMainlandTitle: "Mainland company in Dubai",
    stepsMainlandSub:
      "For a company licensed by the Department of Economy and Tourism (DET), with an office, shop or workshop in areas such as Al Qusais, Deira or Business Bay.",
    stepsMainlandSum:
      "Dubai publishes no single total for a mainland company. The fixed amounts you can count before the licence are AED 620 for the trade name and AED 177.75 to AED 220 for Ejari. The licence fee depends on your activity, so it is on your quote, with the rent and the visas.",
    stepsFreeZoneTitle: "Free zone company in Dubai",
    stepsFreeZoneSub:
      "Each free zone sets its own fees. The amounts below are from DMCC, a free zone of the Government of Dubai, as an example. Zones with lower starting prices are in the price list further down this page.",
    stepsFreeZoneSum:
      "At DMCC, the one-time and first-year fees above add up to AED {total}, before the desk, the visas and the AED 20 Knowledge and Innovation Dirham fee that DMCC adds to its charges. DMCC also sells packages with a flexi desk from AED {dmccPkg}.",
    stepsPaidTo: "Paid to",
    stepsFee: "Official fee",
    stepsSource: "Source",
    stepsChecked:
      "Fees read on each authority's own website on {date}. They are the authorities' fees, and they can change.",

    quickTitle2: "How much does it cost to set up a company in Dubai?",
    quickAnswer:
      "There is no single government price. On the Dubai mainland, DET charges AED 620 for the trade name, Ejari costs AED 177.75 to AED 220, Dubai Chambers membership is AED 300 to AED 2,200 a year, and the licence fee depends on your activity and legal form. In a Dubai free zone, the zone sets one price list: packages with a desk start from AED {dubaiLow} a year. Visas and the office are added on top. The same rules apply in Al Qusais, Deira and Business Bay, because all three are on the Dubai mainland. Every figure on this page comes from the authorities' own websites.",

    docsTitle: "Documents to prepare",
    costTitle: "What does it cost?",
    costText:
      "The price depends on your activity, the company type, the number of visas and the office you choose. So there is no single price for everyone.",
    costListTitle: "Your quote shows each part:",
    costList: [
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
          "You tell us on WhatsApp what your business will do, where your customers will be and how many visas you need. We explain the mainland and free zone options for your activity, list the documents and send your full quote. The consultation is free, and you decide later whether to go ahead.",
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
          "There is no single price. The cost depends on four things: your activity, the company type, the number of visas and the office you choose. The steps and government fees on this page show each part. Send us your activity on WhatsApp and we send your full quote before you pay.",
      },
      {
        question: "What government fees do I pay to open a mainland company in Dubai?",
        answer:
          "DET charges AED 620 to book the trade name. Registering the office lease in Ejari costs AED 177.75 online or AED 220 at a trustee centre. Dubai Chambers membership is AED 300 to AED 2,200 a year. The immigration establishment card is AED 200 plus 5% VAT and small fees. The licence fee itself depends on the licence type, legal form and activities, so DET shows it on your payment voucher. We checked these fees on 20 December 2026.",
      },
      {
        question: "How much does a free zone company cost in Dubai?",
        answer:
          "Each free zone sets its own price. The Dubai free zone packages we checked start from AED {dubaiLow} a year. DMCC lists AED {dmcc} in one-time and first-year fees before the desk and the visas. Free zones in other emirates publish lower starting prices. The price list on this page links to each zone's own website.",
      },
      {
        question: "Do I need to register my new company for corporate tax?",
        answer:
          "Yes. The Federal Tax Authority says a company incorporated on or after 1 March 2024 must register within three months of its incorporation, and registration is free. The Ministry of Finance says late registration carries a penalty of AED 10,000. This applies to mainland and free zone companies.",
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
        question: "Can you set up a company in Deira or Business Bay?",
        answer:
          "Yes. Deira and Business Bay are both on the Dubai mainland, so the licence comes from DET and the office lease is registered in Ejari, as for any Dubai mainland company. Our office is in Al Qusais, and we handle files for Deira and Business Bay from there and on WhatsApp.",
      },
      {
        question: "Where is your office in Dubai?",
        answer:
          "Our office is at {address}. Al Qusais is on the Dubai mainland, so a company with premises here is licensed by DET. You can also start everything on WhatsApp and visit us only when you need to.",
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
      "You can apply for a trade licence yourself, directly with the licensing authority. Official information is on the UAE Government portal,",
    noteLinkLabel: "u.ae",
    noteGuide:
      "For Dubai, the Department of Economy and Tourism explains mainland and free zone setup step by step on",
    noteGuideLabel: "Invest in Dubai, its official guide",
    noteFees:
      "Government fees are paid to the authorities. Your quote on WhatsApp shows the full total before you pay.",

    relatedTitle: "Services you may need next",
    relatedText: "The same team can handle these for your new company.",
    relatedDubai: "Business setup in Dubai",
    fromService: "Comparing the whole country? See business setup in the UAE: mainland, free zone and offshore",

    endTitle: "Ready to Set Up Your Business in Dubai?",
    endText: "Book your free consultation on WhatsApp and get clear guidance before you start.",
    endCta: "Get a Free Consultation",
  },

  ar: {
    metaTitle: "تكلفة تأسيس شركة في دبي: القصيص وديرة والخليج التجاري",
    metaDescription:
      "كل خطوة ورسم حكومي لتأسيس شركة في دبي من المواقع الرسمية. تأسيس الشركات في القصيص وديرة والخليج التجاري من مكتبنا في القصيص.",

    pageName: "تأسيس الشركات في الإمارات",

    eyebrow: "القصيص · ديرة · الخليج التجاري",
    heroTitle: "تأسيس شركة في دبي: كل خطوة وكل رسم حكومي",
    heroMark: "كل رسم حكومي",
    heroSub:
      "جديد في تأسيس الشركات؟ نشرح لك خياراتك بكلمات بسيطة، ونعرض لك الرسوم الحكومية، ونتولّى المعاملات من مكتبنا في القصيص، دبي.",
    heroTrust: [
      { icon: "headset", text: "استشارة مجانية" },
      { icon: "mapPin", text: "مكتبنا في القصيص، دبي" },
      { icon: "fileText", text: "رسوم من المواقع الحكومية" },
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

    packagesNote:
      "قرأنا كل سعر من موقع الجهة نفسها في 20 ديسمبر 2026 (ورسم رخصة التاجر الإلكتروني في دبي في 19 ديسمبر). هي أسعار الجهات وليست أسعارنا، ويمكن أن تتغيّر في أي وقت. معظم الصفحات لا تذكر إن كانت الضريبة مشمولة. أرسل لنا نشاطك عبر واتساب لتحصل على عرض سعرك الكامل.",
    listTitle: "قائمة الأسعار الكاملة",
    listSub:
      "كل منطقة حرة في دبي ورسوم البر الرئيسي في دبي التي راجعناها، مع أرخص باقة تنشرها كل جهة. قرأنا كل سعر من موقع الجهة نفسها.",
    listFreeZones: "المناطق الحرة",
    listMainland: "البر الرئيسي",
    listNoPriceTitle: "لا سعر منشور على مواقعها",
    visaNone: "بدون تأشيرة",
    visaOne: "تأشيرة واحدة",
    setByActivity: "تُحدَّد حسب نشاطك",
    sourceLabel: "الصفحة الرسمية",
    costCards: [
      {
        icon: "building",
        title: "شركة في البر الرئيسي بدبي",
        sub: "رسوم حكومية يمكنك حسابها من الآن، قبل رسم الرخصة نفسها:",
        rows: [
          { label: "الاسم التجاري (دائرة الاقتصاد والسياحة)", value: "620 درهماً" },
          { label: "تسجيل عقد إيجار المكتب في إيجاري", value: "من 177.75 إلى 220 درهماً" },
          { label: "عضوية غرف دبي", value: "من 300 إلى 2,200 درهم سنوياً" },
          { label: "بطاقة المنشأة (إقامة دبي)", value: "200 درهم + ضريبة 5% + 70 درهماً" },
          { label: "ملف العمل (وزارة الموارد البشرية)", value: "406 دراهم" },
          { label: "الرخصة التجارية (دائرة الاقتصاد والسياحة)", value: "تعتمد على نشاطك" },
        ],
        foot: "أصغر رخصة في دبي، وهي رخصة التاجر الإلكتروني لمالك واحد يعمل عبر الإنترنت أو من المنزل، تكلّف {etrader} درهم مع رسم غرف دبي. إيجار المكتب والتأشيرات إضافية.",
        cta: "أرسلوا لي مجموع البر الرئيسي",
        message:
          "مرحباً، شاهدت صفحة تأسيس الشركات. أرغب في شركة في البر الرئيسي بدبي. أرجو إخباري بالتكلفة الكاملة لنشاطي.",
      },
      {
        icon: "city",
        title: "شركة في المنطقة الحرة",
        sub: "لكل منطقة حرة قائمة أسعار واحدة. هذا ما تنشره:",
        rows: [
          { label: "أرخص باقة في مناطق دبي الحرة تشمل مكتباً", value: "ابتداءً من {dubaiLow} درهم سنوياً" },
          { label: "رسم رخصة جافزا وحده", value: "ابتداءً من 5,000 درهم سنوياً" },
          { label: "مركز دبي للسلع المتعددة، رسوم السنة الأولى قبل المكتب والتأشيرات", value: "{dmcc} درهم" },
          { label: "بطاقة المنشأة في المركز", value: "1,825 درهماً سنوياً" },
          { label: "تأشيرة العمل في المركز", value: "ابتداءً من 2,237 درهماً" },
          { label: "التسجيل في ضريبة الشركات", value: "مجاني" },
        ],
        foot: "تختلف الأسعار كثيراً بين المناطق الحرة. أخبرنا بنشاطك وعدد التأشيرات التي تحتاجها، ونقارن المناطق لك.",
        cta: "أرسلوا لي مجموع المنطقة الحرة",
        message:
          "مرحباً، شاهدت صفحة تأسيس الشركات. أرغب في شركة في منطقة حرة. أرجو مقارنة المناطق الحرة وإخباري بالتكلفة الكاملة لنشاطي.",
      },
    ],
    priceListToggle: "اطّلع على كل الأسعار المنشورة في دبي",

    areasTitle: "تأسيس الشركات في القصيص وديرة والخليج التجاري",
    areasSub:
      "تبحث عن شركة تأسيس أعمال في القصيص، أو مستشاري تأسيس شركات في ديرة أو الخليج التجاري؟ المناطق الثلاث من أكثر مناطق دبي حركة، وجميعها في البر الرئيسي.",
    areasNote:
      "مكتبنا في القصيص. وللشركات في ديرة والخليج التجاري نجهّز الملف من هناك ونبقيك على اطلاع عبر واتساب.",
    areasMetroLabel: "المترو",
    areas: [
      {
        name: "القصيص",
        text: "محلات ومكاتب وورش ومستودعات قرب حدود الشارقة. مكتبنا هنا، في القصيص 2 قرب مركز الطوار. ترخّص دائرة الاقتصاد والسياحة الشركة هنا، ويُسجَّل عقد إيجارها في إيجاري.",
        metro: "محطة القصيص، الخط الأخضر",
        cta: "أسّس في القصيص",
        message: "مرحباً، أرغب في تأسيس شركة في القصيص، دبي. أرجو إرسال الخطوات والسعر الكامل.",
      },
      {
        name: "ديرة",
        text: "حيّ التجارة القديم في دبي حول الخور والأسواق، ويقصده أصحاب التجارة والتجارة العامة والسفر والتجزئة. ترخّص دائرة الاقتصاد والسياحة الشركة هنا، ويُسجَّل عقد إيجارها في إيجاري.",
        metro: "محطة الاتحاد، ملتقى الخطين الأحمر والأخضر",
        cta: "أسّس في ديرة",
        message: "مرحباً، أرغب في تأسيس شركة في ديرة، دبي. أرجو إرسال الخطوات والسعر الكامل.",
      },
      {
        name: "الخليج التجاري",
        text: "حيّ مكاتب بجوار وسط مدينة دبي، تختاره شركات الاستشارات والتسويق والعقارات وتقنية المعلومات. ترخّص دائرة الاقتصاد والسياحة الشركة هنا، ويُسجَّل عقد إيجار مكتبها في إيجاري.",
        metro: "محطة الخليج التجاري، الخط الأحمر",
        cta: "أسّس في الخليج التجاري",
        message: "مرحباً، أرغب في تأسيس شركة في الخليج التجاري، دبي. أرجو إرسال الخطوات والسعر الكامل.",
      },
    ],

    processTitle: "كيف نعمل معك في BizzAxiss",
    processSub: "تتحدث مع شخص واحد عبر واتساب، ونتولّى نحن المعاملات.",
    process: [
      {
        icon: "chat",
        title: "راسلنا",
        text: "أخبرنا بفكرة مشروعك وعدد التأشيرات التي تحتاجها. الاستشارة الأولى مجانية.",
      },
      {
        icon: "scale",
        title: "احصل على خطة واضحة",
        text: "نخبرك بالبر الرئيسي أو المنطقة الحرة، والمستندات المطلوبة، والمجموع الكامل قبل أن تدفع.",
      },
      {
        icon: "fileText",
        title: "نتولّى الطلبات",
        text: "الاسم التجاري والموافقات وطلب الرخصة، مع تحديثات عبر واتساب في كل خطوة.",
      },
      {
        icon: "certificate",
        title: "استلم رخصتك",
        text: "تصدر رخصتك التجارية وتبدأ شركتك العمل.",
      },
      {
        icon: "passport",
        title: "التأشيرات وما بعدها",
        text: "الإقامات والهوية الإماراتية والمساعدة في الحساب البنكي للشركة، إذا احتجت إليها.",
      },
    ],

    glossaryTitle: "مصطلحات ستسمعها، بشرح بسيط",
    glossarySub: "جديد في تأسيس الشركات؟ هذه أكثر المصطلحات تكراراً.",
    glossary: [
      {
        term: "شركة البر الرئيسي",
        text: "شركة ترخّصها الدائرة الاقتصادية في الإمارة (دائرة الاقتصاد والسياحة في دبي). يمكنها البيع في أي مكان داخل الدولة.",
      },
      {
        term: "شركة المنطقة الحرة",
        text: "شركة ترخّصها سلطة المنطقة الحرة. تعمل داخل منطقتها وخارج الدولة، وللبيع في البر الرئيسي قيود.",
      },
      {
        term: "الرخصة التجارية",
        text: "التصريح الرسمي الذي يحدّد ما يحق لشركتك القيام به، ويُجدَّد كل سنة.",
      },
      {
        term: "الاسم التجاري",
        text: "الاسم المسجّل لشركتك، ويجب أن يدلّ على النشاط والشكل القانوني، مثل \"XYZ للتجارة ذ.م.م\".",
      },
      {
        term: "الموافقة المبدئية",
        text: "أول موافقة من الحكومة. تتيح لك استئجار مكتب، لكنها لا تسمح بالبدء في العمل بعد.",
      },
      {
        term: "إيجاري",
        text: "نظام دبي لتسجيل عقود إيجار المكاتب والمحلات، وتديره دائرة الأراضي والأملاك.",
      },
      {
        term: "عقد التأسيس",
        text: "العقد الذي تقوم عليه الشركة ذات المسؤولية المحدودة، ويوقّعه الشركاء أمام الكاتب العدل.",
      },
      {
        term: "بطاقة المنشأة",
        text: "ملف الشركة لدى جهة الإقامة. من دونها لا تستطيع الشركة كفالة التأشيرات.",
      },
      {
        term: "التسجيل في ضريبة الشركات",
        text: "تسجّل كل شركة جديدة لدى الهيئة الاتحادية للضرائب خلال ثلاثة أشهر، والتسجيل مجاني.",
      },
    ],

    midTitle: "أخبرنا بنشاطك، ونرسل لك المجموع الدقيق.",
    midText: "استشارة مجانية عبر واتساب، دون أي دفع للسؤال.",

    formVisas: "كم تأشيرة تحتاج؟",
    visaOptions: ["لا شيء", "1", "من 2 إلى 3", "4 أو أكثر", "لست متأكداً"],
    msgVisas: "عدد التأشيرات: {answer}",
    formStart: "متى تريد أن تبدأ؟",
    startOptions: ["هذا الشهر", "خلال 1 إلى 3 أشهر", "أتحقق من الأسعار فقط"],
    msgStart: "موعد البدء: {answer}",

    typesTitle: "البر الرئيسي أم المنطقة الحرة: أيهما يناسبك؟",
    typesSub: "هناك طريقتان رئيسيتان لتأسيس شركة في دبي، ويعتمد الأنسب منهما على مكان عملائك وما تبيعه.",
    routesCta: "ساعدني في الاختيار",
    about:
      "تأسيس شركة في الإمارات يمرّ بأربع مراحل: تختار نوع الشركة (البر الرئيسي أو المنطقة الحرة أو أوفشور)، ثم تحجز الاسم التجاري، ثم تحصل على الموافقات، ثم تستلم رخصتك التجارية من الجهة المرخِّصة. {brand} شركة خاصة لخدمات الأعمال ولها مكتب في القصيص، دبي. نجهّز هذا الملف ونقدّمه عنك.",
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

    stepsTitle: "خطوات تأسيس شركة في دبي ورسومها الحكومية",
    stepsSub:
      "كل خطوة، والجهة التي تدفع لها، والرسم الذي تنشره على موقعها، مع اسم المصدر الرسمي تحت كل رسم.",
    stepsMainlandTitle: "شركة في البر الرئيسي بدبي",
    stepsMainlandSub:
      "لشركة ترخّصها دائرة الاقتصاد والسياحة، ولها مكتب أو محل أو ورشة في مناطق مثل القصيص أو ديرة أو الخليج التجاري.",
    stepsMainlandSum:
      "لا تنشر دبي مجموعاً واحداً لشركة البر الرئيسي. المبالغ الثابتة التي يمكنك حسابها قبل الرخصة هي 620 درهماً للاسم التجاري ومن 177.75 إلى 220 درهماً لإيجاري. أما رسم الرخصة فيعتمد على نشاطك، فيظهر في عرض السعر مع الإيجار والتأشيرات.",
    stepsFreeZoneTitle: "شركة في منطقة حرة بدبي",
    stepsFreeZoneSub:
      "لكل منطقة حرة رسومها الخاصة. المبالغ أدناه من مركز دبي للسلع المتعددة، وهو منطقة حرة تابعة لحكومة دبي، على سبيل المثال. المناطق ذات الأسعار الابتدائية الأقل في قائمة الأسعار أسفل هذه الصفحة.",
    stepsFreeZoneSum:
      "في مركز دبي للسلع المتعددة يبلغ مجموع الرسوم أعلاه لمرة واحدة وللسنة الأولى {total} درهم، قبل المكتب والتأشيرات ورسم المعرفة والابتكار البالغ 20 درهماً الذي يضيفه المركز إلى رسومه. ويقدّم المركز أيضاً باقات تشمل مكتباً مرناً ابتداءً من {dmccPkg} درهم.",
    stepsPaidTo: "يُدفع إلى",
    stepsFee: "الرسم الرسمي",
    stepsSource: "المصدر",
    stepsChecked:
      "قرأنا الرسوم من موقع كل جهة في {date}. هي رسوم الجهات، ويمكن أن تتغيّر.",

    quickTitle2: "كم تكلفة تأسيس شركة في دبي؟",
    quickAnswer:
      "لا يوجد سعر حكومي واحد. في البر الرئيسي بدبي تتقاضى دائرة الاقتصاد والسياحة 620 درهماً للاسم التجاري، ويكلّف إيجاري من 177.75 إلى 220 درهماً، وعضوية غرف دبي من 300 إلى 2,200 درهم سنوياً، ويعتمد رسم الرخصة على نشاطك وشكلك القانوني. وفي مناطق دبي الحرة تضع كل منطقة قائمة أسعار واحدة: تبدأ الباقات التي تشمل مكتباً من {dubaiLow} درهم سنوياً. وتُضاف التأشيرات والمكتب. والقواعد نفسها تنطبق في القصيص وديرة والخليج التجاري، لأنها جميعاً في البر الرئيسي لدبي. كل رقم في هذه الصفحة مأخوذ من مواقع الجهات نفسها.",

    docsTitle: "المستندات المطلوب تجهيزها",
    costTitle: "كم تكلّف؟",
    costText:
      "يعتمد السعر على نشاطك ونوع الشركة وعدد التأشيرات والمكتب الذي تختاره. لذلك لا يوجد سعر واحد للجميع.",
    costListTitle: "عرض السعر يبيّن كل جزء:",
    costList: [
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
          "تخبرنا عبر واتساب عن نشاط شركتك، ومكان عملائك، وعدد التأشيرات التي تحتاج إليها. نشرح لك خيارات البر الرئيسي والمنطقة الحرة المناسبة لنشاطك، ونرسل قائمة المستندات وعرض سعر كاملاً. الاستشارة مجانية، والقرار بعدها لك.",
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
          "لا يوجد سعر واحد. تعتمد التكلفة على أربعة أمور: نشاطك، ونوع الشركة، وعدد التأشيرات، والمكتب الذي تختاره. أرسل لنا نشاطك عبر واتساب ونرسل لك عرض السعر الكامل قبل أن تدفع.",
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
        question: "ما الرسوم الحكومية لتأسيس شركة في البر الرئيسي بدبي؟",
        answer:
          "تتقاضى دائرة الاقتصاد والسياحة 620 درهماً لحجز الاسم التجاري. ويكلّف تسجيل عقد إيجار المكتب في إيجاري 177.75 درهماً إلكترونياً أو 220 درهماً في مراكز أمين. وعضوية غرف دبي من 300 إلى 2,200 درهم سنوياً. وبطاقة المنشأة 200 درهم مع ضريبة 5% ورسوم صغيرة. أما رسم الرخصة نفسه فيعتمد على نوع الرخصة والشكل القانوني والأنشطة، فيظهر في قسيمة الدفع. راجعنا هذه الرسوم في 20 ديسمبر 2026.",
      },
      {
        question: "كم تكلفة شركة في منطقة حرة بدبي؟",
        answer:
          "لكل منطقة حرة سعرها الخاص. تبدأ باقات مناطق دبي الحرة التي راجعناها من {dubaiLow} درهم سنوياً. ويذكر مركز دبي للسلع المتعددة {dmcc} درهم رسوماً لمرة واحدة وللسنة الأولى قبل المكتب والتأشيرات. أرسل لنا نشاطك عبر واتساب ونقارن المناطق لك.",
      },
      {
        question: "هل يجب تسجيل شركتي الجديدة في ضريبة الشركات؟",
        answer:
          "نعم. تقول الهيئة الاتحادية للضرائب إن الشركة التي تأسست في 1 مارس 2024 أو بعده يجب أن تسجّل خلال ثلاثة أشهر من تأسيسها، والتسجيل مجاني. وتقول وزارة المالية إن التأخر في التسجيل عليه غرامة 10,000 درهم. وينطبق ذلك على شركات البر الرئيسي والمناطق الحرة.",
      },
      {
        question: "هل يمكنكم تأسيس شركة في ديرة أو الخليج التجاري؟",
        answer:
          "نعم. ديرة والخليج التجاري كلاهما في البر الرئيسي لدبي، فتصدر الرخصة من دائرة الاقتصاد والسياحة ويُسجَّل عقد إيجار المكتب في إيجاري، كأي شركة في البر الرئيسي لدبي. مكتبنا في القصيص، ونتولّى ملفات ديرة والخليج التجاري من هناك وعبر واتساب.",
      },
      {
        question: "أين مكتبكم في دبي؟",
        answer:
          "مكتبنا في {address}. القصيص في البر الرئيسي لدبي، فالشركة التي لها مقر هنا ترخّصها دائرة الاقتصاد والسياحة. ويمكنك أيضاً البدء بكل شيء عبر واتساب وزيارتنا فقط عند الحاجة.",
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
      "يمكنك التقدّم بطلب الرخصة التجارية بنفسك مباشرةً لدى الجهة المرخِّصة. المعلومات الرسمية متوفرة على بوابة حكومة الإمارات،",
    noteLinkLabel: "u.ae",
    noteGuide: "وفي دبي، تشرح دائرة الاقتصاد والسياحة خطوات التأسيس في البر الرئيسي والمناطق الحرة في",
    noteGuideLabel: "منصة استثمر في دبي، دليلها الرسمي",
    noteFees:
      "تُدفع الرسوم الحكومية إلى الجهات المختصة. ويبيّن عرض السعر عبر واتساب المجموع الكامل قبل أن تدفع.",

    relatedTitle: "خدمات قد تحتاج إليها بعد ذلك",
    relatedText: "الفريق نفسه يتولى هذه الخدمات لشركتك الجديدة.",
    relatedDubai: "تأسيس شركة في دبي",
    fromService: "تقارن بين خيارات الدولة كلها؟ اقرأ عن تأسيس الشركات في الإمارات: البر الرئيسي والمنطقة الحرة والأوفشور",

    endTitle: "مستعد لتأسيس شركتك في دبي؟",
    endText: "احجز استشارتك المجانية عبر واتساب واحصل على إرشاد واضح قبل أن تبدأ.",
    endCta: "احصل على استشارة مجانية",
  },
};
