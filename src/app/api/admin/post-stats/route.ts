import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { requireAdmin, unauthorized } from "@/lib/requireAdmin";
import { getPublishedPosts } from "@/lib/posts";
import type { Timestamp } from "firebase-admin/firestore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Counts = Record<string, number>;
const counts = (v: unknown): Counts => {
  const out: Counts = {};
  if (v && typeof v === "object") for (const [k, n] of Object.entries(v)) if (typeof n === "number") out[k] = n;
  return out;
};

/** GET /api/admin/post-stats → every published article with its views, link clicks and breakdowns. */
export async function GET() {
  if (!(await requireAdmin())) return unauthorized();
  const posts = await getPublishedPosts().catch(() => []);
  const stats = new Map<string, FirebaseFirestore.DocumentData>();
  if (adminConfigured) {
    try {
      const snap = await adminDb().collection("postStats").limit(1000).get();
      snap.docs.forEach((d) => stats.set(d.id, d.data()));
    } catch {
      /* show posts without numbers */
    }
  }
  const rows = posts.map((p) => {
    const s = stats.get(p.slug) || {};
    const links = Object.values((s.links || {}) as Record<string, { href?: string; text?: string; n?: number }>)
      .filter((l) => l && l.href)
      .map((l) => ({ href: String(l.href), text: String(l.text || ""), n: Number(l.n) || 0 }))
      .sort((a, b) => b.n - a.n);
    return {
      slug: p.slug,
      title: p.title,
      category: p.category,
      coverImage: p.coverImage,
      createdAt: p.createdAt,
      source: p.source,
      views: Number(s.views) || 0,
      clicks: Number(s.clicks) || 0,
      byDay: counts(s.byDay),
      clicksByDay: counts(s.clicksByDay),
      byLocale: counts(s.byLocale),
      bySource: counts(s.bySource),
      byCountry: counts(s.byCountry),
      links,
      lastView: (s.lastView as Timestamp | undefined)?.toMillis?.() || 0,
    };
  });
  return Response.json({ ok: true, posts: rows });
}
