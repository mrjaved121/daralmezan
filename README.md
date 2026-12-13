# Dar Al Mezan: business setup, PRO and document clearing website (Dubai)

A website in English and Arabic for a business services office in Dubai. Every
page ends in one action: the visitor opens WhatsApp with a ready message.

- English pages start with `/en`, Arabic pages with `/ar` (right to left).
- Built with Next.js (App Router), TypeScript, Tailwind CSS and `next-intl`.
- There is no database and no backend. Forms open WhatsApp.

You can change the business name and all contact details in one file (see below).

## Run it on your computer

You need [Node.js](https://nodejs.org) version 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. It sends you to `/en`, or to `/ar` if your browser
is set to Arabic. You can also type `/ar` yourself.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the final site and checks for errors |
| `npm run start` | Runs the built site (run `npm run build` first) |
| `npm run lint` | Checks the code style |
| `npm run indexnow` | Tells Bing and other search engines about your pages (run it after the site is live) |

## Change the business details

All business details are in one file: `src/config/site.ts`.

Open it, change the values and save. The whole site updates: header, footer,
contact page, WhatsApp links and the data Google reads.

| Value | What it is |
| --- | --- |
| `brandName`, `brandNameAr` | Business name in English and Arabic |
| `tagline`, `taglineAr` | Short line under the name |
| `whatsappNumber` | Digits only with country code, e.g. `9715...` |
| `phoneDisplay` | Phone number as visitors should read it |
| `email` | Email address |
| `addressLine`, `addressLineAr` | Office address |
| `googleMapsUrl` | Google Maps link. Adds a map to the contact page |
| `hours`, `hoursAr` | Opening hours |
| `hoursSchema` | Opening hours for Google, e.g. `Sa-Th 08:00-22:00` |
| `licensedBy`, `licensedByAr`, `licenceNumber` | Trade licence details, shown in the footer |
| `languages` | Languages your team speaks |
| `showReviews`, `googleReviewsUrl` | Google reviews section (see below) |
| `siteUrl` | The real website address, with no slash at the end |

Two rules keep unfinished values away from visitors:

1. An empty value (`""`) hides its line on the site.
2. A value that still looks like a placeholder (`XXXX`, `example.ae`) is hidden
   too. Until you set a real `whatsappNumber`, WhatsApp buttons open WhatsApp
   with the message ready and let the visitor pick the contact.

Lines marked `// TODO owner` are the ones to fill in or confirm.

**Logo:** the picture is `public/logo.webp` (880 x 160 pixels, clear background).
To change it, replace that file with one of the same shape.
In the navy footer the same picture is shown in one flat light gray (a CSS filter
in `src/components/Logo.tsx`), so the new file must keep a clear background.

## Add or change a service

Services are in `src/data/services.ts`.

**Change a service:** find its block, edit the text and save.

**Add a service:** copy one block, paste it below, then change:

- `slug`: the page address, in small letters with dashes, e.g. `labour-card`.
  It must be different from every other slug.
- `category`: one of `company`, `visa`, `documents`, `support`.
- `titleEn`, `titleAr`, `shortEn`, `shortAr`: name and one-line summary.
- `icon`: pick a name from the `IconName` list at the top of the file.
- `priceFrom`: your starting fee in AED as a number, e.g. `1500`. Use `null` to
  hide the price.
- `durationDays`: usual time in working days, e.g. `"3-5"`. Use `null` to hide it.
- `documentsNeeded`: the document list, in English and Arabic.
- `featured`: `true` shows it under "Popular services" on the home page.
- `whatsappMessageEn`, `whatsappMessageAr`: the message that opens in WhatsApp.

The new service appears on the home, services and prices pages and the sitemap,
and gets its own page at `/en/services/your-slug` and `/ar/services/your-slug`.

**Longer page text (optional):** `src/data/serviceDetails.ts` holds the "what is
it", "who is it for", steps and questions for each service page. Add an entry
with the same slug. Without an entry the page still works and uses general text.

**Remove a service:** delete its block from `services.ts` and its entry from
`serviceDetails.ts`.

Other text:

- Home page questions: `src/data/faq.ts`
- Privacy and terms: `src/data/legal.ts`
- Buttons, headings and page text: `src/messages/en.json` and
  `src/messages/ar.json`. Keep the same keys in both files.

## Turn on Google reviews

The site never shows made-up reviews. When you have real Google reviews:

1. Open `src/config/site.ts`.
2. Set `googleReviewsUrl` to the link to your Google reviews.
3. Set `showReviews` to `true`.

The home page then shows a "Google reviews" section with a button to that link.
Set `showReviews` back to `false` to hide it.

## Search engines and AI assistants

The site is prepared for Google, Bing and other search engines, and for AI
assistants such as ChatGPT, Claude, Perplexity, Gemini and Copilot.

**Already built in. You do not need to do anything:**

- Every page has its own title, description, canonical link and links between
  the English and Arabic versions.
- `/sitemap.xml` lists every page in both languages.
- `/robots.txt` lets every search engine read the site and names the AI
  crawlers, so it is clear they are welcome.
- Every page carries structured data (JSON-LD): the business, the website, each
  service, the questions and answers, and the page path.
- `/llms.txt` and `/llms-full.txt` give AI assistants a short, clean summary of
  the business and every service. `/llms-ar.txt` and `/llms-full-ar.txt` are the
  Arabic versions. They are built from the same data as the pages. Google does
  not use these files. Some other AI tools read them.
- Security headers are sent with every page (`next.config.ts`).

**Values to fill in.** They are in `src/config/site.ts`, under "Search engines
and AI assistants". All of them are optional. Empty values are left out.

| Value | What it is |
| --- | --- |
| `legalName` | Company name exactly as on the trade licence |
| `foundedYear` | The year the company started, e.g. `2019` |
| `areasServed` | Places you serve, e.g. `["Dubai", "Sharjah"]` |
| `latitude`, `longitude` | Office position. In Google Maps, right-click the office and copy the two numbers |
| `profiles` | Links to your Google Business Profile, Facebook, Instagram, Threads, LinkedIn and others. Every one except Google is also shown as a link in the footer and on the contact page. Leave a profile empty until the account is open |
| `googleSiteVerification` | Code from Google Search Console ("HTML tag" method) |
| `bingSiteVerification` | Code from Bing Webmaster Tools ("HTML meta tag" method) |
| `yandexSiteVerification` | Code from Yandex Webmaster (optional) |
| `lastUpdated` | The date you last checked the service information, as `year-month-day` |

Change `lastUpdated` only when you have really checked or changed the text. It
is shown on service pages ("Information last checked") and in the sitemap.

**Other files:**

- `src/data/serviceSeo.ts`: the title and description Google shows for each
  service page. Keep a title under 45 characters (the business name is added)
  and a description between 140 and 160 characters.
- `src/data/glossary.ts`: the "Words you will hear" list on the "How it works"
  page. Read it once a year, because offices are sometimes renamed.
- `src/data/faq.ts`: start each answer with the answer itself. Search engines
  and AI assistants often quote the first sentence.

**After the site is live on your domain:**

1. **Google Search Console** (https://search.google.com/search-console): add
   the website. The file `public/googlef2f6a9f3844a6772.html` proves the site is
   yours once it is online. Then open "Sitemaps" and submit
   `https://your-domain/sitemap.xml`.
2. **Bing Webmaster Tools** (https://www.bing.com/webmasters): add the website.
   You can import it from Google Search Console. Submit the same sitemap.
   ChatGPT and Copilot use Bing's results, so do not skip this.
3. Run `npm run indexnow`. Run it again after each update that is live.
4. **Google Business Profile** (https://business.google.com): create or claim
   your profile. Use exactly the same name, address and phone number as on the
   site. Paste the profile link into `profiles.googleBusiness`.
5. Test one service page at https://search.google.com/test/rich-results.
6. Ask happy clients for Google reviews, then turn on the reviews section (see
   above). Never write reviews yourself.

No setup can promise a place in Google. These steps make sure search engines
and AI assistants can read the site correctly. Real reviews, a complete Google
Business Profile and useful, true content do the rest.

## Advertising landing page (business setup in the UAE)

A page made to bring enquiries, from adverts and from Google search. Use one of
these addresses as the "final URL" of your adverts:

- English: `https://your-domain/en/business-setup-uae`
- Arabic: `https://your-domain/ar/business-setup-uae`

How it differs from the other pages:

- The site menus are hidden, so the visitor stays with the offer. The logo, the
  language switch, the WhatsApp button and the legal lines stay.
- Every button opens WhatsApp with a message that starts "I saw your UAE
  business setup page", so you know the enquiry came from an advert.
- A visitor can ask in three ways: the free consultation form at the top
  (name, phone, business activity and preferred route: mainland or free zone),
  the "3 quick questions" box behind the "Help me choose" button (taps only, no
  typing) and the WhatsApp buttons, including the bar fixed to the bottom of
  phone screens.
- The page links to the official guides (u.ae and Invest in Dubai), so a
  visitor and an advert reviewer can check the mainland and free zone facts.
- Google can list it. It is in the sitemap and in the files for AI assistants,
  it has its own structured data (service, questions, breadcrumb), and the
  footer of every page links to it. It is about the whole UAE. The "Business
  Setup" service page is about Dubai. Keep it that way, so the two pages do not
  compete for the same search.

**To rank in Google:** a good page is only the start. Put the site online, add
it to Google Search Console and send the sitemap (see "Search engines and AI assistants" above),
keep the facts on the page true and set `lastUpdated` when you check them,
complete your Google Business Profile, and earn links from real business
directories and partners. Ranking takes months and nobody can promise a
position.

**Change the text:** `src/data/landingBusinessSetup.ts` (English and Arabic).
The starting price and the document list come from the `business-setup` service
in `src/data/services.ts`. Set `priceFrom` there to show "Our fee starts from".

**Count the results.** The site sends these events to Google Tag Manager
(`gtmId` in `src/config/site.ts`). No name, phone number or message text is
sent with them.

| Event | When |
| --- | --- |
| `whatsapp_click` | A visitor taps any WhatsApp button or link |
| `generate_lead` | A visitor sends a form. On this page `form_name` is `business_setup_uae` (consultation form) or `business_setup_quick` (quick questions) |
| `phone_click`, `email_click` | A visitor taps a call or email link |

To use them as conversions:

1. In Google Tag Manager, add a trigger of type "Custom Event" for
   `whatsapp_click` and one for `generate_lead`.
2. Add a "Google Analytics: GA4 Event" tag for each, with the same event name,
   and publish the container.
3. In Google Analytics, mark both events as key events.
4. In Google Ads, import them under Goals > Conversions.

**Before you pay for adverts:**

- The site must be live on your domain with https. An advert cannot point to a
  page that does not open.
- Read the page once and correct anything that is not true for your business.
  The advert must not promise more than the page says.
- Do not use government logos or words like "official" in adverts. The page
  says clearly that you are a private company, that people can apply directly
  with the authority, and that your fee is extra. Keep these lines. Google's
  policy "Government documents and official services" asks private companies
  for them, and may also ask you to verify your business or apply for a
  certificate before such adverts run.
- To follow a campaign in Google Analytics, add a tag to the address, for
  example `?utm_source=facebook&utm_medium=paid&utm_campaign=business-setup`.
  Google Ads adds its own tag automatically.
- The two forms on this page add the campaign name to the WhatsApp message, as
  a last line "Advert: business-setup". So you see which advert brought each
  enquiry. It reads `utm_campaign` from the address and keeps only letters,
  numbers, "-" and "_".

**Another landing page:** copy the folder
`src/app/[locale]/business-setup-uae` and the file
`src/data/landingBusinessSetup.ts`, give both a new name and change the text.
Keep `data-landing` on the outer `<div>`: it hides the menus.

## Put it online with Vercel

1. Push this project to GitHub.
2. Go to https://vercel.com, sign in and choose **Add New > Project**.
3. Pick the GitHub repository. Vercel detects Next.js. Keep the default
   settings and press **Deploy**. No environment variables are needed.
4. In the Vercel project, open **Settings > Domains** and add your domain.
5. Set `siteUrl` in `src/config/site.ts` to that domain (for example
   `https://yourdomain.ae`), then commit and push. Vercel publishes each push.

`siteUrl` is used for the sitemap, the links Google reads and the picture shown
when a page is shared, so set it before you go live.

Use one address only. If your site opens at both `yourdomain.ae` and
`www.yourdomain.ae`, choose one in **Settings > Domains** and let the other
redirect to it. `siteUrl` must be the one you chose.

## Before you go live

- Fill in every `// TODO owner` line in `src/config/site.ts`.
- Add your prices and times in `src/data/services.ts` (`priceFrom`,
  `durationDays`), or leave them as `null` to show "Ask for price".
- Check the answers in `src/data/faq.ts` and the lines marked `TODO owner` in
  `src/data/serviceDetails.ts`.
- Ask a lawyer to read `src/data/legal.ts` (privacy and terms).
- Fill in the "Search engines and AI assistants" values in `src/config/site.ts`
  (see above). Real contact details matter most: name, address and phone.
- Run `npm run lint` and `npm run build`. Both must finish with no errors.

## Where things are

```
src/
  app/[locale]/      pages (home, services, prices, how-it-works, about,
                     contact, privacy, terms), the advertising landing page
                     (business-setup-uae) and the shared layout
  app/sitemap.ts     sitemap.xml
  app/robots.ts      robots.txt
  app/llms*.txt/     text files for AI assistants (built in lib/llms.ts)
  app/indexnow.txt/  key file for "npm run indexnow"
  components/        header, footer, cards, forms, buttons
  config/site.ts     business details (edit this first)
  data/              services, service page text, questions, legal text,
                     service titles for Google (serviceSeo.ts), glossary
  i18n/              language settings
  lib/seo.ts         page tags and structured data for search engines
  lib/whatsapp.ts    builds the WhatsApp links
  messages/          all page text in English (en.json) and Arabic (ar.json)
  proxy.ts           sends visitors to /en or /ar
public/              files served as they are (Google verification file)
scripts/indexnow.mjs sends the page list to Bing and other search engines
```

Note for developers: this project uses Next.js 16, which differs from older
versions (for example `proxy.ts` replaces `middleware.ts`). Read the guides in
`node_modules/next/dist/docs/` before changing framework code.
