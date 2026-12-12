"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import Icon from "@/components/Icon";

export type NavItem = { href: string; label: string };
export type NavGroup = { title: string; links: NavItem[] };
export type ServicesNav = { label: string; all: NavItem; groups: NavGroup[] };

type Props = { label: string; services: ServicesNav; links: NavItem[] };

/** Main menu on large screens. "Services" opens a panel with every service. */
export default function DesktopNav({ label, services, links }: Props) {
  const pathname = usePathname();
  const panelId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  }

  const inServices = pathname?.startsWith(services.all.href) ?? false;

  return (
    <nav aria-label={label} className="hidden h-full lg:block">
      <ul className="flex h-full items-center gap-5 xl:gap-7">
        <li
          className="flex h-full items-center"
          onMouseEnter={() => {
            cancelClose();
            setOpen(true);
          }}
          onMouseLeave={scheduleClose}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !open) return;
            setOpen(false);
            triggerRef.current?.focus();
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className={`nav-link inline-flex min-h-11 items-center gap-1 whitespace-nowrap ${inServices ? "is-active" : ""}`}
          >
            {services.label}
            <Icon
              name="chevronDown"
              size={16}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>

          {/* Always in the HTML, so search engines can follow the links. */}
          <div id={panelId} hidden={!open} className="absolute inset-x-8 top-full z-50">
            <div className="rounded-b-lg border border-t-0 border-line bg-white p-6 shadow-xl">
              <div className="grid grid-cols-4 gap-7">
                {services.groups.map((group) => (
                  <div key={group.title}>
                    <p className="eyebrow mb-2 text-xs">{group.title}</p>
                    <ul>
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={() => setOpen(false)}
                            aria-current={pathname === link.href ? "page" : undefined}
                            className="block py-1.5 text-sm leading-snug font-semibold text-navy underline-offset-4 hover:text-green-ink hover:underline aria-[current=page]:text-green-ink"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link
                href={services.all.href}
                onClick={() => setOpen(false)}
                className="link mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm"
              >
                {services.all.label}
                <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </li>

        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="nav-link inline-flex min-h-11 items-center whitespace-nowrap"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
