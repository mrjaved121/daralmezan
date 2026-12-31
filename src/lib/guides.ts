import fs from "node:fs";
import path from "node:path";

/**
 * Guides (long articles) live as Markdown files in /content/guides.
 * One file = one guide. The file name is the URL: typing-center-dubai.md
 * -> /en/guides/typing-center-dubai.
 *
 * Arabic guides live in /content/guides-ar, in the same format, and show at
 * /ar/guides/<file name>. A file with the same name in both folders is one guide in
 * two languages. A guide may also exist in one language only: then the other
 * language's address sends the visitor to the language that exists.
 *
 * Supported Markdown: ## and ### headings, paragraphs, "- " lists,
 * "1. " lists, | tables |, "> " notes, [links](url) and **bold**.
 * Everything after "<!-- faq -->" is questions (### line) and answers.
 * Everything after "<!-- sources -->" is a list of official sources.
 */

export type GuideBlock =
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "note"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type Guide = {
  slug: string;
  /** Search title (without the brand). */
  title: string;
  /** Page heading. */
  h1: string;
  description: string;
  /** One line shown under the heading and on the guides list. */
  summary: string;
  keyword: string;
  published: string;
  updated: string;
  /** Slug of the service page this guide belongs to. */
  service: string;
  blocks: GuideBlock[];
  faqs: { question: string; answer: string }[];
  sources: { label: string; url: string }[];
  words: number;
};

const DIR = path.join(process.cwd(), "content", "guides");
const DIR_AR = path.join(process.cwd(), "content", "guides-ar");

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

/** Text without the Markdown link and bold marks. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
}

export function parseBlocks(lines: string[]): GuideBlock[] {
  const blocks: GuideBlock[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
    } else if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push({ type: "h2", text, id: slugify(text) });
      i++;
    } else if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: line.slice(4).trim() });
      i++;
    } else if (line.startsWith("> ")) {
      blocks.push({ type: "note", text: line.slice(2).trim() });
      i++;
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) {
        items.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: "ul", items });
    } else if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\. /, ""));
        i++;
      }
      blocks.push({ type: "ol", items });
    } else if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-+:?$/.test(cell))) rows.push(cells);
        i++;
      }
      blocks.push({ type: "table", head: rows[0] ?? [], rows: rows.slice(1) });
    } else {
      const parts: string[] = [];
      while (i < lines.length && lines[i].trim() && !/^(#|>|- |\||\d+\. )/.test(lines[i].trim())) {
        parts.push(lines[i].trim());
        i++;
      }
      blocks.push({ type: "p", text: parts.join(" ") });
    }
  }
  return blocks;
}

export function blockText(block: GuideBlock): string {
  switch (block.type) {
    case "ul":
    case "ol":
      return block.items.join(" ");
    case "table":
      return [block.head, ...block.rows].flat().join(" ");
    default:
      return block.text;
  }
}

export function parseFaqs(text: string): Guide["faqs"] {
  const faqs: Guide["faqs"] = [];
  for (const block of parseBlocks(text.split("\n"))) {
    if (block.type === "h3") faqs.push({ question: block.text, answer: "" });
    else if (block.type === "p" && faqs.length > 0) {
      const last = faqs[faqs.length - 1];
      last.answer = last.answer ? `${last.answer} ${plainText(block.text)}` : plainText(block.text);
    }
  }
  return faqs;
}

export function parseSources(text: string): Guide["sources"] {
  const sources: Guide["sources"] = [];
  for (const line of text.split("\n")) {
    const link = line.match(/\[([^\]]+)\]\(([^)]+)\)/);
    if (link) sources.push({ label: link[1], url: link[2] });
  }
  return sources;
}

function parseGuide(slug: string, raw: string): Guide {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Guide ${slug}: the top block between --- lines is missing`);

  const meta: Record<string, string> = {};
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(":");
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  for (const key of ["title", "h1", "description", "summary", "keyword", "published", "service"]) {
    if (!meta[key]) throw new Error(`Guide ${slug}: "${key}" is missing`);
  }

  const [bodyPart, afterFaq = ""] = match[2].split("<!-- faq -->");
  const [faqPart, sourcesPart = ""] = afterFaq.split("<!-- sources -->");

  const blocks = parseBlocks(bodyPart.split("\n"));

  const faqs = parseFaqs(faqPart);
  const sources = parseSources(sourcesPart);

  const allText = [
    ...blocks.map(blockText),
    ...faqs.flatMap((item) => [item.question, item.answer]),
  ]
    .map(plainText)
    .join(" ");

  return {
    slug,
    title: meta.title,
    h1: meta.h1,
    description: meta.description,
    summary: meta.summary,
    keyword: meta.keyword,
    published: meta.published,
    updated: meta.updated || meta.published,
    service: meta.service,
    blocks,
    faqs,
    sources,
    words: allText.split(/\s+/).filter(Boolean).length,
  };
}

const cache: { en?: Guide[]; ar?: Guide[] } = {};

/** Every guide written in this language (English by default), newest first. */
export function getGuides(locale: string = "en"): Guide[] {
  const key = locale === "ar" ? "ar" : "en";
  const dir = key === "ar" ? DIR_AR : DIR;
  if (!cache[key]) {
    cache[key] = !fs.existsSync(dir)
      ? []
      : fs
          .readdirSync(dir)
          .filter((file) => file.endsWith(".md"))
          .map((file) =>
            parseGuide(file.replace(/\.md$/, ""), fs.readFileSync(path.join(dir, file), "utf8")),
          )
          .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
  }
  return cache[key];
}

/** The guide slugs in each language, for the language switch in the header and footer. */
export function guideSlugs(): { en: string[]; ar: string[] } {
  return {
    en: getGuides("en").map((guide) => guide.slug),
    ar: getGuides("ar").map((guide) => guide.slug),
  };
}

export function getGuide(slug: string, locale: string = "en"): Guide | undefined {
  return getGuides(locale).find((guide) => guide.slug === slug);
}

/**
 * How to link to an English guide from a page in this language: the Arabic version
 * when the page is Arabic and the guide has one, otherwise the English guide.
 */
export function guideFor(guide: Guide, locale: string): { guide: Guide; locale: "en" | "ar" } {
  const arabic = locale === "ar" ? getGuide(guide.slug, "ar") : undefined;
  return arabic ? { guide: arabic, locale: "ar" } : { guide, locale: "en" };
}
