"use client";

// Campaign click calculator. The advertiser picks ad spots, how many ad views they
// want per month, duration and creative; we compute expected clicks from typical
// CTRs per placement. It makes no claim about our own traffic (volume is confirmed
// in the quote, see disclaimer).
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Check, Eye, Gauge, Info, Maximize2, MousePointerClick, PanelBottom, PanelLeft, PanelTop, Percent, RectangleHorizontal } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META, lp } from "@/i18n/config";
import type { EstimatorMessages } from "@/i18n/messages/advertise";
import { GCARD } from "./ui";

type PlacementKey = "top" | "inContent" | "afterResults" | "rails" | "interstitial" | "footer";
type Creative = "image" | "card" | "html";

// Typical CTR ranges (%) per placement.
const PLACEMENTS: { key: PlacementKey; icon: typeof PanelTop; ctr: [number, number] }[] = [
  { key: "top", icon: PanelTop, ctr: [0.25, 0.6] },
  { key: "inContent", icon: RectangleHorizontal, ctr: [0.4, 1.0] },
  { key: "afterResults", icon: Gauge, ctr: [0.6, 1.5] },
  { key: "rails", icon: PanelLeft, ctr: [0.1, 0.3] },
  { key: "interstitial", icon: Maximize2, ctr: [1.5, 4.0] },
  { key: "footer", icon: PanelBottom, ctr: [0.1, 0.25] },
];
const VOLUMES = [10_000, 25_000, 50_000, 100_000, 250_000];
const MONTHS = [1, 3, 6, 12];
const CREATIVE_CTR: Record<Creative, number> = { image: 1, card: 1.15, html: 0.9 };

export default function CampaignEstimator({ t }: { t: EstimatorMessages }) {
  const locale = useLocale();
  const lang = LOCALE_META[locale].htmlLang;
  const nf = useMemo(() => new Intl.NumberFormat(lang), [lang]);
  const nfc = useMemo(() => new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 }), [lang]);
  const nf2 = useMemo(() => new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }), [lang]);

  const [selected, setSelected] = useState<PlacementKey[]>(["inContent", "afterResults", "interstitial"]);
  const toggle = (k: PlacementKey) => setSelected((cur) => (cur.includes(k) ? (cur.length > 1 ? cur.filter((x) => x !== k) : cur) : [...cur, k]));
  const [volume, setVolume] = useState(50_000);
  const [custom, setCustom] = useState("");
  const [months, setMonths] = useState(3);
  const [creative, setCreative] = useState<Creative>("image");

  const views = custom ? Math.min(10_000_000, Math.max(0, Math.round(Number(custom.replace(/[^\d]/g, "")) || 0))) : volume;

  const est = useMemo(() => {
    const m = CREATIVE_CTR[creative];
    const spots = PLACEMENTS.filter((p) => selected.includes(p.key));
    const share = views / spots.length; // views split evenly across the chosen spots
    const rows = spots.map((p) => ({ key: p.key, views: share, low: (share * p.ctr[0] * m) / 100, high: (share * p.ctr[1] * m) / 100 }));
    const low = rows.reduce((a, r) => a + r.low, 0);
    const high = rows.reduce((a, r) => a + r.high, 0);
    return { rows, low, high, ctrLow: views ? (low / views) * 100 : 0, ctrHigh: views ? (high / views) * 100 : 0 };
  }, [selected, views, creative]);

  const monthsLabel = (n: number) => (n === 1 ? t.month1 : t.monthsN.replace("{n}", String(n)));
  const quoteHref = `${lp(locale, "/contact")}?topic=advertising&placement=${selected.join(",")}&months=${months}&views=${views}#contact-form`;
  const pill = (on: boolean) =>
    `rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${on ? "bg-brand-600 text-white shadow-md shadow-brand-600/25" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/10"}`;
  const r = (n: number) => nf.format(Math.round(n));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      {/* Inputs */}
      <div className={`${GCARD} space-y-7 p-5 sm:p-7`}>
        <fieldset>
          <legend className="text-sm font-semibold text-slate-900 dark:text-white">{t.placement}</legend>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.pickSeveral}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {PLACEMENTS.map(({ key, icon: Icon }) => {
              const on = selected.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(key)}
                  className={`flex items-center gap-2.5 rounded-2xl px-3 py-3 text-start text-sm font-semibold ring-1 ring-inset transition-all ${
                    on ? "bg-brand-50 text-brand-800 ring-brand-400 dark:bg-brand-400/10 dark:text-brand-100 dark:ring-brand-400/50" : "text-slate-700 ring-slate-200 hover:bg-slate-50 dark:text-slate-200 dark:ring-white/10 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${on ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-300"}`}>
                    {on ? <Check className="h-4 w-4" aria-hidden="true" /> : <Icon className="h-4 w-4" aria-hidden="true" />}
                  </span>
                  <span className="leading-tight">{t.placementNames[key]}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-slate-900 dark:text-white">{t.volume}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {VOLUMES.map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={!custom && volume === v}
                onClick={() => {
                  setVolume(v);
                  setCustom("");
                }}
                className={pill(!custom && volume === v)}
              >
                <bdi>{nfc.format(v)}</bdi>
              </button>
            ))}
          </div>
          <label className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">{t.custom}</span>
            <input
              type="text"
              inputMode="numeric"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder={nf.format(75_000)}
              className="tabular w-36 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
            />
            <span className="text-sm text-slate-500 dark:text-slate-400">{t.perMonth}</span>
          </label>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-slate-900 dark:text-white">{t.duration}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {MONTHS.map((m) => (
              <button key={m} type="button" aria-pressed={months === m} onClick={() => setMonths(m)} className={pill(months === m)}>
                {monthsLabel(m)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold text-slate-900 dark:text-white">{t.creative}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(["image", "card", "html"] as const).map((c) => (
              <button key={c} type="button" aria-pressed={creative === c} onClick={() => setCreative(c)} className={pill(creative === c)}>
                {t.creativeNames[c]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Results */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800 p-6 text-white shadow-xl shadow-brand-900/25 ring-1 ring-inset ring-white/10 sm:p-8 lg:sticky lg:top-24 lg:self-start">
        <div aria-hidden="true" className="absolute -end-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="relative" aria-live="polite">
          <p className="flex items-center justify-between gap-2 text-sm font-semibold uppercase tracking-wider text-blue-100 [html[lang=ar]_&]:normal-case">
            <span className="flex items-center gap-2"><Calculator className="h-4 w-4" aria-hidden="true" />{t.estimate}</span>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] normal-case tracking-normal">
              {selected.length === 1 ? t.placementNames[selected[0]] : t.package.replace("{n}", String(selected.length))}
            </span>
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/15 p-4 ring-1 ring-inset ring-white/25">
              <p className="flex items-center gap-1.5 text-xs text-blue-100"><Eye className="h-4 w-4" aria-hidden="true" />{t.views}</p>
              <p className="tabular mt-1 text-3xl font-black tracking-tight sm:text-4xl"><bdi>{nfc.format(views)}</bdi></p>
              <p className="text-xs text-blue-100">{t.perMonth}</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4 ring-1 ring-inset ring-white/25">
              <p className="flex items-center gap-1.5 text-xs text-blue-100"><MousePointerClick className="h-4 w-4" aria-hidden="true" />{t.clicksMonth}</p>
              <p className="tabular mt-1 text-3xl font-black tracking-tight sm:text-4xl"><bdi>{r(est.low)}–{r(est.high)}</bdi></p>
              <p className="flex items-center gap-1 text-xs text-blue-100"><Percent className="h-3 w-3" aria-hidden="true" />CTR <bdi>{nf2.format(est.ctrLow)}–{nf2.format(est.ctrHigh)}%</bdi></p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-white p-5 text-slate-900 shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 [html[lang=ar]_&]:normal-case">{t.total.replace("{n}", monthsLabel(months))}</p>
            <div className="mt-2 grid grid-cols-[1.4fr_1fr] gap-4">
              <div>
                <p className="text-xs text-slate-500">{t.totalClicksBig}</p>
                <p className="tabular whitespace-nowrap text-2xl font-black tracking-tight text-brand-700 sm:text-3xl"><bdi>{r(est.low * months)}–{r(est.high * months)}</bdi></p>
              </div>
              <div>
                <p className="text-xs text-slate-500">{t.totalViews}</p>
                <p className="tabular whitespace-nowrap text-2xl font-black tracking-tight sm:text-3xl"><bdi>{nfc.format(views * months)}</bdi></p>
              </div>
            </div>
          </div>

          {est.rows.length > 1 && (
            <div className="mt-4 rounded-2xl bg-white/10 p-4 ring-1 ring-inset ring-white/15">
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-blue-100 [html[lang=ar]_&]:normal-case">{t.breakdown}</p>
              <ul className="space-y-2 text-sm">
                {est.rows.map((row) => (
                  <li key={row.key} className="flex items-center justify-between gap-3">
                    <span className="truncate text-blue-50">{t.placementNames[row.key]}</span>
                    <span className="tabular shrink-0 text-xs text-blue-100">
                      <bdi>{nfc.format(row.views)}</bdi> · <strong className="text-sm text-white"><bdi>{r(row.low)}–{r(row.high)}</bdi></strong> {t.totalClicks}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link href={quoteHref} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition-transform hover:scale-[1.02]">
            {t.cta}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <p className="mt-4 flex gap-2 text-[11px] leading-relaxed text-blue-100/90">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t.disclaimer3}
          </p>
        </div>
      </div>
    </div>
  );
}
