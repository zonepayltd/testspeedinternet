"use client";

// "Get the app" promotion for website visitors on Android phones and Windows PCs
// (never inside our apps, never for bots). Only a slim, non-intrusive bottom banner:
// no full-screen view, so it never gets in the way of the visitor.
//  - Title names the visitor's device when known ("Get the free app for your Redmi Note 13").
//  - Waits for the cookie choice, never shares a page view with the ad interstitial,
//    and skips /app, /admin and /account. Closing it hides it for 7 days.
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/client";
import { pick, splitLocale } from "@/i18n/config";
import { appPageMessages } from "@/i18n/messages/app";
import { AppBannerView } from "@/components/AndroidAppBanner";
import { detectDeviceName, detectPlatform, type AppPlatform } from "@/lib/deviceName";

const CONSENT_KEY = "tsi_consent";
const BANNER_KEY = "tsi-app-banner";
const BANNER_HIDE = 7 * 24 * 3600_000;
const DELAY = 2500;

const ls = {
  get(k: string) {
    try {
      return localStorage.getItem(k);
    } catch {
      return "blocked";
    }
  },
  set(k: string, v: string) {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* ignore */
    }
  },
};
const dismissed = () => Date.now() - Number(ls.get(BANNER_KEY) || 0) < BANNER_HIDE;

const downloadHref = (platform: AppPlatform) =>
  platform === "windows" ? "/api/app/download?platform=windows&src=banner" : "/api/app/download?src=banner";

export default function AndroidInstallPrompt() {
  const locale = useLocale();
  const all = pick(appPageMessages, locale);
  const { path } = splitLocale(usePathname() || "/");
  const blocked = path === "/app" || path.startsWith("/app/") || path.startsWith("/admin") || path.startsWith("/account");
  const [platform, setPlatform] = useState<AppPlatform | null>(null);
  const [device, setDevice] = useState<string | null>(null);
  const [show, setShow] = useState(false);
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const p = detectPlatform();
    setPlatform(p);
    if (p) detectDeviceName(p).then(setDevice).catch(() => setDevice(null));
  }, []);

  useEffect(() => {
    const check = () => setConsented(Boolean(ls.get(CONSENT_KEY)));
    check();
    window.addEventListener("tsi:consent", check);
    return () => window.removeEventListener("tsi:consent", check);
  }, []);

  const open = useCallback(() => {
    if (document.documentElement.dataset.interstitial === "1" || dismissed()) return;
    document.documentElement.dataset.appBanner = "1";
    setShow(true);
  }, []);

  // Each page view: show the banner after a short delay (unless closed in the last 7 days).
  useEffect(() => {
    setShow(false);
    if (!consented || blocked || !platform) return;
    const timer = setTimeout(open, DELAY);
    return () => clearTimeout(timer);
  }, [consented, blocked, platform, path, open]);

  // Right after a speed test on the website.
  useEffect(() => {
    if (!consented || blocked || !platform) return;
    const onDone = () => setTimeout(open, 1800);
    window.addEventListener("tsi:test-complete", onDone);
    return () => window.removeEventListener("tsi:test-complete", onDone);
  }, [consented, blocked, platform, open]);

  useEffect(() => {
    if (!show) delete document.documentElement.dataset.appBanner;
  }, [show]);

  if (!platform || !show) return null;
  const msgs = platform === "windows" ? all.windows : all;
  const title = device ? msgs.prompt.titleDevice.replace("{device}", device) : msgs.banner.title;

  return (
    <AppBannerView
      t={{ ...msgs.banner, title }}
      platform={platform}
      href={downloadHref(platform)}
      onClose={() => {
        ls.set(BANNER_KEY, String(Date.now()));
        setShow(false);
      }}
      onGet={() => {
        ls.set(BANNER_KEY, String(Date.now()));
        setShow(false);
      }}
    />
  );
}
