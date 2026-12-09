"use client";

import { useEffect } from "react";

/** Counts clicks on links inside the article body (shown on the admin "Blog analytics" page). */
export default function PostLinkTracker({ slug, locale }: { slug: string; locale: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(".post-body a[href]") as HTMLAnchorElement | null;
      if (!a || e.button === 2) return;
      const raw = a.getAttribute("href") || "";
      if (!raw || raw.startsWith("#")) return;
      const href = /^https?:\/\//.test(raw) ? raw : new URL(raw, location.origin).pathname;
      const body = JSON.stringify({ slug, locale, href, text: (a.textContent || "").trim() });
      try {
        if (navigator.sendBeacon?.("/api/post-click", new Blob([body], { type: "application/json" }))) return;
      } catch {
        /* fall back */
      }
      fetch("/api/post-click", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
    };
    // Capture phase + auxclick so middle-clicks and new-tab links count too.
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onClick, true);
    };
  }, [slug, locale]);
  return null;
}
