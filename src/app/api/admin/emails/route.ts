import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { requireAdmin, unauthorized } from "@/lib/requireAdmin";
import crypto from "node:crypto";
import { csv, fail, iso, ms, ok, readJson } from "@/components/admin/analytics/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/admin/emails?source=account|review|contact|newsletter&marketing=1&verified=1&q&page&limit [&format=csv|txt]
//     → every unique email address collected by the site (accounts, reviews, contact form, newsletter), merged.
// GET /api/admin/emails?log=1 → last 100 emails the site sent (mailLog)
// DELETE /api/admin/emails  { email } → removes that address from the newsletter (subscribers/{sha256})
type Source = "account" | "review" | "contact" | "newsletter";
type Row = {
  email: string; name: string; sources: Source[]; verified: boolean; marketing: boolean; userId: string | null;
  countryCode: string; accounts: number; reviews: number; messages: number; firstSeen: number; lastSeen: number;
  newsletter: "active" | "unsubscribed" | null; subscribedAt: number; locale: string;
};

export async function GET(request: Request) {
  if (!(await requireAdmin())) return unauthorized();
  if (!adminConfigured) return Response.json({ ok: false, error: "Firebase not configured", emails: [] });
  const sp = new URL(request.url).searchParams;
  const db = adminDb();

  try {
    if (sp.get("log")) {
      const snap = await db.collection("mailLog").orderBy("ts", "desc").limit(100).get();
      return ok({
        log: snap.docs.map((d) => ({ id: d.id, to: String(d.get("to") || ""), subject: String(d.get("subject") || ""), ok: !!d.get("ok"), error: d.get("error") ? String(d.get("error")) : null, ts: ms(d.get("ts")) })),
      });
    }

    const [users, reviews, messages, subs] = await Promise.all([
      db.collection("users").select("email", "name", "emailVerified", "marketing", "countryCode", "createdAt", "lastLoginAt").limit(20_000).get(),
      db.collection("reviews").select("email", "name", "emailVerified", "userId", "countryCode", "createdAt").limit(20_000).get(),
      db.collection("messages").select("email", "name", "ts").limit(20_000).get(),
      db.collection("subscribers").select("email", "status", "locale", "countryCode", "createdAt", "updatedAt").limit(50_000).get(),
    ]);

    const map = new Map<string, Row>();
    const touch = (raw: unknown, src: Source, o: { name?: unknown; verified?: boolean; marketing?: boolean; userId?: string | null; cc?: unknown; t: number; t2?: number }) => {
      const email = String(raw || "").trim().toLowerCase();
      if (!email || !email.includes("@")) return;
      const r = map.get(email) || { email, name: "", sources: [], verified: false, marketing: false, userId: null, countryCode: "", accounts: 0, reviews: 0, messages: 0, firstSeen: 0, lastSeen: 0, newsletter: null, subscribedAt: 0, locale: "" };
      if (!r.sources.includes(src)) r.sources.push(src);
      if (src === "account") r.accounts++;
      else if (src === "review") r.reviews++;
      else if (src === "contact") r.messages++;
      // Prefer the account name, then any name.
      const name = String(o.name || "").trim();
      if (name && (src === "account" || !r.name)) r.name = name;
      if (o.verified) r.verified = true;
      if (o.marketing) r.marketing = true;
      if (o.userId && !r.userId) r.userId = o.userId;
      const cc = String(o.cc || "").toUpperCase();
      if (cc && !r.countryCode) r.countryCode = cc;
      const times = [o.t, o.t2 || 0].filter(Boolean);
      for (const t of times) {
        if (!r.firstSeen || t < r.firstSeen) r.firstSeen = t;
        if (t > r.lastSeen) r.lastSeen = t;
      }
      map.set(email, r);
    };
    users.docs.forEach((d) => touch(d.get("email"), "account", { name: d.get("name"), verified: !!d.get("emailVerified"), marketing: !!d.get("marketing"), userId: d.id, cc: d.get("countryCode"), t: ms(d.get("createdAt")), t2: ms(d.get("lastLoginAt")) }));
    reviews.docs.forEach((d) => touch(d.get("email"), "review", { name: d.get("name"), verified: !!d.get("emailVerified"), userId: d.get("userId") || null, cc: d.get("countryCode"), t: ms(d.get("createdAt")) }));
    messages.docs.forEach((d) => touch(d.get("email"), "contact", { name: d.get("name"), t: ms(d.get("ts")) }));
    subs.docs.forEach((d) => {
      const active = d.get("status") === "active";
      touch(d.get("email"), "newsletter", { cc: d.get("countryCode"), t: ms(d.get("createdAt")), t2: ms(d.get("updatedAt")) });
      const r = map.get(String(d.get("email") || "").trim().toLowerCase());
      if (r) {
        r.newsletter = active ? "active" : "unsubscribed";
        r.subscribedAt = ms(d.get("createdAt"));
        r.locale = String(d.get("locale") || "");
      }
    });

    const all = [...map.values()].sort((a, b) => b.lastSeen - a.lastSeen);
    const source = sp.get("source") || "";
    const q = (sp.get("q") || "").trim().toLowerCase();
    const filtered = all.filter(
      (r) =>
        (!source || r.sources.includes(source as Source)) &&
        (!sp.get("marketing") || r.marketing) &&
        (!sp.get("verified") || r.verified) &&
        (!q || r.email.includes(q) || r.name.toLowerCase().includes(q)),
    );

    const fmt = sp.get("format");
    if (fmt === "csv") {
      return csv(
        [
          ["email", "name", "sources", "verified", "marketingOptIn", "newsletter", "newsletterLanguage", "subscribedAt", "country", "accounts", "reviews", "contactMessages", "firstSeen", "lastSeen"],
          ...filtered.map((r) => [r.email, r.name, r.sources.join("|"), r.verified ? "yes" : "no", r.marketing ? "yes" : "no", r.newsletter || "", r.locale, iso(r.subscribedAt), r.countryCode, r.accounts, r.reviews, r.messages, iso(r.firstSeen), iso(r.lastSeen)]),
        ],
        `emails-${new Date().toISOString().slice(0, 10)}.csv`,
      );
    }
    if (fmt === "txt") return ok({ emails: filtered.map((r) => r.email) });

    const limit = Math.min(500, Math.max(5, Number(sp.get("limit")) || 50));
    const page = Math.max(1, Number(sp.get("page")) || 1);
    return ok({
      emails: filtered.slice((page - 1) * limit, page * limit),
      total: filtered.length,
      page,
      pages: Math.max(1, Math.ceil(filtered.length / limit)),
      stats: {
        total: all.length,
        verified: all.filter((r) => r.verified).length,
        marketing: all.filter((r) => r.marketing).length,
        account: all.filter((r) => r.sources.includes("account")).length,
        review: all.filter((r) => r.sources.includes("review")).length,
        contact: all.filter((r) => r.sources.includes("contact")).length,
        newsletter: all.filter((r) => r.newsletter === "active").length,
        newsletterAll: all.filter((r) => r.sources.includes("newsletter")).length,
        newsletterNew7d: all.filter((r) => r.newsletter === "active" && r.subscribedAt > Date.now() - 7 * 86_400_000).length,
      },
    });
  } catch (err) {
    return fail(err);
  }
}

export async function DELETE(request: Request) {
  if (!(await requireAdmin())) return unauthorized();
  if (!adminConfigured) return Response.json({ ok: false, error: "Firebase not configured" });
  const b = await readJson<{ email?: unknown }>(request);
  const email = String(b.email || "").trim().toLowerCase();
  if (!email.includes("@")) return Response.json({ ok: false, error: "Provide an email" }, { status: 400 });
  try {
    await adminDb().collection("subscribers").doc(crypto.createHash("sha256").update(email).digest("hex")).delete();
    return ok({ deleted: 1 });
  } catch (err) {
    return fail(err);
  }
}
