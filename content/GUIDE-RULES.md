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
title: Search title, keyword first, no brand name. Aim for 50 to 53 characters, so that with " | BizzAxiss" the whole browser title is about 65 (owner, 20 Dec 2026). Never more than 62: a title over 53 is shown without the brand.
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

1. 3,000 words or more (owner, 23 December 2026), from facts and useful detail. No padding
   and no repeated paragraphs.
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
13. Who we write for: customers in Dubai. Every guide targets a Dubai keyword with a keyword
    difficulty under 40 (the owner's rule of 19 December 2026), and names Dubai authorities,
    Dubai areas and Dubai fees. Do not write a guide for the whole UAE, another emirate or
    another country unless the owner puts it in the queue himself.
14. Check the competitors before writing. Search the main keyword and open the first five
    normal results (skip directories, maps, social media and government pages). For each one
    note: its word count, its headings, the questions it answers, and the keywords and
    phrases it uses for the topic. Then write a guide that covers every useful point they
    cover and what they leave out, and that is at least as long as the longest useful one
    (but 3,000 words at the least, and no padding to get there). Use the phrases that several
    of them share in your headings and sentences, where they are true and fit. Never copy a
    sentence and never take a fee or a fact from a competitor: facts come only from rule 2.
    In the report of the run, give the five pages with their word counts.
15. Write for search engines and for AI answers (ChatGPT, Claude, Perplexity, Google AI
    Overviews), as they work at the time of writing:
    - Answer first, then a `> Short answer:` note that still makes sense when quoted alone.
    - Near the top, a short "Key facts" list: each line a full sentence with the amount, the
      authority and "checked on <date>", so that an AI answer can quote one line by itself.
    - Headings are the questions people really type. Find them with Google autocomplete for
      the keyword and for the keyword plus "cost", "documents", "how", "online", "near me".
    - Name each authority in full the first time, then by its short name. Use the same names
      for the same things all through the guide.
    - Steps as a numbered list, comparisons and fees as a table, documents as a list.
    - Real local detail for a local keyword: the area, its districts, the nearest official
      centres and stations, from official pages only.
    - FAQ answers of 40 to 60 words that start with the direct answer.
    - Every fact has its source after `<!-- sources -->`, and the guide says when it was checked.
    - If the session lists the owner's skill "seo-geo-optimizer", load it and apply its
      guidance for writing a page; where it differs from this file, this file wins.

## Arabic guides (owner, 24 December 2026: "put the arabic topics to get ranking")

Arabic searches rank much higher for this site than English ones (Search Console, 22 Dec 2026:
positions 7 to 30 in Arabic against about 80 in English), so guides are now also written in Arabic.

- An Arabic guide is `content/guides-ar/<slug>.md`, in the same format as an English guide, and
  shows at `/ar/guides/<slug>`. Use the SAME slug as the English guide on the same subject: the
  site then links the two languages. Slugs stay in English letters.
- 2,400 words or more (Arabic joins small words, so this equals about 3,000 English words).
  All other rules of this file apply: title 62 characters or fewer, description 130 to 160,
  8 or more `## ` sections, a table, numbered steps, 6 or more questions, 3 or more official sources.
- Write it in Arabic for Arabic readers: clear Modern Standard Arabic as the UAE government sites
  write it. It is not a word-for-word translation. Open the ARABIC version of each official page
  on the day, take the authority's own Arabic names for services, documents and fees, and check
  every amount again. If the Arabic and English official pages differ, say what each one states.
- `title`, `h1`, `description`, `summary` and `keyword` are in Arabic. The keyword is the phrase
  people type (see the item in the queue).
- Links: `/services/<slug>` and `/guides/<slug>` without a language. The site sends an Arabic
  reader to the Arabic page when there is one.
- No phone number. BizzAxiss is written "BizzAxiss" in the text.
- Model: `content/guides-ar/visa-cancellation-dubai.md`.
- Check with `node scripts/check-guides.mjs ar/<slug>`.
- If the facts of the English guide turn out to be out of date, correct the English guide in the
  same commit and set its `updated` date (24 Dec 2026: the GDRFA cancellation fee was corrected
  this way).

## When an official page will not open

Cloud runs cannot open some government pages (robots errors, blocked addresses, pages that load
their text with scripts). Do not guess and do not use a competitor's number. Write the page
without that figure, say on the page where the system shows it, and add one line to
`content/fee-gaps.md`: the date, the file, the address that would not open and the fact that is
missing. The owner's browser session opens those pages and fills the gaps.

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
