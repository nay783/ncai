"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";

/**
 * Counts clicks on contact links (WhatsApp, email, phone) with Vercel Web Analytics.
 * Only the channel and the page path are sent: never the message text or any address.
 */
export function ContactTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.href;
      const channel = href.startsWith("https://wa.me/")
        ? "whatsapp"
        : href.startsWith("mailto:")
          ? "email"
          : href.startsWith("tel:")
            ? "phone"
            : null;
      if (channel) track("contact_click", { channel, path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
