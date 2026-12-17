import Link from "next/link";
import type { ReactNode } from "react";
import type { GuideBlock } from "@/lib/guides";

/** Turns [text](url) and **bold** inside a line into links and bold text. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[3]) {
      out.push(<strong key={match.index}>{match[3]}</strong>);
    } else if (match[2].startsWith("/")) {
      // Guides are in English, so links inside them go to the English pages.
      out.push(
        <Link key={match.index} href={`/en${match[2]}`}>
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

/** The text of a guide. Styles are in globals.css under ".guide". */
export default function GuideBody({ blocks }: { blocks: GuideBlock[] }) {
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
            return <p key={index}>{inline(block.text)}</p>;
          case "note":
            return (
              <p key={index} className="guide-note">
                {inline(block.text)}
              </p>
            );
          case "ul":
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{inline(item)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={index}>
                {block.items.map((item) => (
                  <li key={item}>{inline(item)}</li>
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
                          <td key={cellIndex}>{inline(cell)}</td>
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
