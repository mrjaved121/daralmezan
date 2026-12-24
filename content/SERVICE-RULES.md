# How to write the long text of a service page

The owner's order of 23 December 2026: every service page has 2,500 words or more. The list of
pages still to write is in `content/service-queue.md`.

## The files

One page = two files in `content/services/`: `<slug>.en.md` (2,500 words or more) and
`<slug>.ar.md` (a full Arabic version of the same content, 2,000 words or more: Arabic joins small
words, so a full translation is shorter). The slug is the one in `src/data/services.ts`. The page
shows the long text by itself when the file exists. Its questions replace the short questions.

```
---
updated: YYYY-MM-DD   (the day the facts were checked, Dubai date)
---

First paragraph.

> Short answer: ...

## A heading

<!-- faq -->

### A question?

The answer, in one paragraph.

<!-- sources -->

- [Name of the official page](https://...)
```

Allowed in the body: paragraphs, `## ` and `### ` headings, `- ` lists, `1. ` lists, `| tables |`,
`> ` notes (one line each), `[links](url)` and `**bold**`. No `# ` heading, HTML or images.

## Rules

1. Rules 2, 3, 4, 5, 6, 9, 10, 11 and 15 of `content/GUIDE-RULES.md` apply here too: official
   sources opened on the day, nothing invented, "checked on <date>" next to fees, plain English,
   answer first, only true statements about BizzAxiss, no phone number in the text.
2. This is a SERVICE page, not a blog post. The reader wants the job done. Say what the service
   covers, who needs it, the different cases, the documents for each case, how the work goes with
   us step by step, which authority decides, government fees (official figures only) apart from
   our own fee (say that we send the full price first; print no price of ours), how long the
   authority says it takes, what happens after, common mistakes, and when the reader does not
   need us and can do it himself on the official channel.
3. 8 or more `## ` sections, one or more tables, one numbered list, 6 to 9 questions, 3 or more
   official sources. Do not repeat the page's own short parts (what it is, who it is for,
   documents, steps in `src/data/serviceDetails.ts` and `services.ts`): add detail to them, and
   never contradict them.
4. One page per search. If a guide in `content/guides` covers the same subject, keep the detail
   there, write the page about the service, and link to the guide.
5. Every page is written new. No sentence or section is copied from another page, not even the
   part about BizzAxiss. `check-services.mjs` finds repeated sentences.
6. Arabic: clear Modern Standard Arabic as used by UAE government sites, with their official
   names for authorities and documents. Same facts, numbers and links as the English file.
   Links to guides are allowed, but say that the guide is in English.
7. Titles, descriptions, slugs, prices, code and design are not changed.

## When an official page will not open

Follow "When an official page will not open" in `content/GUIDE-RULES.md`: write the page without
the missing figure and add a line to `content/fee-gaps.md`. Do not skip the whole page for one
missing figure.

## Before pushing

```
node scripts/check-services.mjs <slug>
bash scripts/build-offline.sh
```
