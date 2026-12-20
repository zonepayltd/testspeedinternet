import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { requireAdmin, unauthorized } from "@/lib/requireAdmin";
import { dayKey } from "@/lib/appApi";
import { getAffiliate, saveAffiliate } from "@/lib/affiliateServer";
import { normalizeAffiliate } from "@/lib/affiliate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Counts = Record<string, number>;
const counts = (v: unknown): Counts => {
  const out: Counts = {};
  if (v && typeof v === "object") for (const [k, n] of Object.entries(v as Record<string, unknown>)) out[k] = Number(n) || 0;
  return out;
};
const add = (a: Counts, b: Counts) => {
  for (const [k, n] of Object.entries(b)) a[k] = (a[k] || 0) + n;
};

/** GET /api/admin/affiliate?days=30 → { ok, settings, firebase, stats } */
export async function GET(request: Request) {
  if (!(await requireAdmin())) return unauthorized();
  const settings = await getAffiliate();
  const days = Math.min(Math.max(Number(new URL(request.url).searchParams.get("days")) || 30, 1), 365);
  if (!adminConfigured) return Response.json({ ok: true, settings, firebase: false, stats: null });
  try {
    const db = adminDb();
    const now = Date.now();
    const keys = Array.from({ length: days }, (_, i) => dayKey(new Date(now - (days - 1 - i) * 864e5)));
    const [snaps, meta] = await Promise.all([db.getAll(...keys.map((k) => db.collection("affiliateDaily").doc(k))), db.collection("affiliateMeta").doc("stats").get()]);
    const byOffer: Counts = {};
    const byPlacement: Counts = {};
    const byCountry: Counts = {};
    const series = snaps.map((s, i) => {
      const d = s.exists ? s.data()! : {};
      add(byOffer, counts(d.byOffer));
      add(byPlacement, counts(d.byPlacement));
      add(byCountry, counts(d.byCountry));
      return { day: keys[i], clicks: Number(d.clicks) || 0 };
    });
    return Response.json({
      ok: true,
      settings,
      firebase: true,
      stats: {
        days,
        clicks: series.reduce((a, r) => a + r.clicks, 0),
        clicksTotal: Number(meta.get("clicks")) || 0,
        series,
        byOffer,
        byPlacement,
        byCountry,
      },
    });
  } catch (err) {
    return Response.json({ ok: true, settings, firebase: true, stats: null, error: String(err) });
  }
}

/** PUT /api/admin/affiliate  body: AffiliateSettings */
export async function PUT(request: Request) {
  if (!(await requireAdmin())) return unauthorized();
  if (!adminConfigured) return Response.json({ ok: false, error: "Firebase not configured" });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid body" }, { status: 400 });
  }
  const settings = normalizeAffiliate(body);
  try {
    await saveAffiliate(settings);
    return Response.json({ ok: true, settings });
  } catch (err) {
    return Response.json({ ok: false, error: err instanceof Error ? err.message : "Save failed" });
  }
}
