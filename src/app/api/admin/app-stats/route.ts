import { Timestamp } from "firebase-admin/firestore";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { requireAdmin, unauthorized } from "@/lib/requireAdmin";
import { APP_RELEASE } from "@/lib/appRelease";
import { dayKey } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Counts = Record<string, number>;
const counts = (v: unknown): Counts => {
  const out: Counts = {};
  if (v && typeof v === "object") for (const [k, n] of Object.entries(v)) if (typeof n === "number") out[k] = n;
  return out;
};
const add = (into: Counts, from: Counts) => {
  for (const [k, n] of Object.entries(from)) into[k] = (into[k] || 0) + n;
};
const ms = (t: unknown) => (t instanceof Timestamp ? t.toMillis() : 0);
const ANDROID: Record<number, string> = { 24: "7.0", 25: "7.1", 26: "8.0", 27: "8.1", 28: "9", 29: "10", 30: "11", 31: "12", 32: "12L", 33: "13", 34: "14", 35: "15", 36: "16", 37: "17" };

/** GET /api/admin/app-stats?days=7|30|90: Android app analytics for the admin. */
export async function GET(request: Request) {
  if (!(await requireAdmin())) return unauthorized();
  const daysParam = Number(new URL(request.url).searchParams.get("days"));
  const days = [7, 30, 90].includes(daysParam) ? daysParam : 30;
  const release = { versionCode: APP_RELEASE.versionCode, versionName: APP_RELEASE.versionName };
  if (!adminConfigured) return Response.json({ ok: false, error: "Firebase not configured", release });

  try {
    const db = adminDb();
    const now = Date.now();
    const keys = Array.from({ length: days }, (_, i) => dayKey(new Date(now - (days - 1 - i) * 864e5)));
    const devices = db.collection("appDevices");
    const since = (d: number) => Timestamp.fromMillis(now - d * 864e5);
    const startOfToday = Timestamp.fromMillis(Date.parse(`${dayKey()}T00:00:00Z`));

    const [daySnaps, total, activeToday, active7, active30, meta, recent] = await Promise.all([
      db.getAll(...keys.map((k) => db.collection("appDaily").doc(k))),
      devices.count().get(),
      devices.where("lastSeen", ">=", startOfToday).count().get(),
      devices.where("lastSeen", ">=", since(7)).count().get(),
      devices.where("lastSeen", ">=", since(30)).count().get(),
      db.collection("appMeta").doc("stats").get(),
      devices.orderBy("lastSeen", "desc").limit(1000).get(),
    ]);

    const series = daySnaps.map((s, i) => {
      const d = s.exists ? s.data()! : {};
      return {
        day: keys[i],
        opens: Number(d.opens) || 0,
        newDevices: Number(d.newDevices) || 0,
        activeDevices: Number(d.activeDevices) || 0,
        apkDownloads: Number(d.apkDownloads) || 0,
        winDownloads: Number(d.winDownloads) || 0,
        tests: Number(d.tests) || 0,
        adClicks: Number(d.adClicks) || 0,
        shares: Number(d.shares) || 0,
      };
    });
    const screens: Counts = {};
    const dlByCountry: Counts = {};
    const dlBySource: Counts = {};
    for (const s of daySnaps) {
      if (!s.exists) continue;
      add(screens, counts(s.get("screens")));
      add(dlByCountry, counts(s.get("dlByCountry")));
      add(dlBySource, counts(s.get("dlBySource")));
    }

    // Breakdowns from the most recently active devices (up to 1000).
    const byCountry: Counts = {};
    const byVersion: Counts = {};
    const byAndroid: Counts = {};
    const byModel: Counts = {};
    const bump = (c: Counts, k: string) => (c[k || "Unknown"] = (c[k || "Unknown"] || 0) + 1);
    const rows = recent.docs.map((d) => {
      const x = d.data();
      const android = x.sdk ? `Android ${ANDROID[x.sdk] || `API ${x.sdk}`}` : "Android";
      const model = [x.manufacturer, x.model].filter(Boolean).join(" ").trim();
      bump(byCountry, x.countryCode || "");
      bump(byVersion, x.appVersion || "");
      bump(byAndroid, android);
      bump(byModel, model);
      return {
        id: d.id.slice(0, 8),
        model: model || "Unknown",
        android,
        appVersion: x.appVersion || "",
        countryCode: x.countryCode || "",
        locale: x.locale || "",
        firstSeen: ms(x.firstSeen),
        lastSeen: ms(x.lastSeen),
        opens: Number(x.opens) || 0,
        tests: Number(x.tests) || 0,
      };
    });

    const sum = (k: keyof (typeof series)[number]) => series.reduce((a, r) => a + (Number(r[k]) || 0), 0);
    return Response.json({
      ok: true,
      release,
      days,
      kpis: {
        installs: total.data().count,
        activeToday: activeToday.data().count,
        active7: active7.data().count,
        active30: active30.data().count,
        opens: sum("opens"),
        newDevices: sum("newDevices"),
        tests: sum("tests"),
        apkDownloads: sum("apkDownloads"),
        apkDownloadsTotal: Number(meta.get("apkDownloads")) || 0,
        winDownloads: sum("winDownloads"),
        winDownloadsTotal: Number(meta.get("winDownloads")) || 0,
        adClicks: sum("adClicks"),
      },
      series,
      screens,
      dlByCountry,
      dlBySource,
      dlBySourceTotal: counts(meta.get("dlBySource")),
      byCountry,
      byVersion,
      byAndroid,
      byModel,
      devices: rows.slice(0, 50),
    });
  } catch (err) {
    return Response.json({ ok: false, error: String(err), release }, { status: 200 });
  }
}
