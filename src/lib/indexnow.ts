// IndexNow: tells Bing (and Yandex, Seznam, Naver, …) right away that a page was
// added or changed, so it gets crawled in hours instead of weeks. Server-only.
// The key file is public/<KEY>.txt (generated in Bing Webmaster Tools).
import "server-only";
import { COMPANY } from "@/lib/company";

export const INDEXNOW_KEY = "cb1c294ae7904f39a35b6935c84985d5";

/** Submit site paths (e.g. "/blog/my-post"). Never throws; returns the HTTP status or 0. */
export async function pingIndexNow(paths: string[]): Promise<number> {
  if (process.env.NODE_ENV !== "production" || !paths.length) return 0;
  const site = COMPANY.siteUrl;
  const urlList = [...new Set(paths.map((p) => (p.startsWith("http") ? p : `${site}${p.startsWith("/") ? "" : "/"}${p}`)))].slice(0, 10_000);
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: new URL(site).host, key: INDEXNOW_KEY, keyLocation: `${site}/${INDEXNOW_KEY}.txt`, urlList }),
      signal: AbortSignal.timeout(5000),
    });
    return res.status;
  } catch {
    return 0;
  }
}
