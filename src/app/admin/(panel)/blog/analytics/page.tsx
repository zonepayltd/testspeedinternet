"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowLeft, BarChart3, ExternalLink, Eye, Globe, Languages, Link2, MousePointerClick, RefreshCw, Search } from "lucide-react";
import { BarList, Button, Card, EmptyState, Flag, PageHeader, SearchInput, Segmented, Skeleton, StatCard, TBody, THead, Table, api, fmtNum, timeAgo } from "@/components/admin/ui";
import { sourceKind, KIND_LABEL } from "@/lib/sources";

type Counts = Record<string, number>;
type Row = {
  slug: string;
  title: string;
  category: string;
  createdAt: number;
  views: number;
  clicks: number;
  byDay: Counts;
  clicksByDay: Counts;
  byLocale: Counts;
  bySource: Counts;
  byCountry: Counts;
  links: { href: string; text: string; n: number }[];
  lastView: number;
};
type Range = "7" | "30" | "90" | "all";
const LANG: Record<string, string> = { en: "English", fr: "French", es: "Spanish", de: "German", tr: "Turkish", ar: "Arabic", ru: "Russian" };

const days = (range: Range): string[] | null => {
  if (range === "all") return null;
  const n = Number(range);
  return Array.from({ length: n }, (_, i) => new Date(Date.now() - (n - 1 - i) * 864e5).toISOString().slice(0, 10));
};
const sumIn = (c: Counts, d: string[] | null) => (d ? d.reduce((s, k) => s + (c[k] || 0), 0) : Object.values(c).reduce((s, n) => s + n, 0));
const top = (c: Counts, limit = 8) => Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, limit);
const merge = (rows: Row[], k: "byLocale" | "bySource" | "byCountry") => {
  const out: Counts = {};
  for (const r of rows) for (const [key, n] of Object.entries(r[k])) out[key] = (out[key] || 0) + n;
  return out;
};
const ctr = (clicks: number, views: number) => (views ? `${((clicks / views) * 100).toFixed(1)}%` : "0%");

export default function BlogAnalyticsPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [range, setRange] = useState<Range>("30");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const d = await api<{ posts: Row[] }>("/api/admin/post-stats");
      setRows(d.posts || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load stats");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => void load(), [load]);

  const dayKeys = useMemo(() => days(range), [range]);
  const list = useMemo(
    () =>
      rows
        .map((r) => ({ ...r, v: sumIn(r.byDay, dayKeys), c: sumIn(r.clicksByDay, dayKeys) }))
        .filter((r) => !q || `${r.title} ${r.slug}`.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => b.v - a.v || b.c - a.c || b.createdAt - a.createdAt),
    [rows, dayKeys, q],
  );
  const totalViews = list.reduce((s, r) => s + r.v, 0);
  const totalClicks = list.reduce((s, r) => s + r.c, 0);
  const selected = list.find((r) => r.slug === open) || null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Blog analytics"
        description="Views and link clicks for every article, in all languages. Counting started when this page was added."
        icon={BarChart3}
        actions={
          <>
            <Link href="/admin/blog" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06]">
              <ArrowLeft className="h-4 w-4" /> Blog
            </Link>
            <Button icon={RefreshCw} onClick={load} loading={loading}>Refresh</Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented value={range} onChange={setRange} options={[{ value: "7", label: "7 days" }, { value: "30", label: "30 days" }, { value: "90", label: "90 days" }, { value: "all", label: "All time" }]} />
        <SearchInput value={q} onChange={setQ} placeholder="Search articles…" className="w-full sm:w-72" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Article views" value={fmtNum(totalViews)} icon={Eye} loading={loading} />
        <StatCard label="Link clicks" value={fmtNum(totalClicks)} icon={MousePointerClick} tone="violet" loading={loading} />
        <StatCard label="Click rate" value={ctr(totalClicks, totalViews)} icon={Link2} tone="green" loading={loading} hint="clicks ÷ views" />
        <StatCard label="Articles with views" value={fmtNum(list.filter((r) => r.v > 0).length)} icon={BarChart3} tone="amber" loading={loading} hint={`of ${list.length}`} />
      </div>

      {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">{error}</p>}

      {selected && <PostDetail row={selected} dayKeys={dayKeys} onClose={() => setOpen(null)} />}

      <Card title="Articles" description="Click an article to see its chart, sources, countries and clicked links" bodyClassName="p-0">
        {loading ? (
          <div className="space-y-2 p-5">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-10" />)}</div>
        ) : !list.length ? (
          <EmptyState icon={Search} title="No articles found" />
        ) : (
          <Table>
            <THead>
              <tr>
                <th>Article</th>
                <th className="!text-end">Views</th>
                <th className="!text-end">Link clicks</th>
                <th className="!text-end">Click rate</th>
                <th className="hidden md:table-cell">Top source</th>
                <th className="hidden lg:table-cell">Top country</th>
                <th className="hidden lg:table-cell">Last view</th>
              </tr>
            </THead>
            <TBody>
              {list.map((r) => {
                const src = top(r.bySource, 1)[0];
                const cc = top(r.byCountry, 1)[0];
                return (
                  <tr key={r.slug} onClick={() => setOpen(open === r.slug ? null : r.slug)} className={`cursor-pointer ${open === r.slug ? "bg-brand-50/60 dark:bg-brand-400/[0.06]" : ""}`}>
                    <td className="max-w-[22rem]">
                      <p className="truncate font-medium text-slate-900 dark:text-white">{r.title}</p>
                      <p className="truncate text-xs text-slate-400">/blog/{r.slug}</p>
                    </td>
                    <td className="text-end font-semibold tabular-nums text-slate-900 dark:text-white">{fmtNum(r.v)}</td>
                    <td className="text-end tabular-nums">{fmtNum(r.c)}</td>
                    <td className="text-end tabular-nums">{ctr(r.c, r.v)}</td>
                    <td className="hidden md:table-cell">{src ? `${src[0]} (${fmtNum(src[1])})` : "–"}</td>
                    <td className="hidden lg:table-cell">{cc ? <span className="inline-flex items-center gap-1.5"><Flag cc={cc[0]} /> {cc[0]}</span> : "–"}</td>
                    <td className="hidden text-xs text-slate-500 lg:table-cell">{r.lastView ? timeAgo(r.lastView) : "–"}</td>
                  </tr>
                );
              })}
            </TBody>
          </Table>
        )}
      </Card>

      {!loading && list.length > 0 && !selected && (
        <div className="grid gap-4 lg:grid-cols-3">
          <Card title="Languages (all time)" icon={Languages}><BarList items={top(merge(rows, "byLocale")).map(([k, n]) => ({ key: k, label: LANG[k] || k, value: n }))} /></Card>
          <Card title="Traffic sources (all time)" icon={Globe}><BarList items={top(merge(rows, "bySource")).map(([k, n]) => ({ key: k, label: `${k} · ${KIND_LABEL[sourceKind(k)]}`, value: n }))} /></Card>
          <Card title="Countries (all time)" icon={Globe}><BarList items={top(merge(rows, "byCountry")).map(([k, n]) => ({ key: k, label: <span className="inline-flex items-center gap-2"><Flag cc={k} /> {k}</span>, value: n }))} /></Card>
        </div>
      )}
    </div>
  );
}

function PostDetail({ row, dayKeys, onClose }: { row: Row; dayKeys: string[] | null; onClose: () => void }) {
  const keys = dayKeys ?? Object.keys({ ...row.byDay, ...row.clicksByDay }).sort();
  const data = keys.map((d) => ({ day: d.slice(5), Views: row.byDay[d] || 0, Clicks: row.clicksByDay[d] || 0 }));
  return (
    <Card
      title={row.title}
      description={`/blog/${row.slug} · all-time ${fmtNum(row.views)} views, ${fmtNum(row.clicks)} link clicks`}
      actions={
        <>
          <a href={`/blog/${row.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline dark:text-brand-300">
            Open <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <Button onClick={onClose}>Close</Button>
        </>
      }
    >
      <div className="h-64">
        {data.length ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} minTickGap={16} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#94a3b8" }} tickLine={false} axisLine={false} />
              <Tooltip cursor={{ fill: "rgba(148,163,184,0.12)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Views" fill="#3b82f6" radius={[4, 4, 0, 0]} isAnimationActive={false} />
              <Bar dataKey="Clicks" fill="#8b5cf6" radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="py-20 text-center text-sm text-slate-400">No views yet</p>
        )}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Clicked links</h3>
          <BarList empty="No link clicks yet" items={row.links.slice(0, 12).map((l) => ({ key: l.href, label: <span title={l.href}>{l.text || l.href} <span className="text-xs text-slate-400">{l.href}</span></span>, value: l.n }))} />
        </div>
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Traffic sources</h3>
          <BarList items={top(row.bySource).map(([k, n]) => ({ key: k, label: `${k} · ${KIND_LABEL[sourceKind(k)]}`, value: n }))} />
        </div>
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Languages</h3>
          <BarList items={top(row.byLocale).map(([k, n]) => ({ key: k, label: LANG[k] || k, value: n }))} />
        </div>
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Countries</h3>
          <BarList items={top(row.byCountry).map(([k, n]) => ({ key: k, label: <span className="inline-flex items-center gap-2"><Flag cc={k} /> {k}</span>, value: n }))} />
        </div>
      </div>
    </Card>
  );
}
