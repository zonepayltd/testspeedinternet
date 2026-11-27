import { FieldValue } from "firebase-admin/firestore";
import { adminConfigured } from "@/lib/firebaseAdmin";
import { isEmail, normalizeEmail, rateLimit } from "@/lib/userAuth";
import { clientIp } from "@/lib/geo";
import { sendMail } from "@/lib/mailer";
import { siteLink } from "@/lib/emails";
import { isLocale, type Locale } from "@/i18n/config";
import { emailKey, newToken, subscribers, welcomeMail } from "./_lib";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// POST /api/newsletter  { email, locale, website (honeypot) }
//   → { ok: true, already?: true } | { ok: false, error: "email" | "tooMany" | "generic" }
// Single opt-in. Stored in subscribers/{sha256(email)}. A welcome email is attempted
// in the background when outgoing mail works (failures are ignored).
export async function POST(request: Request) {
  const json = (data: Record<string, unknown>, status = 200) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
  let b: { email?: unknown; locale?: unknown; website?: unknown };
  try {
    b = await request.json();
  } catch {
    return json({ ok: false, error: "generic" }, 400);
  }
  // Bots fill the hidden field: pretend it worked.
  if (String(b.website || "").trim()) return json({ ok: true });

  const email = normalizeEmail(String(b.email || ""));
  if (!isEmail(email)) return json({ ok: false, error: "email" }, 400);
  const locale: Locale = isLocale(b.locale) ? b.locale : "en";

  const ip = clientIp(request) || "unknown";
  if (!rateLimit(`newsletter:${ip}`, 8, 15 * 60_000)) return json({ ok: false, error: "tooMany" }, 429);
  if (!adminConfigured) return json({ ok: false, error: "generic" }, 503);

  const countryCode = (request.headers.get("x-vercel-ip-country") || request.headers.get("cf-ipcountry") || "").toUpperCase().slice(0, 2);

  try {
    const ref = subscribers().doc(emailKey(email));
    const snap = await ref.get();
    if (snap.exists && snap.get("status") === "active") return json({ ok: true, already: true });

    const token = (snap.exists && String(snap.get("unsubscribeToken") || "")) || newToken();
    await ref.set(
      {
        email,
        locale,
        source: snap.exists ? String(snap.get("source") || "footer") : "footer",
        status: "active",
        countryCode: countryCode || (snap.exists ? String(snap.get("countryCode") || "") : ""),
        unsubscribeToken: token,
        updatedAt: FieldValue.serverTimestamp(),
        unsubscribedAt: null,
        ...(snap.exists ? {} : { createdAt: FieldValue.serverTimestamp() }),
      },
      { merge: true },
    );

    // Welcome email: best effort, never blocks or fails the sign-up.
    const mail = welcomeMail(locale, siteLink(locale, "/blog", request), siteLink(locale, `/newsletter/unsubscribe?token=${encodeURIComponent(token)}`, request));
    sendMail({ to: email, ...mail }).catch(() => {});

    return json({ ok: true, resubscribed: snap.exists || undefined });
  } catch {
    return json({ ok: false, error: "generic" }, 500);
  }
}
