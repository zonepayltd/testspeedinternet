import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { mapAd, inSchedule, isAppPlacement, type Ad } from "@/lib/adsModel";
import { APP_RELEASE, WINDOWS_RELEASE } from "@/lib/appRelease";
import { SITE, absUrl, localeParam } from "@/lib/appApi";
import { lp, pick, type Locale } from "@/i18n/config";
import { promoAdMessages } from "@/i18n/messages/promoAd";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const APP_TYPES = new Set(["image", "card", "text", "promo"]);

type AppAd = ReturnType<typeof toAppAd>;
type Slot = "appHome" | "appResults";

// Website placements used as fallback when an app slot has no ad of its own (in priority order).
const FALLBACK: Record<Slot, string[]> = {
  appHome: ["top", "inContent", "footer"],
  appResults: ["afterResults", "inArticle", "inContent"],
};

/** Built-in "advertise here" promo, so app banners are never empty. */
function houseAd(slot: Slot, locale: Locale): AppAd {
  const all = pick(promoAdMessages, locale);
  const product = slot === "appResults";
  const m = product ? all.product : all;
  return {
    id: slot === "appHome" ? "house-home" : "house-results",
    type: "promo",
    placement: slot,
    image: "",
    alt: "",
    title: `${m.titleLead} ${m.titleHighlight}`,
    description: m.text,
    buttonText: m.cta,
    link: absUrl(lp(locale, "/advertise")),
    variant: product ? "product" : "brand",
    order: 9999,
    fallback: true,
  };
}

function toAppAd(a: Ad, locale: Locale, slot?: Slot) {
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
    placement: (slot ?? a.placement) as string,
    image: absUrl(a.image),
    alt: a.alt,
    title,
    description,
    buttonText,
    link: absUrl(link),
    variant: a.type === "promo" ? a.variant : "",
    order: a.order,
    fallback: Boolean(slot),
  };
}

const usable = (a: Ad) =>
  a.type === "promo" ||
  (a.type === "image" && a.image && a.link) ||
  (a.type === "card" && a.image && a.title && a.link) ||
  (a.type === "text" && a.title && a.link);

/** GET /api/app/config?locale=xx: latest app releases (Android + Windows) + ads for the Android app. */
export async function GET(request: Request) {
  const locale = localeParam(request);
  const latest = {
    versionCode: APP_RELEASE.versionCode,
    versionName: APP_RELEASE.versionName,
    apkUrl: `${SITE}/api/app/download`,
    notes: APP_RELEASE.notes,
  };
  const windows = {
    version: WINDOWS_RELEASE.version,
    notes: WINDOWS_RELEASE.notes,
    url: `${SITE}/api/app/download?platform=windows&src=update`,
    sizeMb: WINDOWS_RELEASE.sizeMb,
  };
  let ads: AppAd[] = [];
  if (adminConfigured) {
    try {
      const now = Date.now();
      const snap = await adminDb().collection("ads").where("enabled", "==", true).get();
      const live = snap.docs
        .map((d) => mapAd(d.id, d.data()))
        .filter((a) => APP_TYPES.has(a.type) && inSchedule(a, now) && usable(a))
        .filter((a) => !a.locales.length || a.locales.includes(locale))
        .sort((a, b) => a.order - b.order || b.updatedAt - a.updatedAt);
      ads = live.filter((a) => isAppPlacement(a.placement)).map((a) => toAppAd(a, locale));
      for (const slot of ["appHome", "appResults"] as Slot[]) {
        if (ads.some((a) => a.placement === slot)) continue;
        // Website banners (desktop-only ads stay on the website).
        const web = FALLBACK[slot]
          .flatMap((pl) => live.filter((a) => a.placement === pl && a.device !== "desktop"))
          .filter((a, i, arr) => arr.findIndex((b) => b.id === a.id) === i);
        ads.push(...web.map((a) => toAppAd(a, locale, slot)));
      }
    } catch {
      ads = [];
    }
  }
  for (const slot of ["appHome", "appResults"] as Slot[]) {
    if (!ads.some((a) => a.placement === slot)) ads.push(houseAd(slot, locale));
  }
  return Response.json({ ok: true, site: SITE, latest, windows, ads }, { headers: { "Cache-Control": "public, max-age=60" } });
}
