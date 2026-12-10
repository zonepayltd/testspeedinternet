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

// Current Windows desktop app release (Electron, built in ../testspeedinternet-windows).
// The installer is too big for the website bundle, so it is a GitHub release asset:
// upload dist/TestSpeedInternet-Setup-<version>.exe to the release tagged windows-v<version>,
// then bump version here so installed apps offer the update.
export const WINDOWS_RELEASE = {
  version: "1.0.0",
  notes: "First Windows release: the full TestSpeedInternet speed test, account, history and tools in a desktop app.",
  /** Approximate installer size in MB. */
  sizeMb: 114,
  minWindows: "10",
  url: "https://github.com/zonepayltd/testspeedinternet/releases/download/windows-v1.0.0/TestSpeedInternet-Setup-1.0.0.exe",
} as const;
