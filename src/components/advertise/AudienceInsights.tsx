"use client";

// Deeper, still fully aggregated audience insights for advertisers:
// hour/weekday traffic, new vs returning, engagement, content sections,
// speed-test insights and desktop/mobile split per country.
import { useMemo } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowDown, ArrowUp, CalendarDays, Clock, Gauge, LayoutGrid, MonitorSmartphone, Repeat, Timer, Zap } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META } from "@/i18n/config";
import type { InsightsMessages } from "@/i18n/messages/advertise";
import IconBubble, { type BubbleTone } from "@/components/guide/IconBubble";
import { GCARD, Glow } from "./ui";
import { usePublicStats } from "./useStats";

const AXIS = "#94a3b8";
const SECTION_COLORS: Record<string, string> = { home: "#3b82f6", guide: "#8b5cf6", tools: "#06b6d4", ip: "#10b981", blog: "#f59e0b", providers: "#ec4899", other: "#94a3b8" };
const tooltipStyle = { borderRadius: 12, border: "1px solid rgba(148,163,184,0.25)", boxShadow: "0 12px 32px -12px rgba(15,23,42,0.3)", fontSize: 12 };

function Panel({ title, tone, icon, children, className = "" }: { title: string; tone: BubbleTone; icon: typeof Clock; children: React.ReactNode; className?: string }) {
  return (
    <div className={`${GCARD} p-5 sm:p-6 ${className}`}>
      <Glow tone={tone} />
      <h3 className="relative flex items-center gap-3 text-base font-bold text-slate-900 dark:text-white">
        <IconBubble icon={icon} tone={tone} size="sm" />
        {title}
      </h3>
      <div className="relative mt-5">{children}</div>
    </div>
  );
}

export default function AudienceInsights({ t }: { t: InsightsMessages }) {
  const locale = useLocale();
  const lang = LOCALE_META[locale].htmlLang;
  const { data } = usePublicStats();
  const nf = useMemo(() => new Intl.NumberFormat(lang), [lang]);
  const nf1 = useMemo(() => new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }), [lang]);
  const compact = useMemo(() => new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 }), [lang]);
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(lang, { day: "numeric", month: "short", timeZone: "UTC" }), [lang]);
  const regions = useMemo(() => {
    try {
      return new Intl.DisplayNames([lang], { type: "region" });
    } catch {
      return null;
    }
  }, [lang]);

  if (!data || !data.hasData || data.version < 2) return null;

  const hours = data.hours.map((v, h) => ({ h: `${String(h).padStart(2, "0")}h`, v }));
  const peakHour = data.hours.indexOf(Math.max(...data.hours));
  const weekdays = data.weekdays.map((v, i) => ({ d: t.weekdayNames[i], v }));
  const since = data.allTime.since || "";
  const testsDaily = data.speed.daily.filter((d) => !since || d.date >= since).map((d) => ({ ...d, label: dayFmt.format(new Date(d.date + "T00:00:00Z")) }));
  const cName = (code: string, fallback: string) => regions?.of(code) || fallback;
  const NR = { new: "#3b82f6", returning: "#10b981" } as Record<string, string>;

  const eng: { label: string; value: string; tone: BubbleTone; icon: typeof Clock }[] = [
    { label: t.eng.ppv, value: nf1.format(data.engagement.pagesPerVisitor), tone: "blue", icon: LayoutGrid },
    { label: t.eng.testers, value: `${nf1.format(data.engagement.testerShare)}%`, tone: "amber", icon: Gauge },
    { label: t.eng.multi, value: `${nf1.format(data.engagement.multiPageDayShare)}%`, tone: "violet", icon: Repeat },
    { label: t.eng.large, value: `${nf1.format(data.engagement.largeScreenShare)}%`, tone: "cyan", icon: MonitorSmartphone },
  ];

  return (
    <div className="mt-5 space-y-5">
      {/* Hours + weekdays */}
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Panel title={t.hours} tone="blue" icon={Clock}>
          <div className="h-52" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hours} margin={{ top: 5, right: 4, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis dataKey="h" tick={{ fill: AXIS, fontSize: 10 }} tickLine={false} axisLine={false} interval={2} />
                <YAxis tick={{ fill: AXIS, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => compact.format(v)} width={40} />
                <Tooltip cursor={{ fill: "rgba(148,163,184,0.12)" }} contentStyle={tooltipStyle} formatter={(v: number) => [nf.format(v), t.pageViews]} />
                <Bar dataKey="v" radius={[5, 5, 0, 0]} maxBarSize={18} isAnimationActive={false}>
                  {hours.map((h, i) => (
                    <Cell key={h.h} fill={i === peakHour ? "#8b5cf6" : "#3b82f6"} fillOpacity={i === peakHour ? 1 : 0.75} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title={t.weekdays} tone="violet" icon={CalendarDays}>
          <div className="h-52" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekdays} margin={{ top: 5, right: 4, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="ins-wd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis dataKey="d" tick={{ fill: AXIS, fontSize: 10 }} tickLine={false} axisLine={false} interval={0} />
                <YAxis tick={{ fill: AXIS, fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => compact.format(v)} width={40} />
                <Tooltip cursor={{ fill: "rgba(148,163,184,0.12)" }} contentStyle={tooltipStyle} formatter={(v: number) => [nf.format(v), t.pageViews]} />
                <Bar dataKey="v" fill="url(#ins-wd)" radius={[6, 6, 0, 0]} maxBarSize={36}  isAnimationActive={false}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      {/* Engagement KPIs */}
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {eng.map((e) => (
          <li key={e.label} className={`${GCARD} p-5`}>
            <Glow tone={e.tone} />
            <span className="relative"><IconBubble icon={e.icon} tone={e.tone} size="sm" /></span>
            <p className="tabular relative mt-4 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl"><bdi>{e.value}</bdi></p>
            <p className="relative mt-1 text-sm text-slate-500 dark:text-slate-400">{e.label}</p>
          </li>
        ))}
      </ul>

      {/* New vs returning + sections */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        {data.newReturning.length > 0 && (
          <Panel title={t.newReturning} tone="green" icon={Repeat}>
            <div className="flex items-center gap-6">
              <div className="h-32 w-32 shrink-0" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.newReturning} dataKey="value" nameKey="key" innerRadius="62%" outerRadius="100%" paddingAngle={2} stroke="none" isAnimationActive={false}>
                      {data.newReturning.map((d) => <Cell key={d.key} fill={NR[d.key] || AXIS} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="min-w-0 flex-1 space-y-4">
                {data.newReturning.map((d) => (
                  <li key={d.key}>
                    <p className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: NR[d.key] }} />
                      {t.nrNames[d.key as keyof typeof t.nrNames] || d.key}
                    </p>
                    <p className="tabular mt-0.5 text-2xl font-extrabold text-slate-900 dark:text-white"><bdi>{nf1.format(d.share)}%</bdi></p>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        )}
        <Panel title={t.sections} tone="blue" icon={LayoutGrid} className={data.newReturning.length ? "" : "lg:col-span-2"}>
          <ul className="space-y-3">
            {data.sections.map((s) => (
              <li key={s.key} className="grid grid-cols-[minmax(0,9rem)_1fr_3.5rem] items-center gap-3 text-sm">
                <span className="truncate font-medium text-slate-700 dark:text-slate-200">{t.sectionNames[s.key as keyof typeof t.sectionNames] || s.key}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
                  <span className="block h-full rounded-full" style={{ width: `${Math.max(1.5, s.share)}%`, background: SECTION_COLORS[s.key] || AXIS }} />
                </span>
                <span className="tabular text-end font-bold text-slate-900 dark:text-white"><bdi>{nf1.format(s.share)}%</bdi></span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Speed insights */}
      {data.speed.avgDownload > 0 && (
        <div className={`${GCARD} p-5 sm:p-7`}>
          <Glow tone="amber" />
          <h3 className="relative flex items-center gap-3 text-lg font-bold text-slate-900 dark:text-white">
            <IconBubble icon={Zap} tone="amber" size="sm" />
            {t.speedTitle}
          </h3>
          <div className="relative mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <div className="grid grid-cols-3 gap-3">
                {([
                  [t.avgDown, data.speed.avgDownload, "Mbps", ArrowDown, "text-brand-600 dark:text-brand-400"],
                  [t.avgUp, data.speed.avgUpload, "Mbps", ArrowUp, "text-violet-600 dark:text-violet-400"],
                  [t.avgPing, data.speed.avgPing, "ms", Timer, "text-emerald-600 dark:text-emerald-400"],
                ] as const).map(([label, v, unit, Icon, color]) => (
                  <div key={label} className="rounded-2xl bg-slate-50 p-3.5 dark:bg-white/[0.04]">
                    <p className={`flex items-center gap-1 text-[11px] font-semibold ${color}`}><Icon className="h-3.5 w-3.5" aria-hidden="true" />{label}</p>
                    <p className="tabular mt-1 text-xl font-extrabold text-slate-900 dark:text-white sm:text-2xl">{nf1.format(v)}<span className="ms-1 text-xs font-medium text-slate-400">{unit}</span></p>
                  </div>
                ))}
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><Activity className="h-4 w-4 text-amber-500" aria-hidden="true" />{t.testsDaily}</p>
              <div className="mt-2 h-40" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={testsDaily} margin={{ top: 5, right: 4, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="ins-tests" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: AXIS, fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={28} />
                    <YAxis tick={{ fill: AXIS, fontSize: 10 }} tickLine={false} axisLine={false} width={36} />
                    <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => [nf.format(v), t.testsLabel]} />
                    <Area type="monotone" dataKey="tests" stroke="#f59e0b" strokeWidth={2.5} fill="url(#ins-tests)"  isAnimationActive={false}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            {data.speed.byCountry.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{t.byCountry}</p>
                <div className="mt-3 overflow-hidden rounded-2xl ring-1 ring-slate-900/[0.06] dark:ring-white/[0.08]">
                  <div className="grid grid-cols-[1fr_4.5rem_6.5rem] gap-2 bg-slate-50 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:bg-white/[0.04] dark:text-slate-400 [html[lang=ar]_&]:normal-case">
                    <span>{t.country}</span>
                    <span className="text-end">{t.tests}</span>
                    <span className="text-end">{t.avgDownload}</span>
                  </div>
                  <ul className="divide-y divide-slate-100 dark:divide-white/[0.06]">
                    {data.speed.byCountry.map((c) => (
                      <li key={c.code} className="grid grid-cols-[1fr_4.5rem_6.5rem] items-center gap-2 px-4 py-2.5 text-sm">
                        <span className="flex min-w-0 items-center gap-2.5 font-medium text-slate-700 dark:text-slate-200">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`https://flagcdn.com/${c.code.toLowerCase()}.svg`} alt="" width={20} height={15} loading="lazy" className="h-[15px] w-5 shrink-0 rounded-[3px] object-cover ring-1 ring-slate-900/10" />
                          <span className="truncate">{cName(c.code, c.name)}</span>
                        </span>
                        <span className="tabular text-end text-slate-600 dark:text-slate-300">{nf.format(c.tests)}</span>
                        <span className="tabular text-end font-bold text-slate-900 dark:text-white">{nf1.format(c.avgDownload)} <span className="text-xs font-medium text-slate-400">Mbps</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Desktop vs mobile by country */}
      {data.deviceByCountry.length > 0 && (
        <Panel title={t.deviceByCountry} tone="cyan" icon={MonitorSmartphone}>
          <div className="mb-4 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand-500" />{t.desktop}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />{t.mobile}</span>
          </div>
          <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
            {data.deviceByCountry.map((c) => (
              <li key={c.code}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex min-w-0 items-center gap-2.5 font-medium text-slate-700 dark:text-slate-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://flagcdn.com/${c.code.toLowerCase()}.svg`} alt="" width={20} height={15} loading="lazy" className="h-[15px] w-5 shrink-0 rounded-[3px] object-cover ring-1 ring-slate-900/10" />
                    <span className="truncate">{cName(c.code, c.name)}</span>
                  </span>
                  <span className="tabular shrink-0 text-xs text-slate-500 dark:text-slate-400"><bdi>{nf1.format(c.desktop)}% · {nf1.format(c.mobile)}%</bdi></span>
                </div>
                <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
                  <span className="h-full bg-brand-500" style={{ width: `${c.desktop}%` }} />
                  <span className="h-full bg-emerald-500" style={{ width: `${c.mobile}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}
