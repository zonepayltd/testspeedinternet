import { listProviders } from "@/lib/reviews";
import { KNOWN_ISP_DOMAINS } from "@/lib/isp";
import { SITE } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/app/providers: provider directory for the app (providers with at least one review). */
export async function GET() {
  const list = await listProviders(300).catch(() => []);
  return Response.json(
    {
      ok: true,
      providers: list.map((p) => ({
        ...p,
        logo: p.domain && KNOWN_ISP_DOMAINS.has(p.domain) ? `${SITE}/api/isp-logo?d=${encodeURIComponent(p.domain)}` : "",
      })),
    },
    { headers: { "Cache-Control": "public, max-age=120" } },
  );
}
