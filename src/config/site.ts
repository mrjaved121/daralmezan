/**
 * ALL business details live in this one file.
 *
 * Edit the values below and save. The whole website updates.
 * If a value is empty (""), that line is hidden on the site.
 * Values that still look like a placeholder (for example "XXXX" or
 * "example.ae") are also hidden, so visitors never see them.
 */
export const site = {
  brandName: "Dar Al Mezan", // TODO owner: confirm the spelling
  brandNameAr: "دار الميزان", // TODO owner: confirm the Arabic spelling
  tagline: "Business Services · Dubai",
  taglineAr: "خدمات الأعمال · دبي",

  whatsappNumber: "9715XXXXXXXX", // TODO owner: digits only, used for wa.me links
  phoneDisplay: "+971 5X XXX XXXX", // TODO owner: phone number as visitors should read it
  email: "info@example.ae", // TODO owner: real email address

  addressLine: "Office XXX, Building, Area, Dubai, UAE", // TODO owner: real office address
  addressLineAr: "", // Arabic address. If empty, the English address is used.
  googleMapsUrl: "", // TODO owner: Google Maps share link or embed link

  hours: "Sat – Thu, 8 AM – 10 PM", // TODO owner: confirm opening hours
  hoursAr: "السبت – الخميس، 8 صباحاً – 10 مساءً",
  hoursSchema: "", // Optional, for Google. Example: "Sa-Th 08:00-22:00"

  licensedBy: "", // TODO owner: e.g. "Dubai Department of Economy and Tourism"
  licensedByAr: "", // e.g. "دائرة الاقتصاد والسياحة في دبي"
  licenceNumber: "", // TODO owner: trade licence number

  languages: ["English", "Arabic", "Urdu", "Hindi"], // TODO owner: confirm languages spoken

  showReviews: false, // keep false until real Google reviews exist
  googleReviewsUrl: "", // TODO owner: link to your Google reviews

  siteUrl: "https://daralmezan.com", // website address, no slash at the end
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

const whatsappDigits = site.whatsappNumber.replace(/[^\dxX]/g, "");
const phoneClean = clean(site.phoneDisplay);

/**
 * Contact details that are safe to show to visitors.
 * Every field is "" when the owner has not filled it in yet.
 */
export const contact = {
  /** Digits only, or "" when the number is not set yet. */
  whatsappNumber: /^\d{8,15}$/.test(whatsappDigits) ? whatsappDigits : "",
  phoneDisplay: phoneClean,
  /** Value for tel: links, e.g. "+971501234567". */
  phoneHref: phoneClean ? phoneClean.replace(/[^\d+]/g, "") : "",
  email: clean(site.email),
  addressLine: clean(site.addressLine),
  addressLineAr: clean(site.addressLineAr) || clean(site.addressLine),
  googleMapsUrl: clean(site.googleMapsUrl),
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
};
