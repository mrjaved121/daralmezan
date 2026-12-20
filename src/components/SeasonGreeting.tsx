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
function Emoji({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`shrink-0 text-lg leading-none sm:text-xl ${className}`}>
      {children}
    </span>
  );
}

/** Snowflakes that drift down behind the text. Decorative only. */
const FLAKES = [6, 14, 23, 31, 42, 51, 60, 68, 77, 86, 94];

export default function SeasonGreeting({ title, wish }: { title: string; wish: string }) {
  // The server always shows it; the visitor's browser hides it once the season is over.
  const show = useSyncExternalStore(subscribe, isInSeason, () => true);
  if (!show) return null;

  return (
    <div className="season-bar relative isolate overflow-hidden text-white">
      {/* Falling snow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {FLAKES.map((left, index) => (
          <span
            key={left}
            className="season-flake"
            style={{ insetInlineStart: `${left}%`, animationDelay: `${(index % 5) * 0.9}s` }}
          >
            ❄
          </span>
        ))}
      </div>
      <p className="wrap flex min-h-11 items-center justify-center gap-x-2.5 py-2 text-center text-sm leading-snug sm:gap-x-3 sm:text-base">
        <Emoji>🎄</Emoji>
        <Emoji className="season-twinkle">⭐</Emoji>
        <span>
          <span className="season-title font-extrabold tracking-wide">{title}</span>
          <span className="max-md:hidden">
            <span aria-hidden="true" className="mx-3 text-[#ffd76a]/70">
              ✦
            </span>
            <span className="font-medium text-white/95">{wish}</span>
          </span>
        </span>
        <Emoji className="season-twinkle [animation-delay:0.8s]">🎅</Emoji>
        <Emoji>🎁</Emoji>
      </p>
      {/* A string of fairy lights along the bottom edge */}
      <div aria-hidden="true" className="season-lights" />
    </div>
  );
}
