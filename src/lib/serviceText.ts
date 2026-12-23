import fs from "node:fs";
import path from "node:path";
import { parseBlocks, parseFaqs, parseSources, type Guide } from "@/lib/guides";

/**
 * The long text of a service page, from content/services/<slug>.en.md and
 * <slug>.ar.md. It is optional: without a file the page shows only the short
 * text of src/data/serviceDetails.ts. How to write one: content/SERVICE-RULES.md.
 */
export type ServiceText = Pick<Guide, "blocks" | "faqs" | "sources"> & {
  /** The day the facts were checked, YYYY-MM-DD. */
  updated: string;
};

const DIR = path.join(process.cwd(), "content", "services");

export function getServiceText(slug: string, locale: string): ServiceText | null {
  const file = path.join(DIR, `${slug}.${locale}.md`);
  if (!fs.existsSync(file)) return null;
  const match = fs.readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const updated = match?.[1].match(/^updated:\s*(\d{4}-\d{2}-\d{2})\s*$/m)?.[1];
  if (!match || !updated) throw new Error(`${file}: the top block needs an "updated: YYYY-MM-DD" line`);
  const [body, afterFaq = ""] = match[2].split("<!-- faq -->");
  const [faq, sources = ""] = afterFaq.split("<!-- sources -->");
  return {
    updated,
    blocks: parseBlocks(body.split("\n")),
    faqs: parseFaqs(faq),
    sources: parseSources(sources),
  };
}
