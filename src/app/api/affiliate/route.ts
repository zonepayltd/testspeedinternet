import { getAffiliate, headerCountry } from "@/lib/affiliateServer";
import { OFFER_KEYS, type OfferKey, type PublicAffiliate } from "@/lib/affiliate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/affiliate: whether partner offers may be shown to this visitor, and where. */
export async function GET(request: Request) {
  const s = await getAffiliate();
  const countryCode = headerCountry(request);
  const blocked = Boolean(countryCode) && s.excludedCountries.includes(countryCode);
  const offers = Object.fromEntries(OFFER_KEYS.map((k) => [k, s.offers[k].enabled])) as Record<OfferKey, boolean>;
  const body: PublicAffiliate = {
    show: s.enabled && !blocked && OFFER_KEYS.some((k) => offers[k]),
    countryCode,
    offers,
    placements: s.placements,
    popupEveryHours: s.popupEveryHours,
  };
  // Depends on the visitor's country: private cache only.
  return Response.json(body, { headers: { "Cache-Control": "private, max-age=300" } });
}
