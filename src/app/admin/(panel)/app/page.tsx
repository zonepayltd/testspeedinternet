"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, Download, ExternalLink, Gauge, Globe, Layers, Monitor, MousePointerClick, RefreshCw, Smartphone, SmartphoneNfc, Tag, UserPlus, Users } from "lucide-react";
import { BarList, Button, Card, EmptyState, Flag, PageHeader, Segmented, Skeleton, StatCard, TBody, THead, Table, api, fmtNum, timeAgo } from "@/components/admin/ui";

type Counts = Record<string, number>;
type Data = {
  ok: boolean;
  error?: string;
  release: { versionCode: number; versionName: string };
  days: number;
  kpis: { installs: number; activeToday: number; active7: number; active30: number; opens: number; newDevices: number; tests: number; apkDownloads: number; apkDownloadsTotal: number; winDownloads?: number; winDownloadsTotal?: number; adClicks: number };
  series: { day: string; opens: number; newDevices: number; activeDevices: number; apkDownloads: number; tests: number }[];
  screens: Counts;
  dlByCountry: Counts;
  dlBySource?: Counts;
  dlBySourceTotal?: Counts;
  byCountry: Counts;
  byVersion: Counts;
  byAndroid: Counts;
  byModel: Counts;
  devices: { id: string; model: string; android: string; appVersion: string; countryCode: string; locale: string; firstSeen: number; lastSeen: number; opens: number; tests: number }[];
};
type Range = "7" | "30" | "90";

const top = (c: Counts = {}, n = 8) => Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, n);
const SCREEN: Record<string, string> = { home: "Speed test", results: "Results", history: "History", ip: "IP tools", learn: "Articles", article: "Article reader", settings: "Settings" };
const SOURCE: Record<string, string> = { update: "In-app update", popup: "Full-screen install prompt", banner: "Bottom banner", page: "App page (/app)", footer: "Footer link", other: "Other / direct" };
const SERIES = [
  { key: "opens", name: "App opens", color: "#3b82f6" },
  { key: "newDevices", name: "New installs", color: "#10b981" },
  { key: "apkDownloads", name: "APK downloads", color: "#f59e0b" },
  { key: "tests", name: "Speed tests", color: "#8b5cf6" },
] as const;

export default function AppAnalyticsPage() {
  const [range, setRange] = useState<Range>("30");
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const d = await api<Data>(`/api/admin/app-stats?days=${range}`);
      if (!d.ok) setError(d.error || "Could not load app stats");
      setData(d);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load app stats");
    } finally {
      setLoading(false);
    }
  }, [range]);
  useEffect(() => void load(), [load]);

  const k = data?.kpis;
  const flagLabel = (cc: string) => <span className="inline-flex items-center gap-2">{cc && cc !== "unknown" && cc !== "Unknown" ? <Flag cc={cc} /> : null} {cc || "Unknown"}</span>;

  return (
    <div className="space-y-6">
      <PageHeader
        title="App analytics"
        description={`Android app usage: installs, active devices, opens, tests and APK downloads. Current release ${data?.release ? `v${data.release.versionName} (${data.release.versionCode})` : ""}`}
        icon={Smartphone}
        actions={
          <>
            <a href="/app" target="_blank" rel="noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]">
              Download page <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link href="/admin/ads" className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]">
              App ads
            </Link>
            <Button icon={RefreshCw} onClick={load} loading={loading}>Refresh</Button>
          </>
        }
      />

      <Segmented value={range} onChange={setRange} options={[{ value: "7", label: "7 days" }, { value: "30", label: "30 days" }, { value: "90", label: "90 days" }]} />

      {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total installs" value={fmtNum(k?.installs)} icon={SmartphoneNfc} loading={loading} hint="devices that opened the app" />
        <StatCard label="Active today" value={fmtNum(k?.activeToday)} icon={Activity} tone="green" live loading={loading} hint={k ? `${fmtNum(k.active7)} in 7 days · ${fmtNum(k.active30)} in 30 days` : undefined} />
        <StatCard label="App opens" value={fmtNum(k?.opens)} icon={Users} tone="violet" loading={loading} hint={`last ${range} days`} />
        <StatCard label="Speed tests in app" value={fmtNum(k?.tests)} icon={Gauge} tone="cyan" loading={loading} hint={`last ${range} days`} />
        <StatCard label="New installs" value={fmtNum(k?.newDevices)} icon={UserPlus} tone="green" loading={loading} hint={`last ${range} days`} />
        <StatCard label="APK downloads" value={fmtNum(k?.apkDownloads)} icon={Download} tone="amber" loading={loading} hint={k ? `${fmtNum(k.apkDownloadsTotal)} all time, from the website` : undefined} />
        <StatCard label="Windows downloads" value={fmtNum(k?.winDownloads ?? 0)} icon={Monitor} tone="blue" loading={loading} hint={k ? `${fmtNum(k.winDownloadsTotal ?? 0)} all time, Windows app installer` : undefined} />
        <StatCard label="Install rate" value={k && k.apkDownloads ? `${Math.min(100, Math.round((k.newDevices / k.apkDownloads) * 100))}%` : "–"} icon={Layers} tone="blue" loading={loading} hint="new installs ÷ APK downloads" />
        <StatCard label="Ad clicks in app" value={fmtNum(k?.adClicks)} icon={MousePointerClick} tone="rose" loading={loading} hint="details on the Ads page" />
      </div>

      <Card title="Daily activity" icon={Activity}>
        <div className="h-72">
          {loading && !data ? (
            <Skeleton className="h-full" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={(data?.series || []).map((s) => ({ ...s, label: s.day.slice(5) }))} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} minTickGap={16} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {SERIES.map((s) => (
                  <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2} dot={false} isAnimationActive={false} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card title="Countries" description="Recently active devices" icon={Globe}>
          <BarList items={top(data?.byCountry).map(([c, n]) => ({ key: c, label: flagLabel(c), value: n }))} />
        </Card>
        <Card title="Android versions" icon={Smartphone}>
          <BarList items={top(data?.byAndroid).map(([c, n]) => ({ key: c, label: c, value: n }))} />
        </Card>
        <Card title="App versions" icon={Tag}>
          <BarList items={top(data?.byVersion).map(([c, n]) => ({ key: c, label: c === "Unknown" ? c : `v${c}`, value: n }))} />
        </Card>
        <Card title="Device models" icon={SmartphoneNfc}>
          <BarList items={top(data?.byModel).map(([c, n]) => ({ key: c, label: c, value: n }))} />
        </Card>
        <Card title="Screens viewed" description={`Last ${range} days`} icon={Layers}>
          <BarList items={top(data?.screens).map(([c, n]) => ({ key: c, label: SCREEN[c] || c, value: n }))} />
        </Card>
        <Card title="APK downloads by country" description={`Last ${range} days`} icon={Download}>
          <BarList items={top(data?.dlByCountry).map(([c, n]) => ({ key: c, label: flagLabel(c), value: n }))} />
        </Card>
        <Card title="APK downloads by source" description={`Last ${range} days, ${fmtNum(Object.values(data?.dlBySourceTotal || {}).reduce((a, n) => a + n, 0))} tracked all time`} icon={Download}>
          <BarList items={top(data?.dlBySource).map(([c, n]) => ({ key: c, label: SOURCE[c] || c, value: n }))} />
        </Card>
      </div>

      <Card title="Recent devices" description="Anonymous: no names, emails or IP addresses are collected" bodyClassName="p-0">
        {loading && !data ? (
          <div className="space-y-2 p-5">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-10" />)}</div>
        ) : !data?.devices?.length ? (
          <EmptyState icon={Smartphone} title="No app installs yet" description="Devices appear here after someone installs the app and opens it." />
        ) : (
          <Table>
            <THead>
              <tr>
                <th>Device</th>
                <th>Android</th>
                <th>App</th>
                <th>Country</th>
                <th className="!text-end">Opens</th>
                <th className="!text-end">Tests</th>
                <th className="hidden md:table-cell">Installed</th>
                <th>Last seen</th>
              </tr>
            </THead>
            <TBody>
              {data.devices.map((d) => (
                <tr key={d.id}>
                  <td className="font-medium text-slate-900 dark:text-white">{d.model}</td>
                  <td>{d.android}</td>
                  <td>{d.appVersion ? `v${d.appVersion}` : "–"}</td>
                  <td>{d.countryCode ? <span className="inline-flex items-center gap-1.5"><Flag cc={d.countryCode} /> {d.countryCode}</span> : "–"}</td>
                  <td className="text-end tabular-nums">{fmtNum(d.opens)}</td>
                  <td className="text-end tabular-nums">{fmtNum(d.tests)}</td>
                  <td className="hidden text-xs text-slate-500 md:table-cell">{d.firstSeen ? timeAgo(d.firstSeen) : "–"}</td>
                  <td className="text-xs text-slate-500">{d.lastSeen ? timeAgo(d.lastSeen) : "–"}</td>
                </tr>
              ))}
            </TBody>
          </Table>
        )}
      </Card>
    </div>
  );
}
