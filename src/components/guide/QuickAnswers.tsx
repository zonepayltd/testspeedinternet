"use client";

// "Is X Mbps good?" quick answers for the speed guide: an instant checker plus
// direct answers for the most searched speeds (also used as FAQ structured data).
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleHelp, Gauge } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META } from "@/i18n/config";
import type { GuideQuickMessages } from "@/i18n/messages/guideQuick";
import { tierIndex, TIER_BADGE } from "./tiers";

const CARD =
  "rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08]";

/** The answer for the closest listed speed at or below `mbps`. */
function answerFor(speeds: GuideQuickMessages["speeds"], mbps: number) {
  let pick = speeds[0];
  for (const s of speeds) if (s.mbps <= mbps) pick = s;
  return pick;
}

export default function QuickAnswers({ t, tierLabels, testHref }: { t: GuideQuickMessages; tierLabels: string[]; testHref: string }) {
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(LOCALE_META[locale].htmlLang), [locale]);
  const [value, setValue] = useState("100");
  const n = Number(value.replace(",", "."));
  const valid = Number.isFinite(n) && n > 0;
  const tier = valid ? tierIndex(n) : 0;
  const ans = valid ? answerFor(t.speeds, n) : null;
  const q = (mbps: number) => t.question.replace("{n}", nf.format(mbps));

  return (
    <div className="space-y-8">
      {/* Instant checker */}
      <div className={`${CARD} relative overflow-hidden p-5 sm:p-7`}>
        <span aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-44 w-44 rounded-full bg-brand-400/20 blur-3xl" />
        <form
          className="relative flex flex-col gap-3 sm:flex-row sm:items-end"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="flex-1">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{t.inputLabel}</span>
            <div className="mt-2 flex items-center rounded-2xl bg-slate-50 ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-brand-500 dark:bg-white/[0.04] dark:ring-white/10">
              <Gauge className="ms-4 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full bg-transparent px-3 py-3 text-lg font-bold tabular text-slate-900 outline-none dark:text-white"
              />
              <span className="me-4 text-sm font-semibold text-slate-500">Mbps</span>
            </div>
          </label>
          <div className="flex flex-wrap gap-2 sm:pb-1">
            {[25, 50, 100, 300].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setValue(String(s))}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold ring-1 transition-colors ${
                  n === s
                    ? "bg-brand-600 text-white ring-brand-600"
                    : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50 dark:bg-white/[0.04] dark:text-slate-200 dark:ring-white/10"
                }`}
              >
                {nf.format(s)}
              </button>
            ))}
          </div>
        </form>

        {ans && (
          <div className="relative mt-6 rounded-2xl bg-slate-50 p-5 dark:bg-white/[0.03]" aria-live="polite">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-lg font-extrabold text-slate-900 dark:text-white">{q(n)}</p>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ring-1 ${TIER_BADGE[tier]}`}>
                {t.verdict}: {tierLabels[tier]}
              </span>
            </div>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{ans.a}</p>
            <Link href={testHref} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300">
              {t.testCta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {/* Direct answers for common speeds */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.speeds.map((s) => {
          const ti = tierIndex(s.mbps);
          return (
            <article key={s.mbps} className={`${CARD} p-5`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-bold text-slate-900 dark:text-white">{q(s.mbps)}</h3>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ring-1 ${TIER_BADGE[ti]}`}>{tierLabels[ti]}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.a}</p>
            </article>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {t.more.map((m) => (
          <article key={m.q} className={`${CARD} flex gap-4 p-5`}>
            <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white">{m.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{m.a}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
