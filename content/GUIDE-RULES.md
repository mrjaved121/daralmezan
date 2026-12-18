# How to write and publish a guide (blog post) on bizzaxiss.com

This file is for whoever writes the next guide, a person or an AI agent. The list of
guides still to write is in `content/queue.md`.

## The file

One guide = one Markdown file in `content/guides/`. The file name is the URL:
`ejari-registration-dubai.md` becomes `/en/guides/ejari-registration-dubai`.
Guides are in English only. Copy the shape of `content/guides/establishment-card-dubai.md`.

Top block (all eight lines are needed):

```
---
title: Search title, 62 characters at most, keyword first, no brand name
h1: Page heading, a little longer than the title
description: 130 to 160 characters, says what the reader gets
summary: One line shown under the heading and on the guides list
keyword: the main keyword
published: YYYY-MM-DD   (the day it goes live, Dubai date, never a future date)
updated: YYYY-MM-DD     (the day the facts were checked)
service: slug of the closest service page in src/data/services.ts
---
```

Body: plain paragraphs, `## ` and `### ` headings, `- ` lists, `1. ` lists, `| tables |`,
`> ` for one short-answer note near the top, `[links](url)` and `**bold**`. Nothing else
(no images, no HTML, no `# ` heading, no code blocks). A colon inside a top-block value is fine.

After the body:

```
<!-- faq -->

### A question people really ask?

The answer, in one short paragraph.

<!-- sources -->

- [Name of the official page](https://...)
```

## Rules for the content

1. 2,500 words or more, from facts and useful detail. No padding and no repeated paragraphs.
2. Every rule, fee, deadline and document list comes from an official or primary source that
   was opened on the day of writing: u.ae, mohre.gov.ae, gdrfad.gov.ae, icp.gov.ae,
   investindubai.gov.ae / DET, dubailand.gov.ae, tax.gov.ae, mofa.gov.ae, the free zone's own
   website, or the published law. List them after `<!-- sources -->` (3 or more).
3. Never invent a fee, a number, a timeline, a review or a quote. If the official page does
   not give a number, say that it does not, and tell the reader where the system shows it.
   If two official lines disagree, show both and say so.
4. Write "checked on <date>" next to fees. Prices of free zones and government fees change.
5. Plain English for readers whose first language is not English: short sentences, simple
   words, sentence-case headings. No sales language, no "guaranteed", no "100%", no "best".
6. Answer first: the first two sentences answer the search. Then one `> Short answer:` note.
7. Use the keyword in the title, the first sentence and one or two `## ` headings, naturally.
   Use the extra keywords from the queue item in other headings or sentences where they fit.
8. Include: who needs it, documents, steps, fees, time, renewal or what happens later,
   common mistakes, at least one table, and a short section on how BizzAxiss helps in
   Al Qusais, Deira and Business Bay. 6 to 11 FAQ questions.
9. Internal links (4 to 8): write them without the language, such as `/services/pro-services`,
   `/guides/labour-card-dubai`, `/business-setup-uae`, `/contact`. Link only to pages that exist.
10. About BizzAxiss, say only what is true: a private business services company in Al Qusais 2,
    Dubai, not a government office; it prepares and submits applications and the authority
    decides; company setup service fee from AED 2,200, with licence and government fees extra;
    the full price is sent before the customer pays. No other prices. No Tabby or Tamara.
    Do not print a phone or WhatsApp number in a guide.
11. Nothing negative about the UAE, its authorities or any nationality.
12. One guide per search intent. If the keyword is already covered by an existing guide or
    page, write about a clearly different angle, or skip it and note that in the queue.
13. Who we write for, in this order: customers in Dubai first, then the rest of the UAE, then
    customers in Saudi Arabia. Do not write a guide for readers in any other country. A Dubai
    guide names Dubai authorities, Dubai areas and Dubai fees. A Saudi Arabia guide is for a
    person or company in Saudi Arabia who needs a service in the UAE; it still describes UAE
    rules from UAE official sources.

## Before pushing

```
node scripts/check-guides.mjs <slug>     # must end with "All ... guides passed."
npx tsc --noEmit                         # only the old .webp import messages are allowed
```

Then tick the item in `content/queue.md` (`- [x]`) and add a line under "Done notes", commit both files
(author: mrjaved121 <mrjaved121@users.noreply.github.com>), `git pull --rebase origin main`
and `git push origin main`. DigitalOcean builds and publishes in about 5 minutes. The sitemap
updates by itself, and a GitHub Action sends the new URL to Bing and Yandex (IndexNow).
Google finds it from the sitemap; indexing can also be requested by hand in Search Console.
