"use client";

// Full-screen interstitial ad.
// Rules (user-friendly and in line with Google's guidance on intrusive interstitials):
//   • never on the first page of a visit, only from the 2nd page view in the session
//   • at most once every 24 hours per visitor
//   • closes with ✕, Escape, the backdrop, or "Continue to site"
//   • not shown in the admin or account area
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { useAds } from "./AdsContext";
import AdCreative from "./AdCreative";
import { sendEvent } from "./AdSlot";
import { adIsRenderable, adMatchesPath, inSchedule, type PublicAd } from "@/lib/adsModel";
import { splitLocale, pick } from "@/i18n/config";
import { useLocale } from "@/i18n/client";
import { promoAdMessages } from "@/i18n/messages/promoAd";

const VIEWS_KEY = "tsi-int-views"; // sessionStorage: page views in this visit
const LAST_KEY = "tsi-int-last"; // localStorage: last time one was shown
const MIN_VIEWS = 2;
const COOLDOWN = 24 * 3600_000;
const DELAY = 1200;

const safe = <T,>(fn: () => T, fallback: T): T => {
  try {
    return fn();
  } catch {
    return fallback;
  }
};

export default function InterstitialAd() {
  const ads = useAds();
  const rawPath = usePathname() || "/";
  const { locale: pathLocale, path } = splitLocale(rawPath);
  const ctxLocale = useLocale();
  const locale = pathLocale || ctxLocale;
  const t = pick(promoAdMessages, ctxLocale).interstitial;
  const [ad, setAd] = useState<PublicAd | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastPath = useRef<string | null>(null);

  const candidates = useMemo(() => {
    if (!ads.enabled) return [] as PublicAd[];
    const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
    const device = mobile ? "mobile" : "desktop";
    const now = Date.now();
    return ads.ads.filter(
      (a) =>
        a.placement === "interstitial" &&
        adMatchesPath(a.scope, a.pathPrefix, path) &&
        (!a.locales?.length || a.locales.includes(locale)) &&
        (!a.device || a.device === "all" || a.device === device) &&
        inSchedule(a, now) &&
        adIsRenderable(a) &&
        (a.type !== "adsense" || Boolean(ads.client)),
    );
  }, [ads, path, locale]);

  // Count page views in this visit (once per path change).
  const [views, setViews] = useState(0);
  const decidedFor = useRef<string | null>(null);
  useEffect(() => {
    if (lastPath.current === rawPath) return;
    lastPath.current = rawPath;
    if (path.startsWith("/admin") || path.startsWith("/account")) return setViews(0);
    const v = safe(() => Number(sessionStorage.getItem(VIEWS_KEY) || 0) + 1, 1);
    safe(() => sessionStorage.setItem(VIEWS_KEY, String(v)), undefined);
    setViews(v);
  }, [rawPath, path]);

  // Decide once per page, as soon as the ads have loaded.
  useEffect(() => {
    if (views < MIN_VIEWS || !candidates.length || decidedFor.current === rawPath) return;
    decidedFor.current = rawPath;
    const last = safe(() => Number(localStorage.getItem(LAST_KEY) || 0), 0);
    if (Date.now() - last < COOLDOWN) return;
    const min = Math.min(...candidates.map((a) => a.order ?? 0));
    const top = candidates.filter((a) => (a.order ?? 0) === min);
    const pickAd = top[Math.floor(Math.random() * top.length)];
    const timer = setTimeout(() => {
      // The Android "get the app" banner is up: don't stack a full-screen ad on top.
      if (document.documentElement.dataset.appBanner === "1") return;
      document.documentElement.dataset.interstitial = "1";
      safe(() => localStorage.setItem(LAST_KEY, String(Date.now())), undefined);
      setAd(pickAd);
      sendEvent(pickAd.id, "impression");
    }, DELAY);
    return () => clearTimeout(timer);
  }, [views, candidates, rawPath]);

  const close = useCallback(() => setAd(null), []);
  // Release the "interstitial shown" flag once it's closed.
  useEffect(() => {
    if (!ad) delete document.documentElement.dataset.interstitial;
  }, [ad]);

  // Escape to close, lock page scroll, focus the close button.
  useEffect(() => {
    if (!ad) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [ad, close]);

  // Close when the visitor navigates to another page.
  useEffect(() => {
    setAd((a) => (a ? null : a));
  }, [rawPath]);

  if (!ad) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-label={t.label}>
      <button type="button" aria-label={t.close} onClick={close} className="absolute inset-0 cursor-default bg-slate-950/70 backdrop-blur-sm motion-safe:animate-[tsi-fade_.25s_ease-out]" />
      <div className="relative w-full max-w-xl motion-safe:animate-[tsi-pop_.3s_cubic-bezier(.2,.9,.3,1.2)]">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-white/70">{t.label}</span>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={t.close}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-inset ring-white/25 backdrop-blur transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[75vh] overflow-auto rounded-2xl">
          <AdCreative
            ad={ad}
            client={ads.client}
            compact
            onClick={() => {
              sendEvent(ad.id, "click");
              close();
            }}
          />
        </div>
        <div className="mt-3 text-center">
          <button type="button" onClick={close} className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline">
            {t.continue}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </div>
      <style>{`@keyframes tsi-fade{from{opacity:0}to{opacity:1}}@keyframes tsi-pop{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
