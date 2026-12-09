import { FieldValue } from "firebase-admin/firestore";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { parseUA } from "@/lib/ua";
import { identifyBot } from "@/lib/bots";
import { APP_RELEASE } from "@/lib/appRelease";
import { countryFrom, dayKey } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/app/download: counts the APK download, then redirects to the file. */
export async function GET(request: Request) {
  const ua = request.headers.get("user-agent") || "";
  if (adminConfigured && ua && !identifyBot(ua) && parseUA(ua).device !== "bot") {
    try {
      const cc = countryFrom(request) || "unknown";
      const inc = FieldValue.increment(1);
      const db = adminDb();
      await Promise.all([
        db.collection("appDaily").doc(dayKey()).set({ day: dayKey(), apkDownloads: inc, dlByCountry: { [cc]: inc } }, { merge: true }),
        db.collection("appMeta").doc("stats").set({ apkDownloads: inc, lastDownload: FieldValue.serverTimestamp() }, { merge: true }),
      ]);
    } catch {
      /* never block the download */
    }
  }
  return new Response(null, { status: 302, headers: { Location: APP_RELEASE.apkPath, "Cache-Control": "no-store" } });
}
