// Public, aggregated audience stats for the /advertise page. Server-only.
//
// PRIVACY: only totals and shares leave this file, never visitor IDs, IPs,
// user agents, cities or per-visit rows. Countries with fewer than
// MIN_COUNTRY_VISITORS visitors are folded into "Other".
//
// Cost control: the result is cached in Firestore (publicStats/summary) and
// recomputed at most once per hour, plus a short in-memory cache per instance.
import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { parseUA } from "@/lib/ua";
import { sourceKind } from "@/lib/sources";

const DAY = 86_400_000;
const RECOMPUTE_MS = 60 * 60_000; // 1 hour
const MEMORY_MS = 5 * 60_000; // 5 minutes
const CAP = 80_000;
const MIN_COUNTRY_VISITORS = 3;
const TOP_COUNTRIES = 15;
const LANGS = ["en", "fr", "es", "de", "tr", "ar", "ru"] as const;
const MIN_BUCKET = 3; // hide aggregate buckets smaller than this
const MIN_COUNTRY_TESTS = 5;
/** Bump when the shape changes so cached docs recompute. */
export const STATS_VERSION = 2;

/** Content sections (path groups) for advertisers. */
export const SECTIONS = ["home", "tools", "ip", "guide", "blog", "providers", "other"] as const;
function sectionOf(path: string): (typeof SECTIONS)[number] {
  const p = (path || "/").replace(/^\/(fr|es|ar|ru)(?=\/|$)/, "") || "/";
  if (p === "/" ) return "home";
  if (p.startsWith("/tools/")) return "tools";
  if (p.startsWith("/what-is-my-ip") || p.startsWith("/ip-risk-score")) return "ip";
  if (p.startsWith("/guides/")) return "guide";
  if (p.startsWith("/blog")) return "blog";
  if (p.startsWith("/providers")) return "providers";
  return "other";
}

export type Share = { key: string; value: number; share: number };
export type PublicStats = {
  generatedAt: number;
  hasData: boolean;
  last30: { visitors: number; pageViews: number; speedTests: number; countries: number; pagesPerVisitor: number };
  prev30: { visitors: number; pageViews: number; speedTests: number; countries: number; pagesPerVisitor: number };
  daily: { date: string; visitors: number; pageViews: number }[];
  monthly: { month: string; visitors: number; pageViews: number }[];
  topCountries: { code: string; name: string; visitors: number; share: number }[];
  devices: Share[];
  sources: Share[];
  languages: Share[];
  allTime: { visitors: number; pageViews: number; speedTests: number; since: string | null };
  // ── v2 ──
  version: number;
  /** Page views by hour of day (UTC), 24 values, last 30 days. */
  hours: number[];
  /** Page views by weekday, Monday first, 7 values, last 30 days. */
  weekdays: number[];
  /** "new" vs "returning" (seen on ≥2 different days) visitors, last 30 days. */
  newReturning: Share[];
  engagement: {
    pagesPerVisitor: number;
    /** % of visitors who completed a speed test. */
    testerShare: number;
    /** % of visitor-days with 2+ page views (eligible for an interstitial). */
    multiPageDayShare: number;
    /** Visitor-days in the last 30 days (≈ sessions). */
    visitorDays: number;
    /** % of desktop page views on screens ≥ 1536px wide (side rails). */
    largeScreenShare: number;
  };
  /** Page views by content section, last 30 days. */
  sections: Share[];
  speed: {
    daily: { date: string; tests: number }[];
    avgDownload: number;
    avgUpload: number;
    avgPing: number;
    byCountry: { code: string; name: string; tests: number; avgDownload: number }[];
  };
  /** Desktop vs mobile split for the top 5 countries (visitors). */
  deviceByCountry: { code: string; name: string; desktop: number; mobile: number }[];
};

export function emptyStats(): PublicStats {
  const zero = { visitors: 0, pageViews: 0, speedTests: 0, countries: 0, pagesPerVisitor: 0 };
  return {
    generatedAt: Date.now(),
    hasData: false,
    last30: { ...zero },
    prev30: { ...zero },
    daily: [],
    monthly: [],
    topCountries: [],
    devices: [],
    sources: [],
    languages: [],
    allTime: { visitors: 0, pageViews: 0, speedTests: 0, since: null },
    version: STATS_VERSION,
    hours: Array(24).fill(0),
    weekdays: Array(7).fill(0),
    newReturning: [],
    engagement: { pagesPerVisitor: 0, testerShare: 0, multiPageDayShare: 0, visitorDays: 0, largeScreenShare: 0 },
    sections: [],
    speed: { daily: [], avgDownload: 0, avgUpload: 0, avgPing: 0, byCountry: [] },
    deviceByCountry: [],
  };
}

const g = globalThis as unknown as { __tsiPublicStats?: { at: number; data: PublicStats } };

/** Cached stats (memory → Firestore doc → recompute). Never throws. */
export async function getPublicStats(): Promise<PublicStats> {
  if (!adminConfigured) return emptyStats();
  const mem = g.__tsiPublicStats;
  if (mem && mem.data.version === STATS_VERSION && Date.now() - mem.at < MEMORY_MS) return mem.data;
  const ref = adminDb().collection("publicStats").doc("summary");
  try {
    const snap = await ref.get();
    const cached = snap.data() as { computedAt?: number; data?: PublicStats } | undefined;
    if (cached?.data && cached.data.version === STATS_VERSION && cached.computedAt && Date.now() - cached.computedAt < RECOMPUTE_MS) {
      g.__tsiPublicStats = { at: Date.now(), data: cached.data };
      return cached.data;
    }
    const data = await computeStats();
    await ref.set({ computedAt: data.generatedAt, data }).catch(() => {});
    g.__tsiPublicStats = { at: Date.now(), data };
    return data;
  } catch {
    return mem?.data || emptyStats();
  }
}

const ms = (t: unknown) => (t && typeof (t as Timestamp).toMillis === "function" ? (t as Timestamp).toMillis() : 0);
const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);
const monthKey = (t: number) => new Date(t).toISOString().slice(0, 7);
const round1 = (n: number) => Math.round(n * 10) / 10;

function shares(counts: Map<string, number>): Share[] {
  const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([key, value]) => ({ key, value, share: round1((value / total) * 100) }));
}

async function computeStats(): Promise<PublicStats> {
  const db = adminDb();
  const now = Date.now();
  const todayStart = Date.parse(dayKey(now) + "T00:00:00Z");
  const start30 = todayStart - 29 * DAY;
  const start60 = start30 - 30 * DAY;
  const firstMonth = new Date(Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth() - 11, 1)).getTime();
  const cutoff = Math.min(start60, firstMonth);

  const [visitsSnap, testsSnap, allVisits, allVisitors, allTests, firstSnap] = await Promise.all([
    db.collection("visits").where("ts", ">=", Timestamp.fromMillis(cutoff)).orderBy("ts", "desc").limit(CAP).select("ts", "visitorId", "countryCode", "country", "path", "source", "ua", "screen").get(),
    db.collection("tests").where("ts", ">=", Timestamp.fromMillis(start60)).orderBy("ts", "desc").limit(CAP).select("ts", "status", "visitorId", "countryCode", "download", "upload", "ping").get(),
    db.collection("visits").count().get().then((s) => s.data().count).catch(() => 0),
    db.collection("visitors").count().get().then((s) => s.data().count).catch(() => 0),
    db.collection("tests").where("status", "==", "completed").count().get().then((s) => s.data().count).catch(() => 0),
    db.collection("visits").orderBy("ts", "asc").limit(1).select("ts").get().catch(() => null),
  ]);

  // Period accumulators
  const cur = { views: 0, visitors: new Set<string>(), countries: new Set<string>() };
  const prev = { views: 0, visitors: new Set<string>(), countries: new Set<string>() };
  const dailyViews = new Map<string, number>();
  const dailyVisitors = new Map<string, Set<string>>();
  const monthViews = new Map<string, number>();
  const monthVisitors = new Map<string, Set<string>>();
  const countryVisitors = new Map<string, Set<string>>();
  const countryNames = new Map<string, string>();
  const deviceByVisitor = new Map<string, string>();
  const sourceByVisitor = new Map<string, string>();
  const langViews = new Map<string, number>();
  const hours = Array(24).fill(0) as number[];
  const weekdays = Array(7).fill(0) as number[];
  const daysByVisitor = new Map<string, Set<string>>();
  const viewsByVisitorDay = new Map<string, number>();
  const sectionViews = new Map<string, number>();
  let desktopViews = 0;
  let largeDesktopViews = 0;
  const countryOfVisitor = new Map<string, string>();

  for (const d of visitsSnap.docs) {
    const x = d.data();
    const t = ms(x.ts);
    if (!t) continue;
    const vid = String(x.visitorId || d.id);
    const m = monthKey(t);
    if (t >= firstMonth) {
      monthViews.set(m, (monthViews.get(m) || 0) + 1);
      if (!monthVisitors.has(m)) monthVisitors.set(m, new Set());
      monthVisitors.get(m)!.add(vid);
    }
    const cc = String(x.countryCode || "").toUpperCase().slice(0, 2);
    if (t >= start30) {
      cur.views++;
      cur.visitors.add(vid);
      if (cc) cur.countries.add(cc);
      const day = dayKey(t);
      dailyViews.set(day, (dailyViews.get(day) || 0) + 1);
      if (!dailyVisitors.has(day)) dailyVisitors.set(day, new Set());
      dailyVisitors.get(day)!.add(vid);
      if (cc) {
        if (!countryVisitors.has(cc)) countryVisitors.set(cc, new Set());
        countryVisitors.get(cc)!.add(vid);
        if (x.country && !countryNames.has(cc)) countryNames.set(cc, String(x.country));
      }
      if (!deviceByVisitor.has(vid)) {
        const dev = parseUA(String(x.ua || "")).device;
        if (dev !== "bot") deviceByVisitor.set(vid, dev);
      }
      // First non-internal source of the visitor in the period (newest-first order, so keep overwriting).
      const src = String(x.source || "Direct");
      if (src !== "Internal") sourceByVisitor.set(vid, sourceKind(src));
      const lang = /^\/(fr|es|ar|ru)(?=\/|$)/.exec(String(x.path || "/"))?.[1] || "en";
      langViews.set(lang, (langViews.get(lang) || 0) + 1);
      const dt = new Date(t);
      hours[dt.getUTCHours()]++;
      weekdays[(dt.getUTCDay() + 6) % 7]++;
      if (!daysByVisitor.has(vid)) daysByVisitor.set(vid, new Set());
      daysByVisitor.get(vid)!.add(day);
      const vd = `${vid}|${day}`;
      viewsByVisitorDay.set(vd, (viewsByVisitorDay.get(vd) || 0) + 1);
      const sec = sectionOf(String(x.path || "/"));
      sectionViews.set(sec, (sectionViews.get(sec) || 0) + 1);
      if (cc && !countryOfVisitor.has(vid)) countryOfVisitor.set(vid, cc);
      if (parseUA(String(x.ua || "")).device === "desktop") {
        desktopViews++;
        const w = Number(String(x.screen || "").split("x")[0]) || 0;
        if (w >= 1536) largeDesktopViews++;
      }
    } else if (t >= start60) {
      prev.views++;
      prev.visitors.add(vid);
      if (cc) prev.countries.add(cc);
    }
  }
  for (const vid of cur.visitors) if (!sourceByVisitor.has(vid)) sourceByVisitor.set(vid, "direct");

  let testsCur = 0;
  let testsPrev = 0;
  const testsDaily = new Map<string, number>();
  const testers = new Set<string>();
  const avg = { d: 0, dn: 0, u: 0, un: 0, p: 0, pn: 0 };
  const byCountry = new Map<string, { n: number; d: number; dn: number }>();
  const okNum = (v: unknown, max: number) => (typeof v === "number" && Number.isFinite(v) && v > 0 && v < max ? v : null);
  for (const d of testsSnap.docs) {
    if (d.get("status") !== "completed") continue;
    const t = ms(d.get("ts"));
    if (t >= start30) {
      testsCur++;
      const k = dayKey(t);
      testsDaily.set(k, (testsDaily.get(k) || 0) + 1);
      const vid = String(d.get("visitorId") || "");
      if (vid) testers.add(vid);
      const dl = okNum(d.get("download"), 100_000);
      const ul = okNum(d.get("upload"), 100_000);
      const pg = okNum(d.get("ping"), 10_000);
      if (dl != null) { avg.d += dl; avg.dn++; }
      if (ul != null) { avg.u += ul; avg.un++; }
      if (pg != null) { avg.p += pg; avg.pn++; }
      const cc = String(d.get("countryCode") || "").toUpperCase().slice(0, 2);
      if (cc) {
        const c = byCountry.get(cc) || { n: 0, d: 0, dn: 0 };
        c.n++;
        if (dl != null) { c.d += dl; c.dn++; }
        byCountry.set(cc, c);
      }
    } else if (t >= start60) testsPrev++;
  }

  // Series (zero-filled)
  const daily: PublicStats["daily"] = [];
  for (let t = start30; t <= todayStart; t += DAY) {
    const k = dayKey(t);
    daily.push({ date: k, visitors: dailyVisitors.get(k)?.size || 0, pageViews: dailyViews.get(k) || 0 });
  }
  const since = firstSnap && !firstSnap.empty ? ms(firstSnap.docs[0].get("ts")) : 0;
  const monthly: PublicStats["monthly"] = [];
  for (let i = 11; i >= 0; i--) {
    const dt = new Date(Date.UTC(new Date(now).getUTCFullYear(), new Date(now).getUTCMonth() - i, 1));
    const k = monthKey(dt.getTime());
    if (since && k < monthKey(since)) continue; // don't show months before tracking started
    monthly.push({ month: k, visitors: monthVisitors.get(k)?.size || 0, pageViews: monthViews.get(k) || 0 });
  }

  // Countries: top N with at least MIN visitors; the rest → "OTHER"
  const totalVisitors = cur.visitors.size || 1;
  const ranked = [...countryVisitors.entries()].map(([code, s]) => ({ code, visitors: s.size })).sort((a, b) => b.visitors - a.visitors);
  const shown = ranked.filter((c) => c.visitors >= MIN_COUNTRY_VISITORS).slice(0, TOP_COUNTRIES);
  const shownCodes = new Set(shown.map((c) => c.code));
  const otherVisitors = ranked.filter((c) => !shownCodes.has(c.code)).reduce((a, c) => a + c.visitors, 0);
  const topCountries = shown.map((c) => ({ code: c.code, name: countryNames.get(c.code) || c.code, visitors: c.visitors, share: round1((c.visitors / totalVisitors) * 100) }));
  if (otherVisitors > 0) topCountries.push({ code: "OTHER", name: "Other", visitors: otherVisitors, share: round1((otherVisitors / totalVisitors) * 100) });

  const count = (m: Map<string, string>) => {
    const out = new Map<string, number>();
    for (const v of m.values()) out.set(v, (out.get(v) || 0) + 1);
    return out;
  };
  for (const l of LANGS) if (!langViews.has(l)) langViews.set(l, 0);

  const ppv = (views: number, visitors: number) => (visitors ? round1(views / visitors) : 0);

  // ── v2 aggregates ──
  let returning = 0;
  for (const days of daysByVisitor.values()) if (days.size >= 2) returning++;
  const newCount = cur.visitors.size - returning;
  const newReturning: Share[] =
    cur.visitors.size >= MIN_BUCKET
      ? [
          { key: "new", value: newCount, share: round1((newCount / (cur.visitors.size || 1)) * 100) },
          { key: "returning", value: returning, share: round1((returning / (cur.visitors.size || 1)) * 100) },
        ]
      : [];
  let multi = 0;
  for (const n of viewsByVisitorDay.values()) if (n >= 2) multi++;
  const visitorDays = viewsByVisitorDay.size;
  const testerCount = [...testers].filter((v) => cur.visitors.has(v)).length;
  const speedDaily: PublicStats["speed"]["daily"] = daily.map((d) => ({ date: d.date, tests: testsDaily.get(d.date) || 0 }));
  const speedByCountry = [...byCountry.entries()]
    .filter(([, c]) => c.n >= MIN_COUNTRY_TESTS && c.dn > 0)
    .sort((a, b) => b[1].n - a[1].n)
    .slice(0, 8)
    .map(([code, c]) => ({ code, name: countryNames.get(code) || code, tests: c.n, avgDownload: round1(c.d / c.dn) }));
  // Desktop vs mobile for the top 5 countries (visitors)
  const devCountry = new Map<string, { desktop: number; mobile: number; total: number }>();
  for (const [vid, cc] of countryOfVisitor) {
    const dev = deviceByVisitor.get(vid);
    if (!dev) continue;
    const e = devCountry.get(cc) || { desktop: 0, mobile: 0, total: 0 };
    e.total++;
    if (dev === "desktop") e.desktop++;
    else e.mobile++; // tablets count as mobile here
    devCountry.set(cc, e);
  }
  const deviceByCountry = shown
    .slice(0, 5)
    .map((c) => ({ c, e: devCountry.get(c.code) }))
    .filter(({ e }) => e && e.total >= MIN_BUCKET)
    .map(({ c, e }) => ({ code: c.code, name: countryNames.get(c.code) || c.code, desktop: round1((e!.desktop / e!.total) * 100), mobile: round1((e!.mobile / e!.total) * 100) }));
  const sectionCounts = new Map<string, number>();
  for (const k of SECTIONS) sectionCounts.set(k, sectionViews.get(k) || 0);
  return {
    generatedAt: now,
    hasData: cur.views > 0 || allVisits > 0,
    last30: { visitors: cur.visitors.size, pageViews: cur.views, speedTests: testsCur, countries: cur.countries.size, pagesPerVisitor: ppv(cur.views, cur.visitors.size) },
    prev30: { visitors: prev.visitors.size, pageViews: prev.views, speedTests: testsPrev, countries: prev.countries.size, pagesPerVisitor: ppv(prev.views, prev.visitors.size) },
    daily,
    monthly,
    topCountries,
    devices: shares(count(deviceByVisitor)),
    sources: shares(count(sourceByVisitor)),
    languages: shares(langViews).filter((s) => s.value > 0 || LANGS.includes(s.key as (typeof LANGS)[number])),
    allTime: { visitors: allVisitors, pageViews: allVisits, speedTests: allTests, since: since ? dayKey(since) : null },
    version: STATS_VERSION,
    hours,
    weekdays,
    newReturning,
    engagement: {
      pagesPerVisitor: ppv(cur.views, cur.visitors.size),
      testerShare: cur.visitors.size ? round1((testerCount / cur.visitors.size) * 100) : 0,
      multiPageDayShare: visitorDays ? round1((multi / visitorDays) * 100) : 0,
      visitorDays,
      largeScreenShare: desktopViews ? round1((largeDesktopViews / desktopViews) * 100) : 0,
    },
    sections: shares(sectionCounts).filter((x) => x.value >= MIN_BUCKET),
    speed: {
      daily: speedDaily,
      avgDownload: avg.dn ? round1(avg.d / avg.dn) : 0,
      avgUpload: avg.un ? round1(avg.u / avg.un) : 0,
      avgPing: avg.pn ? Math.round(avg.p / avg.pn) : 0,
      byCountry: speedByCountry,
    },
    deviceByCountry,
  };
}
