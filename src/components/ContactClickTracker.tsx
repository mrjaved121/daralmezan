"use client";

import { useEffect } from "react";
import { sendGTMEvent } from "@next/third-parties/google";

/**
 * Tells Google Tag Manager when a visitor taps a WhatsApp, phone or email
 * link anywhere on the site. Use these events as conversions for adverts:
 *
 * - "whatsapp_click": a WhatsApp button or link
 * - "phone_click": a call link
 * - "email_click": an email link
 *
 * Only the kind of link and the page are sent. The message text is not.
 * Forms send their own "generate_lead" event (see ContactForm and AskBox).
 */
export default function ContactClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!link) return;

      const url = link.getAttribute("href") ?? "";
      const name = /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(url)
        ? "whatsapp_click"
        : url.startsWith("tel:")
          ? "phone_click"
          : url.startsWith("mailto:")
            ? "email_click"
            : "";
      if (!name) return;

      sendGTMEvent({
        event: name,
        // Without the "?text=..." part, so no message text leaves the page.
        link_url: url.split("?")[0],
        page_path: window.location.pathname,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
