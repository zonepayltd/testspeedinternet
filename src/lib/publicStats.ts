// Public, aggregated audience stats for the /advertise page. Server-only.
//
// PRIVACY: only totals and shares leave this file — never visitor IDs, IPs,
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
const LANGS = ["en", "fr", "es", "ar", "ru"] as const;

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
  };
}

const g = globalThis as unknown as { __tsiPublicStats?: { at: number; data: PublicStats } };

/** Cached stats (memory → Firestore doc → recompute). Never throws. */
export async function getPublicStats(): Promise<PublicStats> {
  if (!adminConfigured) return emptyStats();
  const mem = g.__tsiPublicStats;
  if (mem && Date.now() - mem.at < MEMORY_MS) return mem.data;
  const ref = adminDb().collection("publicStats").doc("summary");
  try {
    const snap = await ref.get();
    const cached = snap.data() as { computedAt?: number; data?: PublicStats } | undefined;
    if (cached?.data && cached.computedAt && Date.now() - cached.computedAt < RECOMPUTE_MS) {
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
    db.collection("visits").where("ts", ">=", Timestamp.fromMillis(cutoff)).orderBy("ts", "desc").limit(CAP).select("ts", "visitorId", "countryCode", "country", "path", "source", "ua").get(),
    db.collection("tests").where("ts", ">=", Timestamp.fromMillis(start60)).orderBy("ts", "desc").limit(CAP).select("ts", "status").get(),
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
    } else if (t >= start60) {
      prev.views++;
      prev.visitors.add(vid);
      if (cc) prev.countries.add(cc);
    }
  }
  for (const vid of cur.visitors) if (!sourceByVisitor.has(vid)) sourceByVisitor.set(vid, "direct");

  let testsCur = 0;
  let testsPrev = 0;
  for (const d of testsSnap.docs) {
    if (d.get("status") !== "completed") continue;
    const t = ms(d.get("ts"));
    if (t >= start30) testsCur++;
    else if (t >= start60) testsPrev++;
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
  };
}
