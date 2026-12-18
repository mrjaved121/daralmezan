/**
 * ALL business details live in this one file.
 *
 * Edit the values below and save. The whole website updates.
 * If a value is empty (""), that line is hidden on the site.
 * Values that still look like a placeholder (for example "XXXX" or
 * "example.ae") are also hidden, so visitors never see them.
 */
export const site = {
  brandName: "BizzAxiss",
  brandNameAr: "بيز أكسس",
  tagline: "Business Services · Dubai",
  taglineAr: "خدمات الأعمال · دبي",

  whatsappNumber: "971589867555", // digits only, used for wa.me links
  phoneDisplay: "", // phone number for calls. Empty = call buttons are hidden (WhatsApp only)
  email: "info@bizzaxiss.com", // contact email

  addressLine:
    "Sharjah Islamic Building, Office No. 209, Al Qusais 2, Near Al Tawar Center, Dubai, United Arab Emirates",
  // TODO owner: check the Arabic building name matches the sign on the building
  addressLineAr:
    "بناية الشارقة الإسلامي، مكتب رقم 209، القصيص 2، بالقرب من مركز الطوار، دبي، الإمارات العربية المتحدة",
  // Map link used in the data for Google (structured data) and in llms.txt. It follows the written address above.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sharjah+Islamic+Building+Al+Qusais+2+Dubai",
  // The "Open in Google Maps" link that visitors see next to the address. It opens the same place as the map below.
  googleMapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=Amer+Lounge+Financial+Centre+Metro+Sheikh+Zayed+Road+Dubai",
  // Map shown on the contact page. In Google Maps: Share > Embed a map, copy only the src="..." address.
  googleMapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.7607395443765!2d55.27133739678954!3d25.211289999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f433217b88f27%3A0xeccdfa8b62404a0d!2sAmer%20Lounge%20Financial%20Centre%20Metro%20%7C%20Amer%20Center%20Sheikh%20Zayed%20Road%20%7C%20Visa%20Services!5e0!3m2!1sen!2sae!4v1797583793570!5m2!1sen!2sae",

  hours: "9:00 AM – 6:00 PM", // TODO owner: add the working days, e.g. "Mon – Sat, 9:00 AM – 6:00 PM"
  hoursAr: "9:00 صباحاً – 6:00 مساءً",
  hoursSchema: "", // Optional, for Google, once the days are known. Example: "Mo-Sa 09:00-18:00"

  licensedBy: "", // TODO owner: e.g. "Dubai Department of Economy and Tourism"
  licensedByAr: "", // e.g. "دائرة الاقتصاد والسياحة في دبي"
  licenceNumber: "", // TODO owner: trade licence number

  languages: ["English", "Arabic", "Urdu", "Hindi"], // TODO owner: confirm languages spoken

  showReviews: false, // keep false until real Google reviews exist
  googleReviewsUrl: "", // TODO owner: link to your Google reviews

  // Starting service fee for company setup, in AED, shown in the big title on the home page.
  // This is OUR fee only: licence and government fees are extra. Set to 0 to show the old title.
  setupFeeFrom: 2200,

  siteUrl: "https://bizzaxiss.com", // website address, no slash at the end

  /* -----------------------------------------------------------------------
   * Search engines and AI assistants. Everything here is optional.
   * These values are not shown as text on the pages. They go into the data
   * that Google, Bing, ChatGPT and other tools read about your business.
   * -------------------------------------------------------------------- */

  legalName: "", // TODO owner: company name exactly as written on the trade licence
  foundedYear: "", // TODO owner: the year the company started, e.g. "2019"

  // Places you serve.
  areasServed: ["Dubai"], // TODO owner: add other emirates if you serve them, e.g. "Sharjah"

  // Office position on the map. In Google Maps, right-click your office and copy the two numbers.
  latitude: "", // TODO owner: e.g. "25.2697"
  longitude: "", // TODO owner: e.g. "55.3095"

  // Your public profiles. Paste the full link. Empty ones are skipped.
  // Every one except Google is also shown as a link in the footer and on the contact page.
  profiles: {
    googleBusiness: "", // TODO owner: link to your Google Business Profile
    facebook: "https://www.facebook.com/bizzaxiss",
    instagram: "https://www.instagram.com/bizzaxiss/",
    threads: "https://www.threads.com/@bizzaxiss",
    linkedin: "",
    tiktok: "",
    youtube: "",
    x: "",
  },

  // Codes that prove the site is yours. Each tool gives you one when you add the site.
  googleSiteVerification: "", // TODO owner: from Google Search Console ("HTML tag" method)
  bingSiteVerification: "", // TODO owner: from Bing Webmaster Tools ("HTML meta tag" method)
  yandexSiteVerification: "", // optional: from Yandex Webmaster

  // Key for IndexNow, which tells Bing, Yandex and others about new pages. Leave it as it is.
  indexNowKey: "04e5fc1acf8f2581e4dc6fda793f0cc2",

  // The date you last checked that the service information is correct (year-month-day).
  // It is shown on service pages and sent to search engines. Change it when you update the text.
  lastUpdated: "2026-12-13",

  // Google Tag Manager container. Google Analytics (G-D9J43EFKD8) is loaded
  // through this container, so do not add GA code anywhere else.
  gtmId: "GTM-KRBMGKNB",
};

export type Site = typeof site;

/* -------------------------------------------------------------------------
 * Helpers. You do not need to edit anything below this line.
 * ---------------------------------------------------------------------- */

/** True when a value is empty or still looks like a placeholder. */
function isPlaceholder(value: string): boolean {
  const v = value.trim();
  if (v === "") return true;
  if (/x{2,}/i.test(v)) return true; // "XXX", "5X XXX XXXX"
  if (/\d[xX]/.test(v)) return true; // "5X"
  if (/[\[\]{}]/.test(v)) return true; // "[PRICE]"
  if (/(^|[@./])example\./i.test(v)) return true; // "info@example.ae"
  return false;
}

/** Returns the value, or "" when it is empty or a placeholder. */
function clean(value: string): string {
  return isPlaceholder(value) ? "" : value.trim();
}

/** Turns the two map numbers into a position. null when either is missing or not a number. */
function toGeo(latitude: string, longitude: string): { latitude: number; longitude: number } | null {
  const lat = Number.parseFloat(latitude);
  const lng = Number.parseFloat(longitude);
  if (latitude.trim() === "" || longitude.trim() === "") return null;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { latitude: lat, longitude: lng };
}

/** The profiles shown as links on the site, in the order they appear. */
const socialOrder = ["facebook", "instagram", "threads", "linkedin", "tiktok", "youtube", "x"] as const;

export type SocialId = (typeof socialOrder)[number];

const whatsappDigits = site.whatsappNumber.replace(/[^\dxX]/g, "");
const phoneClean = clean(site.phoneDisplay);

/**
 * Contact details that are safe to show to visitors.
 * Every field is "" when the owner has not filled it in yet.
 */
export const contact = {
  /** Digits only, or "" when the number is not set yet. */
  whatsappNumber: /^\d{8,15}$/.test(whatsappDigits) ? whatsappDigits : "",
  /** The WhatsApp number as visitors read it, e.g. "+971 58 986 7555". */
  whatsappDisplay: /^971\d{9}$/.test(whatsappDigits)
    ? `+971 ${whatsappDigits.slice(3, 5)} ${whatsappDigits.slice(5, 8)} ${whatsappDigits.slice(8)}`
    : /^\d{8,15}$/.test(whatsappDigits)
      ? `+${whatsappDigits}`
      : "",
  phoneDisplay: phoneClean,
  /** Value for tel: links, e.g. "+971501234567". */
  phoneHref: phoneClean ? phoneClean.replace(/[^\d+]/g, "") : "",
  email: clean(site.email),
  addressLine: clean(site.addressLine),
  addressLineAr: clean(site.addressLineAr) || clean(site.addressLine),
  googleMapsUrl: clean(site.googleMapsUrl),
  /** Link behind "Open in Google Maps". Falls back to googleMapsUrl when empty. */
  googleMapsLinkUrl: clean(site.googleMapsLinkUrl) || clean(site.googleMapsUrl),
  /** Only a real Google Maps embed address is accepted here. */
  googleMapsEmbedUrl: site.googleMapsEmbedUrl.startsWith("https://www.google.com/maps/embed?")
    ? site.googleMapsEmbedUrl
    : "",
  hours: clean(site.hours),
  hoursAr: clean(site.hoursAr) || clean(site.hours),
  hoursSchema: clean(site.hoursSchema),
  licensedBy: clean(site.licensedBy),
  licensedByAr: clean(site.licensedByAr) || clean(site.licensedBy),
  licenceNumber: clean(site.licenceNumber),
  googleReviewsUrl: clean(site.googleReviewsUrl),
  /** Reviews show only when switched on AND a real link exists. */
  showReviews: site.showReviews && clean(site.googleReviewsUrl) !== "",
  siteUrl: site.siteUrl.replace(/\/+$/, ""),

  legalName: clean(site.legalName),
  foundedYear: /^\d{4}$/.test(site.foundedYear.trim()) ? site.foundedYear.trim() : "",
  areasServed: site.areasServed.map(clean).filter((area) => area !== ""),
  /** Map position, or null when it is not set. */
  geo: toGeo(site.latitude, site.longitude),
  /** Public profile links that are filled in. */
  profiles: Object.values(site.profiles)
    .map(clean)
    .filter((link) => /^https?:\/\//.test(link)),
  /** Social profiles that are filled in, for the footer and the contact page. */
  social: socialOrder
    .map((id) => ({ id, url: clean(site.profiles[id]) }))
    .filter((profile) => /^https?:\/\//.test(profile.url)),
  googleSiteVerification: clean(site.googleSiteVerification),
  bingSiteVerification: clean(site.bingSiteVerification),
  yandexSiteVerification: clean(site.yandexSiteVerification),
  indexNowKey: /^[a-zA-Z0-9-]{8,128}$/.test(site.indexNowKey) ? site.indexNowKey : "",
  /** "2026-12-13", or "" when the date is not written as year-month-day. */
  lastUpdated: /^\d{4}-\d{2}-\d{2}$/.test(site.lastUpdated.trim()) ? site.lastUpdated.trim() : "",
};
