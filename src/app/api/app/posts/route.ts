import { getPublishedPosts } from "@/lib/posts";
import { categoryLabel } from "@/i18n/messages/blog";
import { absUrl, localeParam } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/app/posts?locale=xx: article list for the app's "Learn" tab. */
export async function GET(request: Request) {
  const locale = localeParam(request);
  const posts = await getPublishedPosts(locale).catch(() => []);
  return Response.json(
    {
      posts: posts.map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt || p.description,
        category: p.category,
        categoryLabel: categoryLabel(p.category, locale),
        date: p.createdAt,
        readingMinutes: p.readingMinutes,
        cover: absUrl(p.coverImage),
      })),
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
