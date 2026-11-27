import Link from "next/link";
import { ArrowDown, ArrowUp, Calendar, CheckCircle2, Clock, Gauge, ShieldCheck, Timer, Wifi } from "lucide-react";
import HeroMap from "./HeroMap";

// Hero for the speed guide: world map with glowing fiber cables behind, text on
// one side and a glass "good speed for most homes" card on the other.
type Props = {
  eyebrow: string;
  titleLead: string;
  titleHighlight: string;
  intro: string;
  cta: string;
  ctaHref: string;
  secondary: string;
  updated: string;
  updatedIso: string;
  readTime: string;
  reviewed: string;
  /** e.g. "Good for most homes: 25–100 Mbps" */
  cardTitle: string;
  labels: { download: string; upload: string; ping: string };
  units: { mbps: string; ms: string };
  /** Activities a good connection handles (already translated). */
  goodFor: string[];
};

export default function GuideHero(p: Props) {
  const metrics = [
    { label: p.labels.download, value: "25–100", unit: p.units.mbps, icon: ArrowDown, bar: "w-[72%]", grad: "from-brand-500 to-cyan-400" },
    { label: p.labels.upload, value: "5–20", unit: p.units.mbps, icon: ArrowUp, bar: "w-[45%]", grad: "from-violet-500 to-fuchsia-400" },
    { label: p.labels.ping, value: "< 50", unit: p.units.ms, icon: Timer, bar: "w-[85%]", grad: "from-emerald-400 to-teal-500" },
  ];
  return (
    <section className="relative isolate overflow-hidden">
      <HeroMap />

      <div className="container grid max-w-6xl items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div className="text-center lg:text-start">
          <span className="eyebrow">
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            {p.eyebrow}
          </span>
          <h1 className="h-display mt-5 text-balance">
            {p.titleLead} <span className="text-gradient">{p.titleHighlight}</span>
          </h1>
          <p className="lead mx-auto mt-5 max-w-xl text-pretty lg:mx-0">{p.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link href={p.ctaHref} className="btn-primary px-6 py-3 shadow-lg shadow-brand-600/25">
              <Gauge className="h-4 w-4" aria-hidden="true" />
              {p.cta}
            </Link>
            <a href="#speed-table" className="btn-secondary px-6 py-3">
              {p.secondary}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[13px] text-slate-600 dark:text-slate-400 lg:justify-start">
            <li className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-brand-500" aria-hidden="true" /><time dateTime={p.updatedIso}>{p.updated}</time></li>
            <li className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-brand-500" aria-hidden="true" />{p.readTime}</li>
            <li className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" />{p.reviewed}</li>
          </ul>
        </div>

        {/* Glass card floating over the map */}
        <div className="relative mx-auto w-full max-w-md lg:me-0">
          <div className="relative rounded-[1.75rem] border border-white/80 bg-white/60 p-6 shadow-2xl shadow-brand-900/15 backdrop-blur-md dark:border-white/10 dark:bg-ink-900/55 dark:shadow-black/50 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 text-white shadow-lg shadow-brand-600/30">
                <Wifi className="h-5 w-5" aria-hidden="true" />
                <span className="absolute -end-0.5 -top-0.5 flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500 dark:border-ink-900" />
                </span>
              </span>
              <p className="text-[15px] font-bold leading-snug text-slate-900 dark:text-white">{p.cardTitle}</p>
            </div>

            <ul className="mt-6 space-y-4">
              {metrics.map(({ label, value, unit, icon: Icon, bar, grad }) => (
                <li key={label}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                    </span>
                    <span className="tabular text-lg font-extrabold text-slate-900 dark:text-white">
                      <bdi>{value}</bdi> <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{unit}</span>
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200/70 dark:bg-white/[0.08]">
                    <div className={`h-full rounded-full bg-gradient-to-r ${grad} ${bar} rtl:bg-gradient-to-l`} />
                  </div>
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/70 pt-5 dark:border-white/[0.08]">
              {p.goodFor.map((g) => (
                <li key={g} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
