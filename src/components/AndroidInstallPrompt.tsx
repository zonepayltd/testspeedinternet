"use client";

// "Get the app" promotion for website visitors on Android phones and Windows PCs
// (never inside our apps, never for bots).
//  - 1st page view of a session: the slim, non-intrusive bottom banner (AppBannerView).
//  - 2nd+ page view, or right after a web speed test finishes: a full-screen install view that
//    names the visitor's device ("Get the free app for your Redmi Note 13"), with a close button.
// SEO: the full-screen view never appears on the page a visitor lands on from search.
// Both wait for the cookie choice, never share a page view with the ad interstitial, and skip
// /app, /admin and /account. Closing the full-screen view hides it for 3 days (the banner for 7 days).
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowDown, ArrowUp, Check, CheckCircle2, Download, Gauge, History, Monitor, MousePointerClick, Network, ShieldCheck, Smartphone, X, Zap } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { lp, pick, splitLocale } from "@/i18n/config";
import { appPageMessages } from "@/i18n/messages/app";
import { AppBannerView } from "@/components/AndroidAppBanner";
import { detectDeviceName, detectPlatform, type AppPlatform } from "@/lib/deviceName";

const CONSENT_KEY = "tsi_consent";
const BANNER_KEY = "tsi-app-banner";
const PROMPT_KEY = "tsi-app-prompt";
const PV_KEY = "tsi-pv";
const BANNER_HIDE = 7 * 24 * 3600_000;
const PROMPT_HIDE = 3 * 24 * 3600_000;
const DELAY = 2500;
const ICONS: Record<AppPlatform, (typeof Gauge)[]> = {
  android: [Gauge, History, Network, ShieldCheck],
  windows: [MousePointerClick, Gauge, Network, ShieldCheck],
};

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

const downloadHref = (platform: AppPlatform, src: string) =>
  platform === "windows" ? `/api/app/download?platform=windows&src=${src}` : `/api/app/download?src=${src}`;

/** Splits "Get the app for your {device}" around the device name, so the name can be styled. */
function WithDevice({ text, device, className }: { text: string; device: string; className?: string }) {
  const [before, ...rest] = text.split("{device}");
  return (
    <>
      {before}
      <bdi className={className}>{device}</bdi>
      {rest.join(device)}
    </>
  );
}

/** Small speed gauge used inside the device illustrations. */
function MiniGauge({ className = "" }: { className?: string }) {
  const R = 40;
  const C = Math.PI * R * 1.5;
  return (
    <svg viewBox="0 0 100 92" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tsi-mini-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="52" r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${C} 999`} transform="rotate(135 50 52)" />
      <circle cx="50" cy="52" r={R} fill="none" stroke="url(#tsi-mini-g)" strokeWidth="7" strokeLinecap="round" strokeDasharray={`${C * 0.7} 999`} transform="rotate(135 50 52)" className="motion-safe:animate-[pulse_3s_ease-in-out_infinite]" />
      <text x="50" y="55" textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff">286</text>
      <text x="50" y="68" textAnchor="middle" fontSize="7" fill="#94a3b8">Mbps</text>
    </svg>
  );
}

function Stats() {
  return (
    <div className="grid grid-cols-3 gap-1.5 text-center" dir="ltr">
      {(
        [
          [ArrowDown, "286", "text-cyan-300"],
          [ArrowUp, "94.2", "text-violet-300"],
          [Zap, "12", "text-emerald-300"],
        ] as const
      ).map(([I, v, c]) => (
        <div key={v} className="rounded-lg bg-white/[0.07] py-1.5 ring-1 ring-white/10">
          <I className={`mx-auto h-3 w-3 ${c}`} />
          <p className="mt-0.5 text-[11px] font-bold text-white">{v}</p>
        </div>
      ))}
    </div>
  );
}

/** Phone or desktop window, drawn in CSS, showing the app. */
function DeviceArt({ platform }: { platform: AppPlatform }) {
  if (platform === "windows") {
    return (
      <div className="relative mx-auto w-full max-w-[440px]" aria-hidden="true">
        <div className="absolute -inset-10 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="relative overflow-hidden rounded-2xl bg-[#0b1023] shadow-2xl shadow-black/60 ring-1 ring-white/15">
          <div className="flex h-8 items-center gap-2 border-b border-white/10 bg-white/[0.04] px-3" dir="ltr">
            <Image src="/app/icon-512.png" alt="" width={16} height={16} className="h-4 w-4 rounded" />
            <span className="text-[11px] font-semibold text-white/70">TestSpeedInternet</span>
            <span className="ms-auto flex items-center gap-3 text-white/40">
              <span className="h-px w-2.5 bg-current" />
              <span className="h-2.5 w-2.5 border border-current" />
              <X className="h-3 w-3" />
            </span>
          </div>
          <div className="grid grid-cols-[1fr_0.8fr] items-center gap-4 bg-[radial-gradient(120%_90%_at_30%_0%,#1e3a8a_0%,#0b1023_65%)] p-5" dir="ltr">
            <MiniGauge className="w-full" />
            <div className="space-y-2">
              <Stats />
              <div className="h-2 rounded-full bg-white/10" />
              <div className="h-2 w-2/3 rounded-full bg-white/10" />
              <div className="rounded-lg bg-gradient-to-r from-brand-600 to-indigo-600 py-1.5 text-center text-[10px] font-bold text-white">GO</div>
            </div>
          </div>
        </div>
        <div className="relative mx-auto h-3 w-24 rounded-b-xl bg-white/10" />
      </div>
    );
  }
  return (
    <div className="relative mx-auto w-[150px] sm:w-[190px]" aria-hidden="true">
      <div className="absolute -inset-8 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="relative rounded-[2rem] bg-slate-900 p-2 shadow-2xl shadow-black/60 ring-1 ring-white/15">
        <div className="relative overflow-hidden rounded-[1.6rem] bg-[radial-gradient(120%_80%_at_50%_0%,#1e3a8a_0%,#0b1023_60%)] px-3 pb-3.5 pt-6">
          <div className="absolute left-1/2 top-2 h-3.5 w-14 -translate-x-1/2 rounded-full bg-slate-900" />
          <MiniGauge className="mx-auto w-full" />
          <div className="mt-2">
            <Stats />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AndroidInstallPrompt() {
  const locale = useLocale();
  const all = pick(appPageMessages, locale);
  const { path } = splitLocale(usePathname() || "/");
  const blocked = path === "/app" || path.startsWith("/admin") || path.startsWith("/account");
  const [platform, setPlatform] = useState<AppPlatform | null>(null);
  const [device, setDevice] = useState<string | null>(null);
  const [mode, setMode] = useState<"banner" | "prompt" | null>(null);
  const [consented, setConsented] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const pushed = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const p = detectPlatform();
    setPlatform(p);
    if (p) detectDeviceName(p).then(setDevice).catch(() => setDevice(null));
  }, []);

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
    if (!consented || blocked || !platform) return;
    const timer = setTimeout(() => {
      if (adShowing()) return; // the interstitial ad got this page view
      if (pv.current >= 2 && !recently(PROMPT_KEY, PROMPT_HIDE)) openPrompt();
      else if (!recently(BANNER_KEY, BANNER_HIDE)) {
        document.documentElement.dataset.appBanner = "1";
        setMode("banner");
      }
    }, DELAY);
    return () => clearTimeout(timer);
  }, [consented, blocked, platform, path, openPrompt]);

  // Right after a speed test on the website.
  useEffect(() => {
    const onDone = () => {
      if (!consented || blocked || !platform || recently(PROMPT_KEY, PROMPT_HIDE)) return;
      setTimeout(() => openPrompt(), 1800); // let the visitor see their result first
    };
    window.addEventListener("tsi:test-complete", onDone);
    return () => window.removeEventListener("tsi:test-complete", onDone);
  }, [consented, blocked, platform, openPrompt]);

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

  // Escape and the phone's back button close the full-screen view.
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
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPop);
      document.body.style.overflow = "";
    };
  }, [mode, closePrompt]);

  if (!platform) return null;
  const msgs = platform === "windows" ? all.windows : all;

  if (mode === "banner") {
    return (
      <AppBannerView
        t={msgs.banner}
        platform={platform}
        href={downloadHref(platform, "banner")}
        onClose={() => {
          ls.set(BANNER_KEY, String(Date.now()));
          setMode(null);
        }}
        onGet={() => setMode(null)}
      />
    );
  }
  if (mode !== "prompt") return null;

  const t = msgs.prompt;
  const icons = ICONS[platform];
  const DeviceIcon = platform === "windows" ? Monitor : Smartphone;
  const howHref = platform === "windows" ? `${lp(locale, "/app")}#windows` : lp(locale, "/app");

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-[radial-gradient(120%_90%_at_15%_0%,#1e3a8a_0%,#0b1023_50%,#05070f_100%)] text-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tsi-app-prompt-title"
      style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]" />
      <span aria-hidden="true" className="pointer-events-none fixed -end-24 top-24 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />

      {/* Top bar: brand + close */}
      <div className="relative z-10 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <span className="flex items-center gap-2.5" dir="ltr">
          <Image src="/app/icon-512.png" alt="" width={32} height={32} className="h-8 w-8 rounded-[10px] shadow-lg shadow-black/30" priority />
          <span className="text-sm font-bold tracking-tight text-white/90">TestSpeedInternet</span>
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={closePrompt}
          className="flex h-11 items-center gap-1.5 rounded-full bg-white/10 pe-4 ps-3 text-sm font-semibold text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
        >
          <X className="h-5 w-5" aria-hidden="true" />
          {t.close}
        </button>
      </div>

      <div className="relative mx-auto grid min-h-[calc(100dvh-76px)] max-w-6xl content-center items-center gap-7 px-5 pb-8 sm:px-8 lg:grid-cols-2 lg:gap-14">
        {/* Illustration: on top on phones, on the right on large screens */}
        <div className="lg:order-2">
          <DeviceArt platform={platform} />
        </div>

        <div className="mx-auto w-full max-w-md text-center lg:mx-0 lg:max-w-lg lg:text-start">
          <p className="text-xs font-bold uppercase tracking-wider text-cyan-200 [html[lang=ar]_&]:normal-case [html[lang=ar]_&]:tracking-normal">{t.eyebrow}</p>
          <h2 id="tsi-app-prompt-title" className="mt-2 text-balance text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl">
            {device ? <WithDevice text={t.titleDevice} device={device} className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent" /> : t.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-pretty text-[15px] leading-relaxed text-slate-300 lg:mx-0">{t.text}</p>

          {device && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3.5 py-1.5 text-sm font-semibold text-emerald-200 ring-1 ring-inset ring-emerald-300/25">
              <DeviceIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <WithDevice text={t.works} device={device} />
              </span>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            </p>
          )}

          <ul className="mt-6 space-y-2.5 text-start">
            {t.reasons.map((r, i) => {
              const Icon = icons[i] ?? Check;
              return (
                <li key={r} className="flex items-center gap-3 rounded-2xl bg-white/[0.05] px-3 py-2.5 ring-1 ring-white/10">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/40 to-indigo-500/40 text-cyan-200 ring-1 ring-white/10">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium leading-snug text-slate-100">{r}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-7">
            {downloading ? (
              <p className="flex items-start gap-2 rounded-2xl bg-emerald-400/10 p-4 text-start text-sm font-medium text-emerald-100 ring-1 ring-emerald-300/25" role="status">
                <Download className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {t.downloading}
              </p>
            ) : (
              <a
                href={downloadHref(platform, "popup")}
                download
                onClick={() => {
                  ls.set(PROMPT_KEY, String(Date.now()));
                  setDownloading(true);
                }}
                className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-white text-base font-bold text-slate-900 shadow-xl shadow-brand-950/40 transition hover:-translate-y-0.5 hover:shadow-2xl lg:w-auto lg:px-10"
              >
                {platform === "windows" ? (
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-500" fill="currentColor" aria-hidden="true">
                    <path d="M3 5.1 10.4 4v7.2H3V5.1zm0 13.8 7.4 1.1v-7.1H3v6zm8.3 1.2L21 21.5V12.9h-9.7v7.2zm0-16.2v7.3H21V2.5l-9.7 1.4z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-500" fill="currentColor" aria-hidden="true">
                    <path d="M17.6 9.48l1.84-3.18a.4.4 0 00-.7-.4l-1.86 3.22a11.4 11.4 0 00-9.76 0L5.26 5.9a.4.4 0 10-.7.4L6.4 9.48A10.8 10.8 0 001 18h22a10.8 10.8 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
                  </svg>
                )}
                {t.install}
              </a>
            )}
            <div className="mt-3 flex flex-col items-center gap-1 sm:flex-row sm:justify-center lg:justify-start">
              <button type="button" onClick={closePrompt} className="h-11 rounded-full px-5 text-sm font-semibold text-slate-300 hover:bg-white/[0.08] hover:text-white">
                {t.continue}
              </button>
              <Link href={howHref} onClick={() => setMode(null)} className="px-3 py-2 text-sm font-medium text-cyan-200 underline-offset-4 hover:underline">
                {t.how}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
