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
| `profiles` | Links to your Google Business Profile, Facebook, Instagram, LinkedIn and others |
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
                     contact, privacy, terms) and the shared layout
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
