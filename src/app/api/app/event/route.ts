import { randomUUID } from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb, adminConfigured } from "@/lib/firebaseAdmin";
import { countryFrom, dayKey, mapKey } from "@/lib/appApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EVENTS = new Set(["open", "screen", "test_completed", "ad_click", "share"]);
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e6 ? Math.round(v * 100) / 100 : null);

/**
 * POST /api/app/event: anonymous usage events from the Android app.
 * Body: { deviceId, event, screen?, appVersion, versionCode, os, sdk, model, manufacturer, locale,
 *         download?, upload?, ping?, jitter?, isp?, durationMs? }
 */
export async function POST(request: Request) {
  if (!adminConfigured) return Response.json({ ok: true });
  let b: Record<string, unknown>;
  try {
    b = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }
  const deviceId = str(b.deviceId, 64);
  const event = str(b.event, 20);
  if (!/^[A-Za-z0-9-]{8,64}$/.test(deviceId) || !EVENTS.has(event)) return Response.json({ ok: false }, { status: 400 });

  const cc = countryFrom(request);
  const info = {
    appVersion: str(b.appVersion, 20),
    versionCode: typeof b.versionCode === "number" && Number.isFinite(b.versionCode) ? Math.round(b.versionCode) : 0,
    os: str(b.os, 30) || "Android",
    sdk: typeof b.sdk === "number" && Number.isFinite(b.sdk) ? Math.round(b.sdk) : 0,
    model: str(b.model, 60),
    manufacturer: str(b.manufacturer, 40),
    locale: str(b.locale, 5),
  };
  const screen = event === "screen" ? mapKey(str(b.screen, 30)) : "";
  const today = dayKey();
  const inc = FieldValue.increment(1);
  const now = FieldValue.serverTimestamp();

  try {
    const db = adminDb();
    const devRef = db.collection("appDevices").doc(deviceId);
    const dayRef = db.collection("appDaily").doc(today);
    await db.runTransaction(async (tx) => {
      const snap = await tx.get(devRef);
      const isNew = !snap.exists;
      const firstToday = snap.get("lastActiveDay") !== today;
      const dev: Record<string, unknown> = { ...info, lastSeen: now, lastActiveDay: today };
      if (cc) dev.countryCode = cc;
      if (isNew) dev.firstSeen = now;
      if (event === "open") dev.opens = inc;
      if (event === "test_completed") dev.tests = inc;
      tx.set(devRef, dev, { merge: true });

      const day: Record<string, unknown> = { day: today };
      if (isNew) day.newDevices = inc;
      if (firstToday) {
        day.activeDevices = inc;
        day.byCountry = { [cc || "unknown"]: inc };
        day.byVersion = { [mapKey(info.appVersion || "unknown", 20)]: inc };
        day.byOs = { [mapKey(info.sdk ? `Android ${androidName(info.sdk)}` : info.os, 30)]: inc };
      }
      if (event === "open") day.opens = inc;
      if (event === "test_completed") day.tests = inc;
      if (event === "ad_click") day.adClicks = inc;
      if (event === "share") day.shares = inc;
      if (screen) day.screens = { [screen]: inc };
      tx.set(dayRef, day, { merge: true });
    });

    if (event === "test_completed") {
      // Also list app tests on the admin "Speed tests" page, shaped like website tests.
      await db
        .collection("tests")
        .doc(`app-${randomUUID()}`)
        .set({
          status: "completed",
          userId: null,
          startedAt: now,
          finishedAt: now,
          ts: now,
          visitorId: `app:${deviceId}`,
          mode: "full",
          path: "/app",
          locale: info.locale || "en",
          isp: str(b.isp, 160),
          ispBrand: "",
          ip: "",
          countryCode: cc,
          city: "",
          server: "",
          device: "mobile",
          os: "Android",
          browser: "TestSpeedInternet App",
          download: num(b.download),
          upload: num(b.upload),
          ping: num(b.ping),
          jitter: num(b.jitter),
          durationMs: num(b.durationMs),
          error: null,
          source: "app",
        });
    }
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false }, { status: 200 });
  }
}

/** API level → Android version name (for the admin "Android versions" list). */
function androidName(sdk: number): string {
  const map: Record<number, string> = { 24: "7.0", 25: "7.1", 26: "8.0", 27: "8.1", 28: "9", 29: "10", 30: "11", 31: "12", 32: "12L", 33: "13", 34: "14", 35: "15", 36: "16", 37: "17" };
  return map[sdk] || `API ${sdk}`;
}
