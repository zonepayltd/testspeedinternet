"use client";

// Live audience section for advertisers: KPIs, daily + monthly charts, countries,
// devices, traffic sources and languages. Aggregated data only (see lib/publicStats).
import { useMemo } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, Eye, Globe2, Layers, Lock, Monitor, Smartphone, Tablet, TrendingDown, TrendingUp, Users } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META, LOCALES } from "@/i18n/config";
import type { AdvertiseMessages } from "@/i18n/messages/advertise";
import IconBubble, { type BubbleTone } from "@/components/guide/IconBubble";
import { GCARD, Glow } from "./ui";
import { usePublicStats } from "./useStats";

const BLUE = "#3b82f6";
const VIOLET = "#8b5cf6";
const AXIS = "#94a3b8";
const SOURCE_COLORS: Record<string, string> = { search: "#3b82f6", direct: "#8b5cf6", social: "#ec4899", referral: "#f59e0b", ai: "#06b6d4" };
const DEVICE_COLORS: Record<string, string> = { desktop: "#3b82f6", mobile: "#10b981", tablet: "#f59e0b" };
const LANG_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

function Delta({ cur, prev, t }: { cur: number; prev: number; t: AdvertiseMessages["stats"] }) {
  if (!prev) {
    return cur ? <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-bold text-brand-700 dark:bg-brand-400/10 dark:text-brand-300">{t.newLabel}</span> : null;
  }
  const pct = ((cur - prev) / prev) * 100;
  const up = pct >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${up ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300"}`} title={t.vsPrev}>
      <Icon className="h-3 w-3" aria-hidden="true" />
      <bdi>{`${up ? "+" : ""}${pct.toFixed(Math.abs(pct) < 10 ? 1 : 0)}%`}</bdi>
    </span>
  );
}

function ShareList({ items }: { items: { label: string; share: number; color: string; icon?: React.ReactNode }[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((it) => (
        <li key={it.label}>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
              {it.icon}
              <span className="truncate">{it.label}</span>
            </span>
            <span className="tabular font-bold text-slate-900 dark:text-white"><bdi>{it.share}%</bdi></span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
            <div className="h-full rounded-full" style={{ width: `${Math.max(1.5, it.share)}%`, background: it.color }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Panel({ title, tone, icon, children, className = "" }: { title: string; tone: BubbleTone; icon: typeof Users; children: React.ReactNode; className?: string }) {
  return (
    <div className={`${GCARD} p-6 ${className}`}>
      <Glow tone={tone} />
      <h3 className="relative flex items-center gap-3 text-base font-bold text-slate-900 dark:text-white">
        <IconBubble icon={icon} tone={tone} size="sm" />
        {title}
      </h3>
      <div className="relative mt-5">{children}</div>
    </div>
  );
}

export default function AudienceStats({ t }: { t: AdvertiseMessages["stats"] }) {
  const locale = useLocale();
  const lang = LOCALE_META[locale].htmlLang;
  const { data, loading, failed } = usePublicStats();
  const nf = useMemo(() => new Intl.NumberFormat(lang), [lang]);
  const compact = useMemo(() => new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 }), [lang]);
  const regions = useMemo(() => {
    try {
      return new Intl.DisplayNames([lang], { type: "region" });
    } catch {
      return null;
    }
  }, [lang]);
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", timeZone: "UTC" }), [lang]);
  const monthFmt = useMemo(() => new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" }), [lang]);
  const longDate = useMemo(() => new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }), [lang]);

  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" aria-busy="true" aria-label={t.loading}>
        {Array.from({ length: 5 }, (_, i) => <div key={i} className={`${GCARD} h-32 animate-pulse`} />)}
        <div className={`${GCARD} h-80 animate-pulse sm:col-span-2 lg:col-span-5`} />
      </div>
    );
  }
  if (failed || !data) {
    return <p className="rounded-2xl bg-amber-50 p-5 text-center text-sm text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">{t.error}</p>;
  }

  const kpis: { label: string; cur: number; prev: number; icon: typeof Users; tone: BubbleTone; decimals?: boolean }[] = [
    { label: t.kpi.visitors, cur: data.last30.visitors, prev: data.prev30.visitors, icon: Users, tone: "blue" },
    { label: t.kpi.pageViews, cur: data.last30.pageViews, prev: data.prev30.pageViews, icon: Eye, tone: "violet" },
    { label: t.kpi.speedTests, cur: data.last30.speedTests, prev: data.prev30.speedTests, icon: Activity, tone: "amber" },
    { label: t.kpi.countries, cur: data.last30.countries, prev: data.prev30.countries, icon: Globe2, tone: "green" },
    { label: t.kpi.pagesPerVisitor, cur: data.last30.pagesPerVisitor, prev: data.prev30.pagesPerVisitor, icon: Layers, tone: "cyan", decimals: true },
  ];
  // Start the chart on the first day we have data (no flat line before tracking began).
  const since = data.allTime.since || "";
  const daily = data.daily.filter((d) => !since || d.date >= since).map((d) => ({ ...d, label: dayFmt.format(new Date(d.date + "T00:00:00Z")) }));
  const monthly = data.monthly.map((m) => ({ ...m, label: monthFmt.format(new Date(m.month + "-01T00:00:00Z")) }));
  const countryName = (code: string, fallback: string) => (code === "OTHER" ? t.other : regions?.of(code) || fallback);
  const tooltipStyle = { borderRadius: 12, border: "1px solid rgba(148,163,184,0.25)", boxShadow: "0 12px 32px -12px rgba(15,23,42,0.3)", fontSize: 12 };
  const devIcon = { desktop: <Monitor className="h-4 w-4 text-slate-400" />, mobile: <Smartphone className="h-4 w-4 text-slate-400" />, tablet: <Tablet className="h-4 w-4 text-slate-400" /> } as Record<string, React.ReactNode>;

  return (
    <div className="space-y-5">
      {data.allTime.since && (
        <p className="text-center text-sm text-slate-500 dark:text-slate-400">{t.collecting.replace("{date}", longDate.format(new Date(data.allTime.since + "T00:00:00Z")))}</p>
      )}

      {/* KPIs */}
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {kpis.map(({ label, cur, prev, icon, tone, decimals }, i) => (
          <li key={label} className={`${GCARD} p-5 ${i === 4 ? "col-span-2 lg:col-span-1" : ""}`}>
            <Glow tone={tone} />
            <div className="relative flex items-start justify-between gap-2">
              <IconBubble icon={icon} tone={tone} size="sm" />
              <Delta cur={cur} prev={prev} t={t} />
            </div>
            <p className="tabular relative mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{decimals ? cur.toLocaleString(lang, { maximumFractionDigits: 1 }) : nf.format(cur)}</p>
            <p className="relative mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
          </li>
        ))}
      </ul>

      {/* Daily + monthly */}
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className={`${GCARD} p-5 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{t.daily}</h3>
            <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: BLUE }} />{t.visitors}</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: VIOLET }} />{t.pageViews}</span>
            </div>
          </div>
          <div className="mt-5 h-64" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={daily} margin={{ top: 5, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="adv-v" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={BLUE} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={BLUE} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="adv-p" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={VIOLET} stopOpacity={0.25} />
                    <stop offset="100%" stopColor={VIOLET} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={24} />
                <YAxis tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => compact.format(v)} width={44} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number, name: string) => [nf.format(v), name === "visitors" ? t.visitors : t.pageViews]} />
                <Area type="monotone" dataKey="pageViews" stroke={VIOLET} strokeWidth={2} fill="url(#adv-p)"  isAnimationActive={false}/>
                <Area type="monotone" dataKey="visitors" stroke={BLUE} strokeWidth={2.5} fill="url(#adv-v)"  isAnimationActive={false}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`${GCARD} p-5 sm:p-6`}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{t.monthly}</h3>
          <div className="mt-5 h-64" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ top: 5, right: 8, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="adv-bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor={BLUE} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: AXIS, fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => compact.format(v)} width={44} />
                <Tooltip cursor={{ fill: "rgba(148,163,184,0.12)" }} contentStyle={tooltipStyle} formatter={(v: number) => [nf.format(v), t.visitors]} />
                <Bar dataKey="visitors" fill="url(#adv-bar)" radius={[8, 8, 0, 0]} maxBarSize={56}  isAnimationActive={false}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Countries + breakdowns */}
      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <Panel title={t.countries} tone="green" icon={Globe2}>
          <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {data.topCountries.map((c) => (
              <li key={c.code}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex min-w-0 items-center gap-2.5 font-medium text-slate-700 dark:text-slate-200">
                    {c.code === "OTHER" ? (
                      <Globe2 className="h-4 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`https://flagcdn.com/${c.code.toLowerCase()}.svg`} alt="" width={20} height={15} loading="lazy" className="h-[15px] w-5 shrink-0 rounded-[3px] object-cover ring-1 ring-slate-900/10" />
                    )}
                    <span className="truncate">{countryName(c.code, c.name)}</span>
                  </span>
                  <span className="tabular shrink-0 font-bold text-slate-900 dark:text-white"><bdi>{c.share}%</bdi></span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 rtl:bg-gradient-to-l" style={{ width: `${Math.max(1.5, c.share)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="grid gap-5">
          <Panel title={t.devices} tone="blue" icon={Monitor}>
            <div className="flex items-center gap-6">
              <div className="h-28 w-28 shrink-0" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.devices} dataKey="value" nameKey="key" innerRadius="62%" outerRadius="100%" paddingAngle={2} stroke="none" isAnimationActive={false}>
                      {data.devices.map((d) => <Cell key={d.key} fill={DEVICE_COLORS[d.key] || AXIS} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="min-w-0 flex-1">
                <ShareList items={data.devices.map((d) => ({ label: t.deviceNames[d.key as keyof typeof t.deviceNames] || d.key, share: d.share, color: DEVICE_COLORS[d.key] || AXIS, icon: devIcon[d.key] }))} />
              </div>
            </div>
          </Panel>
          <Panel title={t.sources} tone="violet" icon={TrendingUp}>
            <ShareList items={data.sources.map((s) => ({ label: t.sourceNames[s.key as keyof typeof t.sourceNames] || s.key, share: s.share, color: SOURCE_COLORS[s.key] || AXIS }))} />
          </Panel>
        </div>
      </div>

      <Panel title={t.languages} tone="amber" icon={Globe2}>
        <ul className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {data.languages.map((l) => {
            const loc = LOCALES.find((x) => x === l.key);
            const idx = LOCALES.indexOf(loc || "en");
            return (
              <li key={l.key}>
                <ShareList items={[{ label: loc ? LOCALE_META[loc].name : l.key, share: l.share, color: LANG_COLORS[idx % LANG_COLORS.length] }]} />
              </li>
            );
          })}
        </ul>
      </Panel>

      <p className="flex items-center justify-center gap-2 text-center text-sm text-slate-500 dark:text-slate-400">
        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
        {t.privacy}
      </p>
    </div>
  );
}
