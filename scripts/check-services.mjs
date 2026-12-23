// Checks the long text of the service pages in content/services.
//   node scripts/check-services.mjs             checks every file
//   node scripts/check-services.mjs <slug> ...  also fails when a language of that page is missing
// Exit code 1 when a check fails, so a weak page is never pushed.
import fs from "node:fs";
import path from "node:path";

const MIN_WORDS = { en: 2500, ar: 2000 }; // Arabic joins small words, so a full translation is shorter.
const root = process.cwd();
const dir = path.join(root, "content", "services");
const data = fs.readFileSync(path.join(root, "src", "data", "services.ts"), "utf8");
const services = new Set([...data.matchAll(/^\s+slug: "([^"]+)"/gm)].map((match) => match[1]));
const guides = new Set(
  fs.readdirSync(path.join(root, "content", "guides")).map((file) => file.replace(/\.md$/, "")),
);
const pages = new Set([
  "/", "/services", "/prices", "/how-it-works", "/about", "/contact", "/guides",
  "/business-setup-uae", "/wps-salary-processing-dubai", "/privacy", "/terms",
]);
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai" }).format(new Date());
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

const errors = [];
const report = [];
const files = fs.readdirSync(dir).filter((file) => file.endsWith(".md")).sort();
const seen = new Map(); // long sentences, to catch text copied from one page to another

for (const file of files) {
  const fail = (message) => errors.push(`${file}: ${message}`);
  const name = file.match(/^(.+)\.(en|ar)\.md$/);
  if (!name) {
    fail("the file name must be <slug>.en.md or <slug>.ar.md");
    continue;
  }
  const [, slug, locale] = name;
  if (!services.has(slug)) fail(`"${slug}" is not in src/data/services.ts`);
  const match = fs.readFileSync(path.join(dir, file), "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const updated = match?.[1].match(/^updated:\s*(\d{4}-\d{2}-\d{2})\s*$/m)?.[1];
  if (!match || !updated) {
    fail('the top block needs an "updated: YYYY-MM-DD" line');
    continue;
  }
  if (updated > today) fail(`"updated" is in the future. Today in Dubai is ${today}`);

  const body = match[2];
  const [main, afterFaq = ""] = body.split("<!-- faq -->");
  const [faq, sources = ""] = afterFaq.split("<!-- sources -->");
  const words = plain(`${main} ${faq}`)
    .replace(/^[#>|\-\d.\s]+/gm, " ")
    .replace(/[|#>*]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  report.push(`${String(words).padStart(5)} words  ${file}`);

  if (words < MIN_WORDS[locale]) fail(`${words} words (${MIN_WORDS[locale]} or more)`);
  if (/^# /m.test(body)) fail('do not use a "# " heading');
  if (/<(?!!--)[a-z]/i.test(body)) fail("no HTML in the text");
  const headings = [...main.matchAll(/^## (.+)$/gm)].map((heading) => heading[1].trim());
  if (headings.length < 8) fail(`${headings.length} sections (8 or more ## headings)`);
  if (new Set(headings).size !== headings.length) fail("two sections have the same heading");
  if (!/^\|/m.test(main)) fail("no table");
  if (!/^1\. /m.test(main)) fail("no numbered steps");
  const questions = (faq.match(/^### /gm) ?? []).length;
  if (questions < 6) fail(`${questions} questions after <!-- faq --> (6 or more)`);
  const sourceLinks = (sources.match(/\]\(https:\/\/[^)]+\)/g) ?? []).length;
  if (sourceLinks < 3) fail(`${sourceLinks} official sources after <!-- sources --> (3 or more)`);
  if (/\+?971[\s\d-]{7,}|\b05\d[\s-]?\d{3}[\s-]?\d{4}\b/.test(body)) fail("do not print a phone number");
  if (/tabby|tamara/i.test(body)) fail("no Tabby or Tamara");
  if (/\b100\s?%\s+(success|approval|guarantee)/i.test(body)) fail("no promises of a result");

  for (const link of body.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const target = link[1].replace(/#.*$/, "").replace(/\/$/, "") || "/";
    const service = target.match(/^\/services\/(.+)$/);
    const guide = target.match(/^\/guides\/(.+)$/);
    if (service ? !services.has(service[1]) : guide ? !guides.has(guide[1]) : !pages.has(target)) {
      fail(`link to ${link[1]} goes to a page that does not exist`);
    }
  }

  for (const sentence of plain(main).split(/(?<=[.!?؟])\s+/)) {
    const text = sentence.trim();
    if (text.split(/\s+/).length < 14) continue;
    if (seen.has(text) && seen.get(text) !== file) fail(`same sentence as ${seen.get(text)}: "${text.slice(0, 70)}..."`);
    seen.set(text, file);
  }
}

for (const slug of process.argv.slice(2)) {
  for (const locale of ["en", "ar"]) {
    if (!files.includes(`${slug}.${locale}.md`)) errors.push(`${slug}: ${slug}.${locale}.md is missing`);
  }
}

console.log(report.join("\n") || "No long service pages yet.");
if (errors.length > 0) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`\nAll ${files.length} service files passed.`);
