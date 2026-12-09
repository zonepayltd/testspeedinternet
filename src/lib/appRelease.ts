// Current Android app release. Bump these when you upload a new APK to
// public/app/testspeedinternet.apk, so installed apps can offer the update.
export const APP_RELEASE = {
  versionCode: 2,
  versionName: "2.0.0",
  /** Shown in the app's "update available" dialog. */
  notes: "New design with splash screen, faster speed test and banner ads.",
  /** Approximate APK size in MB (shown on the download page). */
  sizeMb: 19,
  /** Minimum Android version (Android 7.0, API 24). */
  minAndroid: "7.0",
  apkPath: "/app/testspeedinternet.apk",
} as const;
