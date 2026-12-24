// Checks the guides in content/guides (English) and content/guides-ar (Arabic) before they are published.
//   node scripts/check-guides.mjs                 checks every guide (basic checks)
//   node scripts/check-guides.mjs <slug> ...      also applies the strict checks to those English guides
//   node scripts/check-guides.mjs ar/<slug> ...   the same for Arabic guides
// Strict checks: 3,000+ words (Arabic: 2,400+, because Arabic joins small words), title and
// description length, FAQ and sources.
// Exit code 1 when a check fails, so a bad guide is never pushed.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const folders = { en: path.join(root, "content", "guides"), ar: path.join(root, "content", "guides-ar") };
const MIN_WORDS = { en: 3000, ar: 2400 };
// "typing-center-dubai" means the English guide, "ar/typing-center-dubai" the Arabic one.
const strict = new Set(
  process.argv.slice(2).map((name) => {
    const clean = name.replace(/\.md$/, "");
    return clean.includes("/") ? clean : `en/${clean}`;
  }),
);
const slugsIn = (folder) =>
  new Set(
    fs.existsSync(folder)
      ? fs
          .readdirSync(folder)
          .filter((file) => file.endsWith(".md"))
          .map((file) => file.replace(/\.md$/, ""))
      : [],
  );

const serviceSlugs = new Set(
  [...fs.readFileSync(path.join(root, "src", "data", "services.ts"), "utf8").matchAll(/^\s+slug: "([^"]+)"/gm)].map(
    (match) => match[1],
  ),
);
const slugs = { en: slugsIn(folders.en), ar: slugsIn(folders.ar) };
// A link to /guides/<slug> works when the guide exists in either language.
const guideSlugs = new Set([...slugs.en, ...slugs.ar]);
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

for (const lang of ["en", "ar"]) for (const slug of [...slugs[lang]].sort()) {
  const name = lang === "en" ? slug : `ar/${slug}`;
  const fail = (message) => errors.push(`${name}: ${message}`);
  const raw = fs.readFileSync(path.join(folders[lang], `${slug}.md`), "utf8");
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
  report.push(`${String(words).padStart(5)} words  ${name}`);

  if (lang === "ar") {
    // An Arabic guide is written in Arabic: names of systems and links may stay in Latin letters.
    const text = plain(`${meta.title ?? ""} ${meta.h1 ?? ""} ${main} ${faq}`).replace(/https?:\S+/g, " ");
    const arabic = (text.match(/[\u0600-\u06FF]/g) ?? []).length;
    const latin = (text.match(/[A-Za-z]/g) ?? []).length;
    if (arabic < latin * 4) fail("the text is not mostly Arabic");
    if (!/[\u0600-\u06FF]/.test(meta.title ?? "")) fail("the title must be in Arabic");
    if (/\+?971[\s\d-]{7,}|\b05\d[\s-]?\d{3}[\s-]?\d{4}\b/.test(body)) fail("do not print a phone number");
  }

  if (strict.has(`${lang}/${slug}`)) {
    if (words < MIN_WORDS[lang]) fail(`${words} words. This guide needs ${MIN_WORDS[lang]} or more`);
    if (meta.title && meta.title.length > 62) fail(`title is ${meta.title.length} characters (62 at most)`);
    if (meta.description && (meta.description.length < 130 || meta.description.length > 160)) {
      fail(`description is ${meta.description.length} characters (130 to 160)`);
    }
    if (questions < 6) fail(`${questions} questions after <!-- faq --> (6 or more)`);
    if (sourceLinks < 3) fail(`${sourceLinks} official sources after <!-- sources --> (3 or more)`);
    if ((main.match(/^## /gm) ?? []).length < 8) fail("fewer than 8 sections (## headings)");
  }
}

for (const name of strict) {
  const [lang, slug] = name.split("/");
  if (!slugs[lang]?.has(slug)) errors.push(`${name}: no such guide file`);
}

console.log(report.join("\n"));
if (errors.length > 0) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`\nAll ${slugs.en.size + slugs.ar.size} guides passed.`);
