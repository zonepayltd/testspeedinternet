// Illustration of a page with every ad placement highlighted (pure divs).
import type { AdvertiseMessages } from "@/i18n/messages/advertise";

type P = AdvertiseMessages["placements"];

const TONE = {
  top: "from-brand-500 to-indigo-500",
  afterResults: "from-emerald-400 to-teal-500",
  inContent: "from-violet-500 to-fuchsia-500",
  rails: "from-amber-400 to-orange-500",
  inArticle: "from-cyan-400 to-sky-500",
  footer: "from-rose-400 to-pink-500",
  interstitial: "from-slate-700 to-slate-900",
} as const;
type Key = keyof typeof TONE;
const ORDER: Key[] = ["top", "afterResults", "inContent", "rails", "inArticle", "footer", "interstitial"];

function Slot({ k, n, className = "", vertical = false }: { k: Key; n: number; className?: string; vertical?: boolean }) {
  return (
    <div className={`flex items-center justify-center rounded-lg bg-gradient-to-br ${TONE[k]} text-white shadow-md ${className}`}>
      <span className={`flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-xs font-black ring-1 ring-white/40 ${vertical ? "" : ""}`}>{n}</span>
    </div>
  );
}

const Line = ({ w }: { w: string }) => <div className={`h-2 rounded-full bg-slate-200 dark:bg-white/10 ${w}`} />;

export default function PlacementsMock({ t }: { t: P }) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      {/* Mock browser */}
      <div aria-hidden="true" className="relative overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/[0.07] dark:bg-ink-900 dark:ring-white/10">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-3 dark:border-white/[0.06] dark:bg-white/[0.03]">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="ms-3 h-5 flex-1 rounded-md bg-white ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10" />
        </div>
        <div className="flex gap-3 p-4 sm:p-5">
          <Slot k="rails" n={4} vertical className="hidden w-10 self-stretch sm:flex" />
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-3 w-20 rounded-full bg-brand-500/70" />
              <div className="flex gap-2"><Line w="w-8" /><Line w="w-8" /><Line w="w-8" /></div>
            </div>
            <Slot k="top" n={1} className="h-10" />
            <div className="rounded-xl bg-gradient-to-br from-brand-50 to-cyan-50 p-4 text-center dark:from-brand-500/10 dark:to-cyan-500/10">
              <div className="mx-auto h-16 w-28 rounded-t-full border-[6px] border-b-0 border-brand-400/70" />
              <div className="mx-auto mt-2 h-2.5 w-24 rounded-full bg-brand-500/60" />
            </div>
            <Slot k="afterResults" n={2} className="h-9" />
            <div className="space-y-2"><Line w="w-11/12" /><Line w="w-4/5" /><Line w="w-3/4" /></div>
            <div className="grid grid-cols-[1fr_auto] items-center gap-3">
              <div className="space-y-2"><Line w="w-full" /><Line w="w-5/6" /><Line w="w-2/3" /><Line w="w-4/5" /></div>
              <Slot k="inContent" n={3} className="h-20 w-24" />
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03]">
              <div className="space-y-2"><Line w="w-3/4" /><Line w="w-11/12" /></div>
              <Slot k="inArticle" n={5} className="mt-3 h-9" />
            </div>
            <Slot k="footer" n={6} className="h-9" />
            <div className="h-6 rounded-lg bg-slate-800/90 dark:bg-white/10" />
          </div>
          <Slot k="rails" n={4} vertical className="hidden w-10 self-stretch sm:flex" />
        </div>
        {/* Interstitial: full-screen card over a dimmed page */}
        <div className="absolute bottom-6 end-6 w-[44%] max-w-[220px] rounded-2xl bg-slate-900/90 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur-sm">
          <div className="flex items-center justify-between px-1 pb-1.5">
            <span className="h-1.5 w-10 rounded-full bg-white/30" />
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20 text-[9px] font-bold text-white">×</span>
          </div>
          <div className="flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 via-indigo-500 to-violet-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25 text-xs font-black text-white ring-1 ring-white/40">7</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <ol className="space-y-3">
        {ORDER.map((k, i) => {
          const it = t.items[k];
          return (
            <li key={k} className="flex gap-4 rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-18px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08]">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${TONE[k]} text-sm font-black text-white shadow-md`}>{i + 1}</span>
              <div className="min-w-0">
                <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-bold text-slate-900 dark:text-white">{it.name}</span>
                  <span className="tabular text-xs font-semibold text-brand-600 dark:text-brand-400"><bdi>{it.size}</bdi></span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{it.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
