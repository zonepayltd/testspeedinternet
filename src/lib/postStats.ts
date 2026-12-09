import "server-only";
import { createHash } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";
import { LOCALES, DEFAULT_LOCALE, type Locale } from "@/i18n/config";

// Per-article analytics, one aggregate doc per slug in `postStats`:
// { slug, views, clicks, byDay: {YYYY-MM-DD: n}, clicksByDay, byLocale, bySource, byCountry,
//   links: { <hash>: { href, text, n } }, firstView, lastView }
// Counters only: no personal data is stored here.

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,120}$/;
const day = () => new Date().toISOString().slice(0, 10);
const key = (s: string) => (s || "Unknown").replace(/[.\/~*\[\]`]/g, "_").slice(0, 60) || "Unknown";

/** "/fr/blog/some-post" → { locale: "fr", slug: "some-post" }; anything else → null. */
export function blogPathInfo(path: string): { locale: Locale; slug: string } | null {
  const parts = path.split("?")[0].split("#")[0].split("/").filter(Boolean);
  let locale: Locale = DEFAULT_LOCALE;
  if (parts.length && (LOCALES as readonly string[]).includes(parts[0])) locale = parts.shift() as Locale;
  if (parts.length !== 2 || parts[0] !== "blog" || !SLUG_RE.test(parts[1])) return null;
  return { locale, slug: parts[1] };
}

export async function recordPostView(path: string, source: string, countryCode: string): Promise<void> {
  const info = blogPathInfo(path);
  if (!info) return;
  const inc = FieldValue.increment(1);
  const now = FieldValue.serverTimestamp();
  const ref = adminDb().collection("postStats").doc(info.slug);
  await ref.set(
    {
      slug: info.slug,
      views: inc,
      byDay: { [day()]: inc },
      byLocale: { [info.locale]: inc },
      bySource: { [key(source === "Internal" ? "Internal" : source || "Direct")]: inc },
      byCountry: { [key((countryCode || "").toUpperCase() || "Unknown")]: inc },
      lastView: now,
    },
    { merge: true },
  );
}

export async function recordPostClick(slug: string, locale: string, href: string, text: string): Promise<boolean> {
  if (!SLUG_RE.test(slug) || !href || href.length > 500) return false;
  const loc = (LOCALES as readonly string[]).includes(locale) ? locale : DEFAULT_LOCALE;
  const h = createHash("sha1").update(href).digest("hex").slice(0, 16);
  const inc = FieldValue.increment(1);
  await adminDb()
    .collection("postStats")
    .doc(slug)
    .set(
      {
        slug,
        clicks: inc,
        clicksByDay: { [day()]: inc },
        clicksByLocale: { [loc]: inc },
        links: { [h]: { href: href.slice(0, 500), text: text.slice(0, 120), n: inc } },
      },
      { merge: true },
    );
  return true;
}
