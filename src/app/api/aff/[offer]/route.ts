import { FieldValue } from "firebase-admin/firestore";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { identifyBot } from "@/lib/bots";
import { dayKey } from "@/lib/appApi";
import { getAffiliate, headerCountry } from "@/lib/affiliateServer";
import { OFFER_KEYS, type OfferKey } from "@/lib/affiliate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PLACEMENT = /^[a-zA-Z0-9_-]{1,32}$/;

/**
 * GET /api/aff/<vpn|antivirus|adblock|antiscam>?p=<placement>
 * Counts the click (by offer, placement and country), then redirects to the partner's tracking
 * link with aff_sub=<placement> and aff_sub2=<country> so sales can be traced in the partner dashboard.
 */
export async function GET(request: Request, { params }: { params: Promise<{ offer: string }> }) {
  const { offer: raw } = await params;
  const offer = (OFFER_KEYS as string[]).includes(raw) ? (raw as OfferKey) : "vpn";
  const p = new URL(request.url).searchParams.get("p") || "";
  const placement = PLACEMENT.test(p) ? p : "other";
  const cc = headerCountry(request) || "XX";
  const s = await getAffiliate();

  const ua = request.headers.get("user-agent") || "";
  if (adminConfigured && ua && !identifyBot(ua)) {
    try {
      const inc = FieldValue.increment(1);
      const db = adminDb();
      await Promise.all([
        db.collection("affiliateDaily").doc(dayKey()).set(
          { day: dayKey(), clicks: inc, byOffer: { [offer]: inc }, byPlacement: { [placement]: inc }, byCountry: { [cc]: inc } },
          { merge: true },
        ),
        db.collection("affiliateMeta").doc("stats").set(
          { clicks: inc, byOffer: { [offer]: inc }, byPlacement: { [placement]: inc }, lastClick: FieldValue.serverTimestamp() },
          { merge: true },
        ),
      ]);
    } catch {
      /* never block the redirect */
    }
  }

  const target = new URL(s.offers[offer].link);
  target.searchParams.set("aff_sub", placement);
  target.searchParams.set("aff_sub2", cc);
  return new Response(null, {
    status: 302,
    headers: { Location: target.toString(), "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}
