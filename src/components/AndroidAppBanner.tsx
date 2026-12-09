"use client";

// "Get the app" banner, shown only to Android visitors (not inside the app itself).
// Waits for the cookie choice, never shows on the /app page, never together with the
// full-screen interstitial ad, and stays hidden for 7 days after it's closed.
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { lp, pick, splitLocale } from "@/i18n/config";
import { appPageMessages } from "@/i18n/messages/app";

const DISMISS_KEY = "tsi-app-banner";
const CONSENT_KEY = "tsi_consent";
const HIDE_FOR = 7 * 24 * 3600_000;
const DELAY = 2500;

const get = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return "blocked";
  }
};

export default function AndroidAppBanner() {
  const locale = useLocale();
  const t = pick(appPageMessages, locale).banner;
  const rawPath = usePathname() || "/";
  const { path } = splitLocale(rawPath);
  const [show, setShow] = useState(false);
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const check = () => setConsented(Boolean(get(CONSENT_KEY)));
    check();
    window.addEventListener("tsi:consent", check);
    return () => window.removeEventListener("tsi:consent", check);
  }, []);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    if (!/Android/i.test(ua) || /TestSpeedInternetApp/i.test(ua) || /bot|crawl|spider|headless|lighthouse/i.test(ua)) return;
    if (!consented || path === "/app" || path.startsWith("/admin") || path.startsWith("/account")) return setShow(false);
    if (Date.now() - Number(get(DISMISS_KEY) || 0) < HIDE_FOR) return;
    const timer = setTimeout(() => {
      // The interstitial ad got this page view: skip the banner this time.
      if (document.documentElement.dataset.interstitial === "1") return;
      document.documentElement.dataset.appBanner = "1";
      setShow(true);
    }, DELAY);
    return () => clearTimeout(timer);
  }, [consented, path]);

  useEffect(() => {
    if (!show) delete document.documentElement.dataset.appBanner;
  }, [show]);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <div role="dialog" aria-label={t.title} className="fixed inset-x-0 bottom-0 z-[85] px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="animate-fade-in-up mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl shadow-slate-900/15 backdrop-blur dark:border-white/10 dark:bg-ink-900/95 dark:shadow-black/50">
        <button type="button" onClick={dismiss} aria-label={t.close} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 shadow-lg shadow-brand-600/30">
          <svg viewBox="0 0 24 24" className="h-7 w-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 14l4-4" />
            <path d="M3.34 19a10 10 0 1 1 17.32 0" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-[13px] font-bold leading-tight text-slate-900 dark:text-white">{t.title}</p>
          <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-500 dark:text-slate-400">{t.text}</p>
        </div>
        <Link
          href={lp(locale, "/app")}
          onClick={() => setShow(false)}
          className="shrink-0 rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-brand-600/30 hover:bg-brand-700"
        >
          {t.get}
        </Link>
      </div>
    </div>
  );
}
