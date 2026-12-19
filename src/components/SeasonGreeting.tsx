"use client";

import { useSyncExternalStore } from "react";

/**
 * A slim seasonal greeting above the header, on every page.
 * It hides itself after the last day below (Dubai time), so nobody has to remember
 * to remove it. To use it for another occasion, change the date here and the two
 * texts `greetingTitle` and `greetingWish` in src/messages/en.json and ar.json.
 */
const LAST_DAY_ENDS = Date.parse("2026-12-27T00:00:00+04:00");

const subscribe = () => () => {};
const isInSeason = () => Date.now() < LAST_DAY_ENDS;

/** A coloured emoji. Screen readers skip it; the greeting text says it all. */
function Emoji({ children }: { children: string }) {
  return (
    <span aria-hidden="true" className="shrink-0 text-base leading-none sm:text-lg">
      {children}
    </span>
  );
}

export default function SeasonGreeting({ title, wish }: { title: string; wish: string }) {
  // The server always shows it; the visitor's browser hides it once the season is over.
  const show = useSyncExternalStore(subscribe, isInSeason, () => true);
  if (!show) return null;

  return (
    <div className="border-b border-gold/30 bg-navy-deep text-white">
      <p className="wrap flex min-h-10 items-center justify-center gap-x-3 py-2 text-center text-[0.8125rem] leading-snug sm:text-sm">
        <Emoji>🎄</Emoji>
        <span>
          <span className="font-semibold tracking-wide text-gold-bright">{title}</span>
          <span className="max-sm:hidden">
            <span aria-hidden="true" className="mx-3 text-gold/60">
              |
            </span>
            <span className="text-on-navy">{wish}</span>
          </span>
        </span>
        <Emoji>🎅</Emoji>
        <Emoji>🎁</Emoji>
      </p>
    </div>
  );
}
