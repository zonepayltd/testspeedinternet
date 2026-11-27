import { getPublicStats } from "@/lib/publicStats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/public-stats → aggregated, anonymous audience stats for advertisers (see lib/publicStats.ts).
export async function GET() {
  const data = await getPublicStats();
  return Response.json(data, {
    headers: { "Cache-Control": "public, max-age=300, s-maxage=900, stale-while-revalidate=3600" },
  });
}
