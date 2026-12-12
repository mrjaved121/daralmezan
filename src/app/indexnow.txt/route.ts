import { contact } from "@/config/site";

// /indexnow.txt: proves to IndexNow search engines (Bing, Yandex and others)
// that the page list sent by "npm run indexnow" comes from the site owner.
// The key is `indexNowKey` in src/config/site.ts.
export function GET() {
  if (!contact.indexNowKey) return new Response("Not found", { status: 404 });
  return new Response(contact.indexNowKey, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
