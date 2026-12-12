"use client";

import { useState, type ReactNode } from "react";

type Props = {
  /** Accessible name for the group of chips. */
  label: string;
  allLabel: string;
  chips: { id: string; label: string }[];
  /** One block of services per category, rendered on the server. */
  sections: { id: string; content: ReactNode }[];
};

/** Filter chips for the services page. Hides the categories that are not picked. */
export default function ServiceFilter({ label, allLabel, chips, sections }: Props) {
  const [active, setActive] = useState("all");
  const allChips = [{ id: "all", label: allLabel }, ...chips];

  return (
    <div>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2.5">
        {allChips.map((chip) => {
          const selected = active === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(chip.id)}
              className={`inline-flex min-h-[48px] items-center rounded-full border-2 px-5 text-[17px] font-bold transition-colors ${
                selected
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white text-navy hover:bg-cream"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 space-y-14">
        {sections.map((section) => (
          <div key={section.id} hidden={active !== "all" && active !== section.id}>
            {section.content}
          </div>
        ))}
      </div>
    </div>
  );
}
