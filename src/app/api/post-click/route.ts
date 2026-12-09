import { adminConfigured } from "@/lib/firebaseAdmin";
import { parseUA } from "@/lib/ua";
import { identifyBot } from "@/lib/bots";
import { recordPostClick } from "@/lib/postStats";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** POST { slug, locale, href, text }: counts a click on a link inside a blog article. */
export async function POST(request: Request) {
  if (!adminConfigured) return Response.json({ ok: false });
  const ua = request.headers.get("user-agent") || "";
  if (parseUA(ua).device === "bot" || identifyBot(ua)) return Response.json({ ok: true });
  let body: { slug?: unknown; locale?: unknown; href?: unknown; text?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  try {
    const ok = await recordPostClick(str(body.slug), str(body.locale), str(body.href), str(body.text));
    return Response.json({ ok });
  } catch {
    return Response.json({ ok: false });
  }
}
