// Checks the guides in content/guides before they are published.
//   node scripts/check-guides.mjs                 checks every guide (basic checks)
//   node scripts/check-guides.mjs <slug> ...      also applies the strict checks to those guides
// Strict checks: 2,500+ words, title and description length, FAQ and sources.
// Exit code 1 when a check fails, so a bad guide is never pushed.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dir = path.join(root, "content", "guides");
const strict = new Set(process.argv.slice(2).map((name) => name.replace(/\.md$/, "")));

const serviceSlugs = new Set(
  [...fs.readFileSync(path.join(root, "src", "data", "services.ts"), "utf8").matchAll(/^\s+slug: "([^"]+)"/gm)].map(
    (match) => match[1],
  ),
);
const guideSlugs = new Set(
  fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, "")),
);
const pages = new Set([
  "/",
  "/services",
  "/prices",
  "/how-it-works",
  "/about",
  "/contact",
  "/guides",
  "/business-setup-uae",
  "/wps-salary-processing-dubai",
  "/privacy",
  "/terms",
]);

// Today's date in Dubai, as YYYY-MM-DD.
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai" }).format(new Date());

const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
const errors = [];
const report = [];

for (const slug of [...guideSlugs].sort()) {
  const fail = (message) => errors.push(`${slug}: ${message}`);
  const raw = fs.readFileSync(path.join(dir, `${slug}.md`), "utf8");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    fail("the top block between --- lines is missing");
    continue;
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail("file name must be lowercase words joined by hyphens");

  const meta = {};
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(":");
    if (at > 0) meta[line.slice(0, at).trim()] = line.slice(at + 1).trim();
  }
  for (const key of ["title", "h1", "description", "summary", "keyword", "published", "updated", "service"]) {
    if (!meta[key]) fail(`"${key}" is missing`);
  }
  for (const key of ["published", "updated"]) {
    if (meta[key] && !/^\d{4}-\d{2}-\d{2}$/.test(meta[key])) fail(`"${key}" must look like 2026-12-18`);
    if (meta[key] && meta[key] > today) fail(`"${key}" (${meta[key]}) is in the future. Today in Dubai is ${today}`);
  }
  if (meta.service && !serviceSlugs.has(meta.service)) fail(`service "${meta.service}" is not in src/data/services.ts`);

  const body = match[2];
  const [main, afterFaq = ""] = body.split("<!-- faq -->");
  const [faq, sources = ""] = afterFaq.split("<!-- sources -->");

  // Internal links must point to pages that exist.
  for (const link of body.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const target = link[1].replace(/#.*$/, "").replace(/\/$/, "") || "/";
    const service = target.match(/^\/services\/(.+)$/);
    const guide = target.match(/^\/guides\/(.+)$/);
    if (service ? !serviceSlugs.has(service[1]) : guide ? !guideSlugs.has(guide[1]) : !pages.has(target)) {
      fail(`link to ${link[1]} goes to a page that does not exist`);
    }
  }
  if (/\]\(\/(en|ar)\//.test(body)) fail("internal links must not start with /en or /ar");
  if (/^# /m.test(body)) fail('do not use a "# " heading. The page heading is the h1 line at the top');

  const words = plain(`${main} ${faq}`)
    .replace(/^[#>|\-\d.\s]+/gm, " ")
    .replace(/[|#>*]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const questions = (faq.match(/^### /gm) ?? []).length;
  const sourceLinks = (sources.match(/\]\(https:\/\/[^)]+\)/g) ?? []).length;
  report.push(`${String(words).padStart(5)} words  ${slug}`);

  if (strict.has(slug)) {
    if (words < 2500) fail(`${words} words. A new guide needs 2,500 or more`);
    if (meta.title && meta.title.length > 62) fail(`title is ${meta.title.length} characters (62 at most)`);
    if (meta.description && (meta.description.length < 130 || meta.description.length > 160)) {
      fail(`description is ${meta.description.length} characters (130 to 160)`);
    }
    if (questions < 6) fail(`${questions} questions after <!-- faq --> (6 or more)`);
    if (sourceLinks < 3) fail(`${sourceLinks} official sources after <!-- sources --> (3 or more)`);
    if ((main.match(/^## /gm) ?? []).length < 8) fail("fewer than 8 sections (## headings)");
  }
}

for (const slug of strict) if (!guideSlugs.has(slug)) errors.push(`${slug}: no such file in content/guides`);

console.log(report.join("\n"));
if (errors.length > 0) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`\nAll ${guideSlugs.size} guides passed.`);
