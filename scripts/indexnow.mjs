/**
 * Tells Bing, Yandex and the other IndexNow search engines which pages exist
 * or have changed, so they visit them soon. Google does not use IndexNow.
 *
 * Run it after the new version of the site is live:
 *
 *   npm run indexnow
 *
 * To see the page list without sending anything:
 *
 *   npm run indexnow -- --dry-run
 *
 * It reads the website address and the key from src/config/site.ts and the
 * page list from the live sitemap.
 */
import { readFile } from "node:fs/promises";

const dryRun = process.argv.includes("--dry-run");

const config = await readFile(new URL("../src/config/site.ts", import.meta.url), "utf8");
const read = (name) => (config.match(new RegExp(`\\b${name}:\\s*"([^"]*)"`)) ?? [])[1] ?? "";

const siteUrl = read("siteUrl").replace(/\/+$/, "");
const key = read("indexNowKey");

if (!/^https:\/\//.test(siteUrl)) stop("siteUrl in src/config/site.ts must start with https://");
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) stop("indexNowKey in src/config/site.ts is missing.");

const host = new URL(siteUrl).host;
const keyLocation = `${siteUrl}/indexnow.txt`;

// 1. The key file must be live, or the search engines will refuse the list.
const keyFile = await get(keyLocation);
if (keyFile.trim() !== key) {
  stop(`${keyLocation} does not show the key yet. Put the new version of the site live first.`);
}

// 2. Read every page address from the live sitemap.
const sitemap = await get(`${siteUrl}/sitemap.xml`);
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((match) => match[1].trim())
  .filter((url) => new URL(url).host === host);

if (urlList.length === 0) stop("No pages found in the sitemap.");
console.log(`${urlList.length} pages found in ${siteUrl}/sitemap.xml`);

if (dryRun) {
  console.log(urlList.join("\n"));
  console.log("Dry run: nothing was sent.");
  process.exit(0);
}

// 3. Send the list. One call reaches every search engine that uses IndexNow.
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});

if (response.status === 200 || response.status === 202) {
  console.log(`Sent. IndexNow answered ${response.status} (accepted).`);
} else {
  stop(`IndexNow answered ${response.status}: ${(await response.text()).slice(0, 300)}`);
}

async function get(url) {
  try {
    const result = await fetch(url, { redirect: "follow" });
    if (!result.ok) stop(`${url} answered ${result.status}. Is the site live?`);
    return await result.text();
  } catch (error) {
    stop(`Could not open ${url}: ${error.cause?.code ?? error.message}. Is the site live?`);
  }
}

function stop(message) {
  console.error(message);
  process.exit(1);
}
