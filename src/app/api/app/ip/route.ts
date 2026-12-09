import { GET as ipLookup } from "@/app/api/ip/route";
import { ispBrand, KNOWN_ISP_DOMAINS } from "@/lib/isp";
import { providerSlug } from "@/lib/reviews";
import { SITE } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET /api/app/ip: same as /api/ip plus the provider brand the website uses
 * (name, slug, domain, logo), so app tests and reviews match the website's providers.
 */
export async function GET(request: Request) {
  const res = await ipLookup(request);
  const geo = (await res.json().catch(() => ({ ok: false }))) as Record<string, unknown>;
  if (!geo || geo.ok !== true) return Response.json({ ok: false }, { headers: { "Cache-Control": "no-store" } });
  const b = ispBrand(String(geo.isp || ""), String(geo.org || ""), String(geo.as || ""));
  const domain = b.domain && KNOWN_ISP_DOMAINS.has(b.domain) ? b.domain : null;
  return Response.json(
    {
      ...geo,
      brand: {
        name: b.name,
        slug: b.name ? providerSlug(b.name) : "",
        domain: b.domain,
        logo: domain ? `${SITE}/api/isp-logo?d=${encodeURIComponent(domain)}` : "",
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
