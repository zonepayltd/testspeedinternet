import { FieldValue } from "firebase-admin/firestore";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { parseUA } from "@/lib/ua";
import { identifyBot } from "@/lib/bots";
import { APP_RELEASE } from "@/lib/appRelease";
import { countryFrom, dayKey } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SOURCES = new Set(["popup", "banner", "page", "footer", "other"]);

/** GET /api/app/download?src=popup|banner|page|footer: counts the APK download (and where it came from), then redirects to the file. */
export async function GET(request: Request) {
  const raw = (new URL(request.url).searchParams.get("src") || "").toLowerCase();
  const src = SOURCES.has(raw) ? raw : "other";
  const ua = request.headers.get("user-agent") || "";
  if (adminConfigured && ua && !identifyBot(ua) && parseUA(ua).device !== "bot") {
    try {
      const cc = countryFrom(request) || "unknown";
      const inc = FieldValue.increment(1);
      const db = adminDb();
      await Promise.all([
        db.collection("appDaily").doc(dayKey()).set({ day: dayKey(), apkDownloads: inc, dlByCountry: { [cc]: inc }, dlBySource: { [src]: inc } }, { merge: true }),
        db.collection("appMeta").doc("stats").set({ apkDownloads: inc, dlBySource: { [src]: inc }, lastDownload: FieldValue.serverTimestamp() }, { merge: true }),
      ]);
    } catch {
      /* never block the download */
    }
  }
  return new Response(null, { status: 302, headers: { Location: APP_RELEASE.apkPath, "Cache-Control": "no-store" } });
}
