"use client";

// Android app promotion for website visitors on Android phones (never inside the app, never for bots).
//  - 1st page view of a session: the slim, non-intrusive bottom banner (AndroidAppBanner).
//  - 2nd+ page view, or right after a web speed test finishes: a full-screen "install the app" prompt.
// SEO: the full-screen prompt never appears on the page a visitor lands on from search.
// Both wait for the cookie choice, never share a page view with the ad interstitial, and skip
// /app, /admin and /account. Closing the prompt hides it for 3 days (the banner for 7 days).
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Check, Download, Gauge, History, Network, ShieldCheck, X } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { lp, pick, splitLocale } from "@/i18n/config";
import { appPageMessages } from "@/i18n/messages/app";
import { AppBannerView } from "@/components/AndroidAppBanner";

const CONSENT_KEY = "tsi_consent";
const BANNER_KEY = "tsi-app-banner";
const PROMPT_KEY = "tsi-app-prompt";
const PV_KEY = "tsi-pv";
const BANNER_HIDE = 7 * 24 * 3600_000;
const PROMPT_HIDE = 3 * 24 * 3600_000;
const DELAY = 2500;
const ICONS = [Gauge, History, Network, ShieldCheck];

const ls = {
  get(k: string) {
    try {
      return localStorage.getItem(k);
    } catch {
      return "blocked";
    }
  },
  set(k: string, v: string) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* ignore */
    }
  },
};
const recently = (key: string, ms: number) => Date.now() - Number(ls.get(key) || 0) < ms;

function androidVisitor(): boolean {
  const ua = navigator.userAgent || "";
  return /Android/i.test(ua) && !/TestSpeedInternetApp/i.test(ua) && !/bot|crawl|spider|headless|lighthouse|preview/i.test(ua);
}

export default function AndroidInstallPrompt() {
  const locale = useLocale();
  const m = pick(appPageMessages, locale);
  const { path } = splitLocale(usePathname() || "/");
  const blocked = path === "/app" || path.startsWith("/admin") || path.startsWith("/account");
  const [mode, setMode] = useState<"banner" | "prompt" | null>(null);
  const [consented, setConsented] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const pushed = useRef(false);

  useEffect(() => {
    const check = () => setConsented(Boolean(ls.get(CONSENT_KEY)));
    check();
    window.addEventListener("tsi:consent", check);
    return () => window.removeEventListener("tsi:consent", check);
  }, []);

  // Count page views in this browser session.
  const pv = useRef(0);
  useEffect(() => {
    try {
      pv.current = Number(sessionStorage.getItem(PV_KEY) || 0) + 1;
      sessionStorage.setItem(PV_KEY, String(pv.current));
    } catch {
      pv.current = 1;
    }
  }, [path]);

  const adShowing = () => document.documentElement.dataset.interstitial === "1";

  const openPrompt = useCallback(() => {
    if (adShowing()) return false;
    document.documentElement.dataset.appBanner = "1";
    setDownloading(false);
    setMode("prompt");
    return true;
  }, []);

  // Decide what this page view gets.
  useEffect(() => {
    setMode(null);
    if (!consented || blocked || !androidVisitor()) return;
    const timer = setTimeout(() => {
      if (adShowing()) return; // the interstitial ad got this page view
      if (pv.current >= 2 && !recently(PROMPT_KEY, PROMPT_HIDE)) openPrompt();
      else if (!recently(BANNER_KEY, BANNER_HIDE)) {
        document.documentElement.dataset.appBanner = "1";
        setMode("banner");
      }
    }, DELAY);
    return () => clearTimeout(timer);
  }, [consented, blocked, path, openPrompt]);

  // Right after a speed test on the website.
  useEffect(() => {
    const onDone = () => {
      if (!consented || blocked || !androidVisitor() || recently(PROMPT_KEY, PROMPT_HIDE)) return;
      setTimeout(() => openPrompt(), 1800); // let the visitor see their result first
    };
    window.addEventListener("tsi:test-complete", onDone);
    return () => window.removeEventListener("tsi:test-complete", onDone);
  }, [consented, blocked, openPrompt]);

  useEffect(() => {
    if (!mode) delete document.documentElement.dataset.appBanner;
  }, [mode]);

  const closePrompt = useCallback(() => {
    ls.set(PROMPT_KEY, String(Date.now()));
    setMode(null);
    if (pushed.current) {
      pushed.current = false;
      if (history.state?.tsiPrompt) history.back();
    }
  }, []);

  // Escape and the phone's back button close the prompt.
  useEffect(() => {
    if (mode !== "prompt") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closePrompt();
    const onPop = () => {
      if (!pushed.current) return;
      pushed.current = false;
      ls.set(PROMPT_KEY, String(Date.now()));
      setMode(null);
    };
    try {
      history.pushState({ ...(history.state || {}), tsiPrompt: 1 }, "");
      pushed.current = true;
    } catch {
      /* ignore */
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onPop);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPop);
      document.body.style.overflow = "";
    };
  }, [mode, closePrompt]);

  if (mode === "banner") {
    return (
      <AppBannerView
        t={m.banner}
        href="/api/app/download?src=banner"
        onClose={() => {
          ls.set(BANNER_KEY, String(Date.now()));
          setMode(null);
        }}
        onGet={() => setMode(null)}
      />
    );
  }
  if (mode !== "prompt") return null;

  const t = m.prompt;
  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true" aria-labelledby="tsi-app-prompt-title">
      <button type="button" aria-label={t.close} onClick={closePrompt} className="absolute inset-0 cursor-default bg-slate-950/70 backdrop-blur-sm" />
      <div className="animate-fade-in-up relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-[2rem] bg-white shadow-2xl dark:bg-ink-900 sm:m-4 sm:rounded-[2rem]">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-600 px-6 pb-8 pt-7 text-center text-white">
          <span aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-cyan-300/30 blur-3xl" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -start-10 h-48 w-48 rounded-full bg-fuchsia-400/30 blur-3xl" />
          <button
            type="button"
            onClick={closePrompt}
            aria-label={t.close}
            className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <Image src="/app/icon-512.png" alt="" width={76} height={76} className="relative mx-auto h-[76px] w-[76px] rounded-[22px] shadow-xl shadow-black/25 ring-4 ring-white/20" priority />
          <p className="relative mt-4 text-xs font-bold uppercase tracking-wider text-white/80 [html[lang=ar]_&]:normal-case [html[lang=ar]_&]:tracking-normal">{t.eyebrow}</p>
          <h2 id="tsi-app-prompt-title" className="relative mt-1.5 text-balance text-2xl font-extrabold leading-tight">
            {t.title}
          </h2>
          <p className="relative mx-auto mt-2 max-w-sm text-pretty text-sm leading-relaxed text-white/85">{t.text}</p>
        </div>

        {/* Reasons */}
        <ul className="space-y-3 px-6 pt-6">
          {t.reasons.map((r, i) => {
            const Icon = ICONS[i] ?? Check;
            return (
              <li key={r} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 dark:bg-brand-400/10 dark:text-brand-300 dark:ring-brand-400/20">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="pt-1.5 text-sm font-medium leading-snug text-slate-700 dark:text-slate-200">{r}</span>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="px-6 pb-6 pt-6">
          {downloading ? (
            <p className="flex items-start gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200" role="status">
              <Download className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {t.downloading}
            </p>
          ) : (
            <a
              href="/api/app/download?src=popup"
              download
              onClick={() => {
                ls.set(PROMPT_KEY, String(Date.now()));
                setDownloading(true);
              }}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 text-base font-bold text-white shadow-lg shadow-brand-600/30 transition hover:brightness-110"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              {t.install}
            </a>
          )}
          <button type="button" onClick={closePrompt} className="mt-3 h-12 w-full rounded-full text-sm font-semibold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]">
            {t.continue}
          </button>
          <p className="mt-1 text-center">
            <Link href={lp(locale, "/app")} onClick={() => setMode(null)} className="text-xs font-medium text-brand-600 underline-offset-2 hover:underline dark:text-brand-300">
              {t.how}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
