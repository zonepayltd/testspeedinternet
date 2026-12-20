"use client";

// After a speed test: a privacy check that shows the visitor their own public IP, provider and
// location (what every website can see), with the Surfshark VPN offer.
//  - Phones: a bottom sheet (doesn't cover the whole screen). Desktop: a centred card.
//  - Shows a few seconds after the result, at most once per visitor every N hours (admin setting),
//    never on top of the full-screen ad, never for excluded countries. Escape / back / ✕ close it.
//  - Honest: no speed promises (a VPN usually adds a little overhead).
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Eye, Globe2, MapPin, Network, X } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META, pick } from "@/i18n/config";
import { affiliateMessages } from "@/i18n/messages/affiliate";
import { affHref } from "@/lib/affiliate";
import { useAffiliate } from "./useAffiliate";
import { OfferIcon } from "./OfferArt";

const SEEN_KEY = "tsi-aff-pop";
const DELAY = 3500;

export type TestDetail = {
  download?: number | null;
  ip?: string;
  isp?: string;
  city?: string;
  country?: string;
  countryCode?: string;
};

export default function VpnOfferModal() {
  const aff = useAffiliate();
  const locale = useLocale();
  const m = pick(affiliateMessages, locale);
  const [detail, setDetail] = useState<TestDetail | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const ownsFlag = useRef(false);

  const allowed = Boolean(aff?.show && aff.placements.afterTest && aff.offers.vpn);
  const everyMs = (aff?.popupEveryHours ?? 24) * 3600_000;

  useEffect(() => {
    if (!allowed) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onDone = (e: Event) => {
      let last = 0;
      try {
        last = Number(localStorage.getItem(SEEN_KEY) || 0);
      } catch {
        /* ignore */
      }
      if (Date.now() - last < everyMs) return;
      const d = ((e as CustomEvent).detail || {}) as TestDetail;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (document.documentElement.dataset.interstitial === "1") return; // a full-screen ad is up
        try {
          localStorage.setItem(SEEN_KEY, String(Date.now()));
        } catch {
          /* ignore */
        }
        document.documentElement.dataset.interstitial = "1";
        ownsFlag.current = true;
        setDetail(d);
      }, DELAY);
    };
    window.addEventListener("tsi:test-complete", onDone);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("tsi:test-complete", onDone);
    };
  }, [allowed, everyMs]);

  const close = useCallback(() => setDetail(null), []);

  useEffect(() => {
    if (!detail) {
      // Release the "full-screen overlay is up" flag only if this pop-up set it.
      if (ownsFlag.current) {
        ownsFlag.current = false;
        delete document.documentElement.dataset.interstitial;
      }
      return;
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [detail, close]);

  if (!detail) return null;

  let country = detail.country || "";
  if (detail.countryCode) {
    try {
      country = new Intl.DisplayNames([LOCALE_META[locale].htmlLang], { type: "region" }).of(detail.countryCode) || country;
    } catch {
      /* keep the English name */
    }
  }
  const title = country ? m.popup.titleCountry.replace("{country}", country) : m.popup.title;
  const location = [detail.city, country].filter(Boolean).join(", ");
  const rows = [
    detail.ip && { icon: Globe2, label: m.popup.ip, value: detail.ip, mono: true },
    detail.isp && { icon: Network, label: m.popup.isp, value: detail.isp, mono: false },
    location && { icon: MapPin, label: m.popup.location, value: location, mono: false },
  ].filter(Boolean) as { icon: typeof Globe2; label: string; value: string; mono: boolean }[];
  const speed = detail.download && detail.download >= 20 ? Math.round(detail.download) : null;

  return (
    <div className="fixed inset-0 z-[96] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="tsi-vpn-title">
      <button type="button" aria-label={m.popup.close} onClick={close} className="animate-fade-in absolute inset-0 cursor-default bg-slate-950/60 backdrop-blur-[2px]" />
      <div className="animate-fade-in-up relative max-h-[88dvh] w-full overflow-y-auto rounded-t-[1.75rem] bg-white shadow-2xl dark:bg-ink-900 sm:max-w-[460px] sm:rounded-[1.75rem]" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        {/* Header */}
        <div className="relative overflow-hidden bg-[radial-gradient(120%_140%_at_0%_0%,#0f4a55_0%,#0a2a36_50%,#071a22_100%)] px-5 pb-5 pt-4 text-white sm:px-6">
          <span aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-teal-400/20 blur-3xl" />
          <div className="relative flex items-center justify-between">
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-teal-100 ring-1 ring-inset ring-white/15">
              {m.sponsored} · Surfshark
            </span>
            <button ref={closeRef} type="button" onClick={close} aria-label={m.popup.close} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <p className="relative mt-4 flex items-center gap-1.5 text-xs font-semibold text-teal-200">
            <Eye className="h-3.5 w-3.5" aria-hidden="true" /> {m.popup.eyebrow}
          </p>
          <h2 id="tsi-vpn-title" className="relative mt-1 text-balance text-xl font-extrabold leading-snug sm:text-[21px]">
            {title}
          </h2>

          {rows.length > 0 && (
            <dl className="relative mt-4 divide-y divide-white/10 overflow-hidden rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
              {rows.map(({ icon: Icon, label, value, mono }) => (
                <div key={label} className="flex items-center gap-3 px-3.5 py-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-teal-200/80" aria-hidden="true" />
                  <dt className="w-24 shrink-0 text-xs text-slate-300">{label}</dt>
                  <dd className={`min-w-0 flex-1 truncate text-sm font-semibold ${mono ? "font-mono" : ""}`} dir={mono ? "ltr" : undefined}>
                    {value}
                  </dd>
                  <span className="shrink-0 rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold text-amber-200 ring-1 ring-inset ring-amber-300/30">{m.popup.visible}</span>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Offer */}
        <div className="px-5 pb-5 pt-5 sm:px-6">
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 [@media(max-height:820px)]:hidden">{m.popup.text}</p>
          <div className="mt-4 flex items-center gap-3 [@media(max-height:820px)]:mt-0">
            <OfferIcon offer="vpn" className="h-10 w-10" icon="h-5 w-5" />
            <p className="text-base font-extrabold text-slate-900 dark:text-white">Surfshark VPN</p>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-x-4">
            {m.popup.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
          {speed && <p className="mt-3 rounded-xl [@media(max-height:820px)]:hidden bg-slate-50 px-3 py-2 text-xs text-slate-600 dark:bg-white/[0.04] dark:text-slate-300">{m.popup.headroom.replace("{speed}", String(speed))}</p>}

          <a
            href={affHref("vpn", "afterTest")}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={close}
            className="mt-5 flex h-12 w-full items-center justify-center rounded-full bg-teal-500 text-base font-bold text-white shadow-lg shadow-teal-600/30 transition hover:bg-teal-600"
          >
            {m.popup.cta}
          </a>
          <button type="button" onClick={close} className="mt-2 h-10 w-full rounded-full text-sm font-semibold text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/[0.06]">
            {m.popup.later}
          </button>
          <p className="mt-2 text-center text-[11px] leading-snug text-slate-400 dark:text-slate-500">{m.disclosure}</p>
        </div>
      </div>
    </div>
  );
}
