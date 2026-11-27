"use client";

// Download-time tool: pick (or type) a speed and see how long common files take,
// with visual bars — no big table. Pre-filled with the visitor's last test result.
import { useEffect, useMemo, useState } from "react";
import { Clapperboard, Film, Gamepad2, Images, Music } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META } from "@/i18n/config";
import type { GuideExtraMessages } from "@/i18n/messages/guideExtra";
import { loadHistory } from "@/components/speedtest/history";
import IconBubble, { type BubbleTone } from "./IconBubble";

const SIZES_MB = [5, 500, 5_000, 20_000, 100_000];
const ICONS = [Music, Images, Film, Clapperboard, Gamepad2];
const TONES: BubbleTone[] = ["violet", "rose", "blue", "cyan", "green"];
const PRESETS = [10, 50, 100, 500, 1000];

export default function DownloadTimes({ t }: { t: GuideExtraMessages["downloadTime"] }) {
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(LOCALE_META[locale].htmlLang, { maximumFractionDigits: 1 }), [locale]);
  const [speed, setSpeed] = useState("100");
  const [mine, setMine] = useState<number | null>(null);

  useEffect(() => {
    const last = loadHistory().find((e) => e.download != null)?.download;
    if (last) {
      setMine(Math.round(last));
      setSpeed(String(Math.round(last)));
    }
  }, []);

  const mbps = Math.min(100_000, Math.max(0, Number(speed.replace(",", ".")) || 0));
  const fmt = (s: number) => {
    if (!Number.isFinite(s)) return "–";
    if (s < 60) return `${nf.format(Math.max(0.1, Math.round(s * 10) / 10))} ${t.units.s}`;
    if (s < 3600) return `${nf.format(Math.round(s / 6) / 10)} ${t.units.min}`;
    return `${nf.format(Math.round(s / 360) / 10)} ${t.units.h}`;
  };
  // Bar length on a log scale: 1 s → short, 10 h → full.
  const bar = (s: number) => (Number.isFinite(s) ? Math.min(100, Math.max(4, (Math.log10(Math.max(s, 1)) / Math.log10(36_000)) * 100)) : 0);

  const chips = [...(mine && !PRESETS.includes(mine) ? [mine] : []), ...PRESETS];

  return (
    <div className="rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08] p-5 sm:p-7">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.yourSpeed}</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t.yourSpeed}>
            {chips.map((s) => {
              const active = mbps === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(String(s))}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                    active ? "bg-brand-600 text-white shadow-md shadow-brand-600/25" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/10"
                  }`}
                >
                  <bdi>{nf.format(s)} Mbps</bdi>
                  {s === mine && <span className="ms-1.5 text-[11px] opacity-80">★</span>}
                </button>
              );
            })}
          </div>
        </div>
        <label className="flex shrink-0 items-center gap-2">
          <span className="text-sm text-slate-500 dark:text-slate-400">{t.customLabel}</span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={100000}
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            className="tabular w-28 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
          />
        </label>
      </div>

      <ul className="mt-7 space-y-3" aria-live="polite">
        {t.files.map((f, i) => {
          const secs = mbps > 0 ? (SIZES_MB[i] * 8) / mbps : Infinity;
          return (
            <li key={f.name} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-3 pe-4 dark:bg-white/[0.03] sm:p-4">
              <IconBubble icon={ICONS[i] ?? Film} tone={TONES[i]} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {f.name} <span className="ms-1 text-xs font-normal text-slate-400"><bdi>{f.size}</bdi></span>
                  </p>
                  <p className="tabular shrink-0 text-base font-extrabold text-slate-900 dark:text-white"><bdi>{fmt(secs)}</bdi></p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/[0.08]">
                  <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan-400 transition-[width] duration-500 rtl:bg-gradient-to-l" style={{ width: `${bar(secs)}%` }} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
