"use client";

// "How does your connection compare?" — the visitor's last speed test (from this
// browser's local history) placed on the guide's speed tiers.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, CircleCheck, CircleMinus, Gauge, Lock, RotateCcw, Timer } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META, lp } from "@/i18n/config";
import type { GuideExtraMessages } from "@/i18n/messages/guideExtra";
import { loadHistory, type HistoryEntry } from "@/components/speedtest/history";
import { TIER_BADGE, USE_MIN_MBPS, tierIndex } from "./tiers";
import IconBubble from "./IconBubble";

// Position of each tier boundary on the 0–1000 Mbps log-ish scale.
const SCALE = [0, 10, 50, 200, 500, 1000];
function pos(mbps: number): number {
  const v = Math.max(0, Math.min(mbps, 1000));
  for (let i = 0; i < SCALE.length - 1; i++) {
    if (v <= SCALE[i + 1]) return ((i + (v - SCALE[i]) / (SCALE[i + 1] - SCALE[i])) / (SCALE.length - 1)) * 100;
  }
  return 100;
}
const BAND = ["bg-rose-400", "bg-amber-400", "bg-brand-500", "bg-emerald-500", "bg-cyan-400"];

export default function YourSpeed({ t, tierLabels, useTitles }: { t: GuideExtraMessages["yourSpeed"]; tierLabels: string[]; useTitles: string[] }) {
  const locale = useLocale();
  const lang = LOCALE_META[locale].htmlLang;
  const nf = useMemo(() => new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }), [lang]);
  const [last, setLast] = useState<HistoryEntry | null | undefined>(undefined);

  useEffect(() => {
    setLast(loadHistory().find((e) => e.download != null || e.upload != null || e.ping != null) || null);
  }, []);

  const testHref = `${lp(locale, "/")}#speed-test`;

  // Before mount: reserve space so the page doesn't jump.
  if (last === undefined) return <div className="min-h-[180px] rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08] p-6" aria-hidden="true" />;

  if (!last || last.download == null) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08] p-6 sm:flex-row sm:items-center sm:p-8">
        <IconBubble icon={Gauge} tone="blue" size="lg" />
        <div className="flex-1">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{t.noTest}</p>
        </div>
        <Link href={testHref} className="btn-primary shrink-0"><Gauge className="h-4 w-4" aria-hidden="true" /> {t.run}</Link>
      </div>
    );
  }

  const d = last.download;
  const tier = tierIndex(d);
  const good = useTitles.filter((_, i) => d >= (USE_MIN_MBPS[i] ?? 0));
  const notIdeal = useTitles.filter((_, i) => d < (USE_MIN_MBPS[i] ?? 0));
  const date = new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }).format(last.t);

  return (
    <div className="rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08] p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t.title}</h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{t.last} · {t.tested.replace("{date}", date)}</p>
        </div>
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset ${TIER_BADGE[tier]}`}>{t.tier}: {tierLabels[tier]}</span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {([
          [t.download, d, "Mbps", ArrowDown],
          [t.upload, last.upload, "Mbps", ArrowUp],
          [t.ping, last.ping, "ms", Timer],
        ] as const).map(([label, v, unit, Icon]) => (
          <div key={label} className="rounded-xl bg-slate-50 p-3 dark:bg-white/[0.04]">
            <p className="flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400"><Icon className="h-3.5 w-3.5" aria-hidden="true" />{label}</p>
            <p className="tabular mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">{v == null ? "–" : nf.format(v)}<span className="ms-1 text-xs font-medium text-slate-400">{unit}</span></p>
          </div>
        ))}
      </div>

      {/* Tier scale with a marker for the result */}
      <div className="mt-6" aria-hidden="true">
        <div className="relative">
          <div className="flex h-2.5 overflow-hidden rounded-full">
            {BAND.map((c) => <div key={c} className={`h-full flex-1 ${c} opacity-80`} />)}
          </div>
          <div className="absolute -top-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-[3px] border-white bg-slate-900 shadow-md dark:border-ink-900 dark:bg-white rtl:translate-x-1/2" style={{ insetInlineStart: `${pos(d)}%` }} />
        </div>
        <div className="mt-2 grid grid-cols-5 text-center text-[10px] font-medium text-slate-500 dark:text-slate-400 sm:text-[11px]">
          {tierLabels.map((l) => <span key={l}>{l}</span>)}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {good.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 [html[lang=ar]_&]:normal-case">{t.goodFor}</p>
            <ul className="mt-2 space-y-1.5">
              {good.map((g) => <li key={g} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CircleCheck className="h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />{g}</li>)}
            </ul>
          </div>
        )}
        {notIdeal.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 [html[lang=ar]_&]:normal-case">{t.notIdeal}</p>
            <ul className="mt-2 space-y-1.5">
              {notIdeal.map((g) => <li key={g} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><CircleMinus className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />{g}</li>)}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/[0.06]">
        <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"><Lock className="h-3.5 w-3.5" aria-hidden="true" />{t.privacy}</p>
        <Link href={testHref} className="btn-secondary px-4 py-2 text-sm"><RotateCcw className="h-4 w-4" aria-hidden="true" /> {t.again}</Link>
      </div>
    </div>
  );
}
