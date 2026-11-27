"use client";

// "How much speed do I need?" calculator for the speed guide.
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Calculator, CheckCircle2, Cloud, Download, Gamepad2, Gauge, Minus, Monitor, Plus, RotateCcw, Smartphone, TriangleAlert, Tv, Users, Video } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META, lp } from "@/i18n/config";
import type { GuideExtraMessages } from "@/i18n/messages/guideExtra";
import { loadHistory } from "@/components/speedtest/history";
import { tierIndex, TIER_TEXT } from "./tiers";
import IconBubble, { type BubbleTone } from "./IconBubble";

type Key = keyof GuideExtraMessages["calc"]["items"];
const KEYS: Key[] = ["uhd", "hd", "calls", "gamers", "wfh", "devices"];
const ICONS = { uhd: Tv, hd: Monitor, calls: Video, gamers: Gamepad2, wfh: Users, devices: Smartphone } as const;
const TONES: Record<Key, BubbleTone> = { uhd: "rose", hd: "blue", calls: "violet", gamers: "green", wfh: "amber", devices: "cyan" };
// Mbps per simultaneous activity [download, upload].
const RATE: Record<Key, [number, number]> = { uhd: [25, 0.5], hd: [8, 0.5], calls: [4, 3], gamers: [5, 1], wfh: [10, 5], devices: [1, 0.2] };
const MAX: Record<Key, number> = { uhd: 10, hd: 10, calls: 10, gamers: 8, wfh: 8, devices: 40 };
const DEFAULTS: Record<Key, number> = { uhd: 0, hd: 1, calls: 1, gamers: 0, wfh: 0, devices: 4 };
const DOWN_PLANS = [10, 25, 50, 100, 200, 300, 500, 1000, 2000];
const UP_PLANS = [3, 5, 10, 20, 50, 100, 200, 500];
const roundUp = (v: number, plans: number[]) => plans.find((p) => p >= v) ?? plans[plans.length - 1];

export function recommend(counts: Record<Key, number>, downloads: boolean, backups: boolean) {
  let down = downloads ? 50 : 0;
  let up = backups ? 20 : 0;
  for (const k of KEYS) {
    down += counts[k] * RATE[k][0];
    up += counts[k] * RATE[k][1];
  }
  return { down: roundUp(Math.max(down * 1.25, 1), DOWN_PLANS), up: roundUp(Math.max(up * 1.25, 1), UP_PLANS) };
}

export default function SpeedCalculator({ t, tierLabels }: { t: GuideExtraMessages["calc"]; tierLabels: string[] }) {
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(LOCALE_META[locale].htmlLang), [locale]);
  const [counts, setCounts] = useState<Record<Key, number>>(DEFAULTS);
  const [downloads, setDownloads] = useState(false);
  const [backups, setBackups] = useState(false);
  const [last, setLast] = useState<number | null>(null);

  useEffect(() => {
    const h = loadHistory().find((e) => e.download != null);
    setLast(h?.download ?? null);
  }, []);

  const { down, up } = recommend(counts, downloads, backups);
  const tier = tierIndex(down);
  const set = (k: Key, d: number) => setCounts((c) => ({ ...c, [k]: Math.min(MAX[k], Math.max(0, c[k] + d)) }));

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      {/* Inputs */}
      <div className="rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08] p-5 sm:p-6">
        <ul className="divide-y divide-slate-100 dark:divide-white/[0.06]">
          {KEYS.map((k) => {
            const Icon = ICONS[k];
            const item = t.items[k];
            return (
              <li key={k} className="flex items-center gap-3 py-3 first:pt-0">
                <IconBubble icon={Icon} tone={TONES[k]} size="sm" />
                <div className="min-w-0 flex-1">
                  <p id={`calc-${k}`} className="text-sm font-semibold text-slate-900 dark:text-white">{item.label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.hint}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5" role="group" aria-labelledby={`calc-${k}`}>
                  <button type="button" onClick={() => set(k, -1)} disabled={counts[k] === 0} aria-label={`${t.decrease}: ${item.label}`} className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06]">
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <output aria-live="polite" className="tabular w-8 text-center text-base font-bold text-slate-900 dark:text-white">{nf.format(counts[k])}</output>
                  <button type="button" onClick={() => set(k, 1)} disabled={counts[k] >= MAX[k]} aria-label={`${t.increase}: ${item.label}`} className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.06]">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {([
            ["downloads", downloads, setDownloads, Download],
            ["backups", backups, setBackups, Cloud],
          ] as const).map(([k, on, setOn, Icon]) => (
            <label key={k} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm transition-colors ${on ? "border-brand-300 bg-brand-50 text-brand-800 dark:border-brand-400/40 dark:bg-brand-400/10 dark:text-brand-100" : "border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/[0.04]"}`}>
              <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
              <Icon className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
              <span>{t.toggles[k]}</span>
            </label>
          ))}
        </div>
        <button type="button" onClick={() => { setCounts(DEFAULTS); setDownloads(false); setBackups(false); }} className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> {t.reset}
        </button>
      </div>

      {/* Result */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800 p-6 text-white shadow-xl shadow-brand-900/20 ring-1 ring-inset ring-white/10 sm:p-7 lg:sticky lg:top-24 lg:self-start">
        <div aria-hidden="true" className="absolute -end-16 -top-16 h-56 w-56 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="relative">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-blue-100 [html[lang=ar]_&]:normal-case [html[lang=ar]_&]:tracking-normal">
            <Calculator className="h-4 w-4" aria-hidden="true" /> {t.result}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3" aria-live="polite">
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-inset ring-white/15">
              <p className="flex items-center gap-1.5 text-xs text-blue-100"><ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />{t.download}</p>
              <p className="tabular mt-1 text-3xl font-extrabold sm:text-4xl">{nf.format(down)}<span className="ms-1 text-sm font-medium text-blue-100">Mbps</span></p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-inset ring-white/15">
              <p className="flex items-center gap-1.5 text-xs text-blue-100"><ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />{t.upload}</p>
              <p className="tabular mt-1 text-3xl font-extrabold sm:text-4xl">{nf.format(up)}<span className="ms-1 text-sm font-medium text-blue-100">Mbps</span></p>
            </div>
          </div>
          <p className="mt-4 text-sm">
            <span className="text-blue-100">{t.tier}: </span>
            <span className={`ms-1 inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ring-inset ${TIER_TEXT[tier]}`}>{tierLabels[tier]}</span>
          </p>
          <p className="mt-3 text-xs leading-relaxed text-blue-100/90">{t.headroom}</p>

          {last != null && (
            <div className={`mt-5 flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm ${last >= down ? "bg-emerald-400/15 text-emerald-50" : "bg-amber-400/15 text-amber-50"}`}>
              {last >= down ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> : <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>
                {t.yourLast.replace("{speed}", nf.format(Math.round(last)))} · {last >= down ? t.enough : t.short.replace("{gap}", nf.format(Math.ceil(down - last)))}
              </span>
            </div>
          )}

          <Link href={`${lp(locale, "/")}#speed-test`} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-700 shadow-lg transition-transform hover:scale-[1.02]">
            <Gauge className="h-4 w-4" aria-hidden="true" /> {t.check}
          </Link>
        </div>
      </div>
    </div>
  );
}
