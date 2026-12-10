import { FieldValue } from "firebase-admin/firestore";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { parseUA } from "@/lib/ua";
import { identifyBot } from "@/lib/bots";
import { APP_RELEASE, WINDOWS_RELEASE } from "@/lib/appRelease";
import { countryFrom, dayKey } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SOURCES = new Set(["popup", "banner", "page", "footer", "update", "other"]);

/**
 * GET /api/app/download?src=popup|banner|page|footer|update[&platform=windows]
 * Counts the download (and where it came from), then redirects to the Android APK
 * or, with platform=windows, to the Windows installer.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const raw = (params.get("src") || "").toLowerCase();
  const src = SOURCES.has(raw) ? raw : "other";
  const windows = (params.get("platform") || "").toLowerCase() === "windows";
  const ua = request.headers.get("user-agent") || "";
  if (adminConfigured && ua && !identifyBot(ua) && parseUA(ua).device !== "bot") {
    try {
      const cc = countryFrom(request) || "unknown";
      const inc = FieldValue.increment(1);
      const db = adminDb();
      const day = windows
        ? { day: dayKey(), winDownloads: inc, winByCountry: { [cc]: inc }, winBySource: { [src]: inc } }
        : { day: dayKey(), apkDownloads: inc, dlByCountry: { [cc]: inc }, dlBySource: { [src]: inc } };
      const meta = windows
        ? { winDownloads: inc, winBySource: { [src]: inc }, lastWinDownload: FieldValue.serverTimestamp() }
        : { apkDownloads: inc, dlBySource: { [src]: inc }, lastDownload: FieldValue.serverTimestamp() };
      await Promise.all([
        db.collection("appDaily").doc(dayKey()).set(day, { merge: true }),
        db.collection("appMeta").doc("stats").set(meta, { merge: true }),
      ]);
    } catch {
      /* never block the download */
    }
  }
  const location = windows ? WINDOWS_RELEASE.url : APP_RELEASE.apkPath;
  return new Response(null, { status: 302, headers: { Location: location, "Cache-Control": "no-store" } });
}
