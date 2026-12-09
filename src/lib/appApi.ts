import "server-only";
import { COMPANY } from "@/lib/company";
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/i18n/config";

export const SITE = COMPANY.siteUrl;

/** Relative URL → absolute https://www.testspeedinternet.com URL (absolute/mailto/tel kept). */
export function absUrl(u: string): string {
  const s = (u || "").trim();
  if (!s) return "";
  if (/^(https?:|mailto:|tel:|data:)/i.test(s)) return s;
  if (s.startsWith("//")) return `https:${s}`;
  return `${SITE}${s.startsWith("/") ? "" : "/"}${s}`;
}

export function localeParam(request: Request): Locale {
  const l = new URL(request.url).searchParams.get("locale") || "";
  return isLocale(l) ? l : DEFAULT_LOCALE;
}

/** Firestore map key: no dots/slashes etc., short. */
export const mapKey = (s: string, max = 40) => (s || "unknown").replace(/[^A-Za-z0-9 _+()-]/g, "_").trim().slice(0, max) || "unknown";

export const countryFrom = (request: Request) => {
  const cc = request.headers.get("x-vercel-ip-country") || request.headers.get("cf-ipcountry") || "";
  return /^[A-Za-z]{2}$/.test(cc) ? cc.toUpperCase() : "";
};

export const dayKey = (d = new Date()) => d.toISOString().slice(0, 10);
