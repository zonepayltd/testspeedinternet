import { getPostBySlug } from "@/lib/posts";
import { categoryLabel } from "@/i18n/messages/blog";
import { lp } from "@/i18n/config";
import { SITE, absUrl, localeParam } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Markdown links and images: ](/path) → ](https://www.testspeedinternet.com/path)
const absolutize = (md: string) => md.replace(/\]\((\/[^)\s]*)/g, (_m, p: string) => `](${absUrl(p)}`).replace(/(src|href)="(\/[^"]*)"/g, (_m, a: string, p: string) => `${a}="${absUrl(p)}"`);

/** GET /api/app/post?slug=..&locale=xx: one article (markdown) for the app's reader. */
export async function GET(request: Request) {
  const locale = localeParam(request);
  const slug = new URL(request.url).searchParams.get("slug") || "";
  if (!/^[a-z0-9][a-z0-9-]{0,120}$/.test(slug)) return Response.json({ ok: false }, { status: 404 });
  const p = await getPostBySlug(slug, locale).catch(() => null);
  if (!p || p.status !== "published") return Response.json({ ok: false }, { status: 404 });
  return Response.json(
    {
      post: {
        slug: p.slug,
        title: p.title,
        description: p.description,
        category: p.category,
        categoryLabel: categoryLabel(p.category, locale),
        date: p.createdAt,
        readingMinutes: p.readingMinutes,
        cover: absUrl(p.coverImage),
        url: `${SITE}${lp(locale, `/blog/${p.slug}`)}`,
        content: absolutize(p.content),
        faq: p.faq,
      },
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
