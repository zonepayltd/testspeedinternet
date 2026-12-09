// Current Android app release. Bump these when you upload a new APK to
// public/app/testspeedinternet.apk, so installed apps can offer the update.
export const APP_RELEASE = {
  versionCode: 3,
  versionName: "2.1.0",
  /** Shown in the app's "update available" dialog. */
  notes: "All-new app: accounts, provider reviews, IP risk score and the same speed test as the website.",
  /** Approximate APK size in MB (shown on the download page). */
  sizeMb: 21,
  /** Minimum Android version (Android 7.0, API 24). */
  minAndroid: "7.0",
  apkPath: "/app/testspeedinternet.apk",
} as const;
