/** Small helpers for the forms that open WhatsApp. They run in the browser only. */

/**
 * Opens a link in a new tab from a form or a button, and keeps this page open.
 * (`window.open` with "noopener" always answers "nothing opened", so the old
 * code also sent this page to WhatsApp. A link click does not have that fault.)
 */
export function openInNewTab(url: string): void {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
}

/**
 * Name of the advert campaign the visitor came from, read from the page
 * address (?utm_campaign=business-setup). Empty when the address has no tag.
 *
 * Only letters, numbers, "-" and "_" are kept, 40 characters at most, so a
 * crafted link cannot put its own sentence into the visitor's message.
 */
export function adReference(): string {
  const raw = new URLSearchParams(window.location.search).get("utm_campaign") ?? "";
  return raw.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40);
}
