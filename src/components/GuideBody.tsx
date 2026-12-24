import Link from "next/link";
import type { ReactNode } from "react";
import { getGuide, getGuides, type GuideBlock } from "@/lib/guides";

/** Turns [text](url) and **bold** inside a line into links and bold text. */
function inline(text: string, locale: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[3]) {
      out.push(<strong key={match.index}>{match[3]}</strong>);
    } else if (match[2].startsWith("/")) {
      // A link to a guide goes to the Arabic guide when there is one, otherwise to the English one.
      const guideSlug = match[2].match(/^\/guides\/([^/#?]+)/)?.[1];
      const language = guideSlug
        ? locale === "ar" && getGuide(guideSlug, "ar")
          ? "ar"
          : getGuide(guideSlug, "en")
            ? "en"
            : "ar"
        : match[2].startsWith("/guides")
          ? getGuides(locale).length > 0
            ? locale
            : "en"
          : locale;
      out.push(
        <Link key={match.index} href={`/${language}${match[2]}`}>
          {match[1]}
        </Link>,
      );
    } else {
      out.push(
        <a key={match.index} href={match[2]} target="_blank" rel="noopener noreferrer">
          {match[1]}
        </a>,
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** The text of a guide or of a long service page. Styles are in globals.css under ".guide". */
export default function GuideBody({ blocks, locale = "en" }: { blocks: GuideBlock[]; locale?: string }) {
  return (
    <div className="guide">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={index} id={block.id}>
                {block.text}
              </h2>
            );
          case "h3":
            return <h3 key={index}>{block.text}</h3>;
          case "p":
            return <p key={index}>{inline(block.text, locale)}</p>;
          case "note":
            return (
              <p key={index} className="guide-note">
                {inline(block.text, locale)}
              </p>
            );
          case "ul":
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{inline(item, locale)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index}>
                {block.items.map((item) => (
                  <li key={item}>{inline(item, locale)}</li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={index} className="guide-table">
                <table>
                  <thead>
                    <tr>
                      {block.head.map((cell) => (
                        <th key={cell} scope="col">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>{inline(cell, locale)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
