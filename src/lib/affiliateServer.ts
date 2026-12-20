import "server-only";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { DEFAULT_AFFILIATE, normalizeAffiliate, type AffiliateSettings } from "@/lib/affiliate";

// Affiliate settings in Firestore `config/affiliate`, cached for a minute.
let cache: AffiliateSettings | null = null;
let cacheAt = 0;
const TTL = 60_000;

export async function getAffiliate(): Promise<AffiliateSettings> {
  if (cache && Date.now() - cacheAt < TTL) return cache;
  if (!adminConfigured) return (cache = DEFAULT_AFFILIATE);
  try {
    const doc = await adminDb().collection("config").doc("affiliate").get();
    cache = normalizeAffiliate(doc.exists ? doc.data() : null);
  } catch {
    cache = cache ?? DEFAULT_AFFILIATE;
  }
  cacheAt = Date.now();
  return cache;
}

export async function saveAffiliate(s: AffiliateSettings): Promise<void> {
  await adminDb().collection("config").doc("affiliate").set(s);
  cache = null;
}

/** Visitor country from the edge headers (Vercel / Cloudflare). */
export function headerCountry(req: Request): string {
  return (req.headers.get("x-vercel-ip-country") || req.headers.get("cf-ipcountry") || "").toUpperCase().slice(0, 2);
}
