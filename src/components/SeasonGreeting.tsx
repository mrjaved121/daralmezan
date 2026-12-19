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

function Sparkle() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-3.5 shrink-0 fill-gold"
    >
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12 6.2-.6 11.4-5.8 12-12z" />
    </svg>
  );
}

export default function SeasonGreeting({ title, wish }: { title: string; wish: string }) {
  // The server always shows it; the visitor's browser hides it once the season is over.
  const show = useSyncExternalStore(subscribe, isInSeason, () => true);
  if (!show) return null;

  return (
    <div className="border-b border-gold/30 bg-navy-deep text-white">
      <p className="wrap flex min-h-10 items-center justify-center gap-x-3 py-2 text-center text-[0.8125rem] leading-snug sm:text-sm">
        <Sparkle />
        <span>
          <span className="font-semibold tracking-wide text-gold-bright">{title}</span>
          <span className="max-sm:hidden">
            <span aria-hidden="true" className="mx-3 text-gold/60">
              |
            </span>
            <span className="text-on-navy">{wish}</span>
          </span>
        </span>
        <Sparkle />
      </p>
    </div>
  );
}
