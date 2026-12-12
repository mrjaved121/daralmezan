"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Icon, { WhatsAppIcon } from "@/components/Icon";

type Props = {
  links: { href: string; label: string }[];
  labels: { open: string; close: string; title: string; nav: string };
  whatsapp: { href: string; label: string };
  call: { href: string; label: string } | null;
};

/**
 * Hamburger button + full-screen menu for phones and tablets.
 * Uses a native <dialog>, so focus is trapped and Escape closes it.
 */
export default function MobileMenu({ links, labels, whatsapp, call }: Props) {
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
        className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border-2 border-line bg-white text-navy transition-colors hover:bg-cream"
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
          <div className="flex items-center justify-between border-b-2 border-line px-5 py-4">
            <p className="text-[22px] font-extrabold text-navy">{labels.title}</p>
            <button
              type="button"
              onClick={closeMenu}
              aria-label={labels.close}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border-2 border-line bg-white text-navy transition-colors hover:bg-cream"
            >
              <Icon name="close" size={26} />
            </button>
          </div>

          <nav aria-label={labels.nav} className="px-5 py-4">
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b-2 border-line">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-[60px] items-center justify-between gap-4 py-3 text-[22px] font-extrabold text-navy"
                  >
                    {link.label}
                    <Icon name="arrowRight" className="shrink-0 rtl:rotate-180" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3 px-5 pt-4 pb-8">
            <a
              href={whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa w-full"
            >
              <WhatsAppIcon />
              {whatsapp.label}
            </a>
            {call ? (
              <a href={call.href} className="btn btn-outline w-full">
                <Icon name="phone" />
                {call.label}
              </a>
            ) : null}
          </div>
        </div>
      </dialog>
    </div>
  );
}
