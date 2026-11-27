import { adminConfigured } from "@/lib/firebaseAdmin";
import { unsubscribeByToken } from "../_lib";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET|POST /api/newsletter/unsubscribe?token=… → { ok }  (also used for one-click List-Unsubscribe)
async function handle(request: Request) {
  const token = new URL(request.url).searchParams.get("token") || "";
  if (!adminConfigured) return Response.json({ ok: false }, { status: 503 });
  try {
    const ok = await unsubscribeByToken(token);
    return Response.json({ ok }, { status: ok ? 200 : 404, headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
export const GET = handle;
export const POST = handle;
