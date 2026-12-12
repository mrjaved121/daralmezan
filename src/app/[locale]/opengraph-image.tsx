import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { site } from "@/config/site";
import { routing } from "@/i18n/routing";
import { brandName, tagline } from "@/lib/format";

// The picture shown when a page is shared on WhatsApp, Facebook, X and others.
// It shows the brand name and the home page headline.
export const alt = `${site.brandName} · ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Font files are read once, when the image is built.
const manropeBold = await readFile(join(process.cwd(), "src/assets/fonts/Manrope-ExtraBold.ttf"));
const manropeSemi = await readFile(join(process.cwd(), "src/assets/fonts/Manrope-SemiBold.ttf"));
const plexBold = await readFile(
  join(process.cwd(), "src/assets/fonts/IBMPlexSansArabic-Bold.ttf"),
);
const plexMedium = await readFile(
  join(process.cwd(), "src/assets/fonts/IBMPlexSansArabic-Medium.ttf"),
);

/**
 * The image renderer shapes Arabic letters correctly but places words from
 * left to right. For Arabic we lay the words out ourselves, right to left,
 * and keep punctuation on the correct side of each word.
 */
function Words({ text, rtl, gap }: { text: string; rtl: boolean; gap: number }) {
  if (!rtl) return <div style={{ display: "flex" }}>{text}</div>;

  const words = text.split(/\s+/).filter((word) => word !== "");
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row-reverse",
        flexWrap: "wrap",
        columnGap: gap,
      }}
    >
      {words.map((word, index) => {
        const match = word.match(/^(.*?)([!?.,:;؟،؛]*)$/);
        const core = match?.[1] || word;
        const punctuation = match?.[1] ? match[2] : "";
        return (
          <div key={index} style={{ display: "flex", flexDirection: "row-reverse" }}>
            <div style={{ display: "flex" }}>{core}</div>
            {punctuation ? <div style={{ display: "flex" }}>{punctuation}</div> : null}
          </div>
        );
      })}
    </div>
  );
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const rtl = locale === "ar";

  const t = await getTranslations({ locale, namespace: "Home" });
  const name = brandName(locale);
  const line = tagline(locale);

  return new ImageResponse(
    (
      <div
        lang={locale}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: rtl ? "flex-end" : "flex-start",
          padding: "64px 72px",
          background: "#0f1730",
          color: "#FFFFFF",
          fontFamily: "Manrope, Plex Arabic",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: rtl ? "row-reverse" : "row",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 19,
              background: "#1faa4f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0f1730" strokeWidth="2">
              <path
                d="M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: rtl ? "flex-end" : "flex-start",
            }}
          >
            <div style={{ fontSize: 48, fontWeight: 800 }}>{name}</div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: "#cdd5e6" }}>
              <Words text={line} rtl={rtl} gap={8} />
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 800,
            lineHeight: rtl ? 1.4 : 1.12,
            maxWidth: 980,
          }}
        >
          <Words text={t("h1")} rtl={rtl} gap={22} />
        </div>

        <div style={{ display: "flex", width: 300, height: 12, borderRadius: 6, background: "#1faa4f" }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manropeBold, weight: 800, style: "normal" },
        { name: "Manrope", data: manropeSemi, weight: 600, style: "normal" },
        { name: "Plex Arabic", data: plexBold, weight: 800, style: "normal" },
        { name: "Plex Arabic", data: plexMedium, weight: 600, style: "normal" },
      ],
    },
  );
}
