// Current Android app release. Bump these when you upload a new APK to
// public/app/testspeedinternet.apk, so installed apps can offer the update.
export const APP_RELEASE = {
  versionCode: 1,
  versionName: "1.0.0",
  /** Shown in the app's "update available" dialog. */
  notes: "First release: native speed test, history, IP tools, articles in 5 languages.",
  /** Approximate APK size in MB (shown on the download page). */
  sizeMb: 2,
  /** Minimum Android version (Android 7.0, API 24). */
  minAndroid: "7.0",
  apkPath: "/app/testspeedinternet.apk",
} as const;
