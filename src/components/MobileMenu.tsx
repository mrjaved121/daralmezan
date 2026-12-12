"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { NavItem, ServicesNav } from "@/components/DesktopNav";
import Icon, { WhatsAppIcon } from "@/components/Icon";

type Props = {
  services: ServicesNav;
  links: NavItem[];
  labels: { open: string; close: string; title: string; nav: string };
  whatsapp: NavItem;
  call: NavItem | null;
};

const roundButton =
  "grid size-11 place-items-center rounded-md text-navy transition-colors hover:bg-surface";

/**
 * Hamburger button + full-screen menu for phones and tablets.
 * Uses a native <dialog>, so focus is trapped and Escape closes it.
 */
export default function MobileMenu({ services, links, labels, whatsapp, call }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={openMenu}
        aria-label={labels.open}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={roundButton}
      >
        <Icon name="menu" size={26} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={labels.title}
        onClose={() => setOpen(false)}
        className="menu-dialog"
      >
        <div className="flex h-full flex-col overflow-y-auto">
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line px-5 sm:px-8">
            <p className="text-lg font-bold">{labels.title}</p>
            <button
              type="button"
              onClick={closeMenu}
              aria-label={labels.close}
              className={roundButton}
            >
              <Icon name="close" size={26} />
            </button>
          </div>

          <nav aria-label={labels.nav} className="px-5 py-3 sm:px-8">
            <details className="group border-b border-line">
              <summary className="flex min-h-14 items-center justify-between gap-4 font-semibold">
                {services.label}
                <Icon
                  name="chevronDown"
                  size={20}
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="space-y-5 pb-5">
                {services.groups.map((group) => (
                  <div key={group.title}>
                    <p className="eyebrow text-xs">{group.title}</p>
                    <ul>
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={closeMenu}
                            className="flex min-h-11 items-center leading-snug text-muted"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Link
                  href={services.all.href}
                  onClick={closeMenu}
                  className="link inline-flex min-h-11 items-center gap-1.5"
                >
                  {services.all.label}
                  <Icon name="arrowRight" size={16} className="rtl:rotate-180" />
                </Link>
              </div>
            </details>

            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-14 items-center font-semibold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3 px-5 pt-4 pb-8 sm:px-8">
            <a
              href={whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-green w-full"
            >
              <WhatsAppIcon size={20} />
              {whatsapp.label}
            </a>
            {call ? (
              <a href={call.href} className="btn btn-outline w-full">
                <Icon name="phone" size={20} />
                {call.label}
              </a>
            ) : null}
          </div>
        </div>
      </dialog>
    </div>
  );
}
