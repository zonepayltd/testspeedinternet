import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { mapAd, inSchedule, isAppPlacement, type Ad } from "@/lib/adsModel";
import { APP_RELEASE } from "@/lib/appRelease";
import { SITE, absUrl, localeParam } from "@/lib/appApi";
import { lp, pick, type Locale } from "@/i18n/config";
import { promoAdMessages } from "@/i18n/messages/promoAd";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const APP_TYPES = new Set(["image", "card", "text", "promo"]);

function toAppAd(a: Ad, locale: Locale) {
  let { title, description, buttonText, link } = a;
  if (a.type === "promo") {
    const all = pick(promoAdMessages, locale);
    const m = a.variant === "product" ? all.product : all;
    title = title.trim() || `${m.titleLead} ${m.titleHighlight}`;
    description = description.trim() || m.text;
    buttonText = buttonText.trim() || m.cta;
    link = link.trim() || lp(locale, "/advertise");
  }
  return {
    id: a.id,
    type: a.type,
    placement: a.placement,
    image: absUrl(a.image),
    alt: a.alt,
    title,
    description,
    buttonText,
    link: absUrl(link),
    variant: a.type === "promo" ? a.variant : "",
    order: a.order,
  };
}

const usable = (a: Ad) =>
  a.type === "promo" ||
  (a.type === "image" && a.image && a.link) ||
  (a.type === "card" && a.image && a.title && a.link) ||
  (a.type === "text" && a.title && a.link);

/** GET /api/app/config?locale=xx: latest app release + ads for the Android app. */
export async function GET(request: Request) {
  const locale = localeParam(request);
  const latest = {
    versionCode: APP_RELEASE.versionCode,
    versionName: APP_RELEASE.versionName,
    apkUrl: `${SITE}/api/app/download`,
    notes: APP_RELEASE.notes,
  };
  let ads: ReturnType<typeof toAppAd>[] = [];
  if (adminConfigured) {
    try {
      const now = Date.now();
      const snap = await adminDb().collection("ads").where("enabled", "==", true).get();
      ads = snap.docs
        .map((d) => mapAd(d.id, d.data()))
        .filter((a) => isAppPlacement(a.placement) && APP_TYPES.has(a.type) && inSchedule(a, now) && usable(a))
        .filter((a) => !a.locales.length || a.locales.includes(locale))
        .sort((a, b) => a.order - b.order || b.updatedAt - a.updatedAt)
        .map((a) => toAppAd(a, locale));
    } catch {
      ads = [];
    }
  }
  return Response.json({ ok: true, site: SITE, latest, ads }, { headers: { "Cache-Control": "public, max-age=60" } });
}
