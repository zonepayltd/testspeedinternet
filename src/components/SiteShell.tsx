"use client";

import InterstitialAd from "@/components/ads/InterstitialAd";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Tracker from "@/components/Tracker";
import ConsentBanner from "@/components/ConsentBanner";
import AndroidInstallPrompt from "@/components/AndroidInstallPrompt";
import VpnOfferModal from "@/components/affiliate/VpnOfferModal";
import { AdsProvider } from "@/components/ads/AdsContext";
import AdSlot from "@/components/ads/AdSlot";
import { LocaleProvider } from "@/i18n/client";
import { commonMessages } from "@/i18n/messages/common";
import type { Locale } from "@/i18n/config";

// Public pages get the marketing Header/Footer; /admin gets its own chrome.
export default function SiteShell({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return <>{children}</>;

  return (
    <LocaleProvider locale={locale}>
    <AdsProvider>
      <Tracker />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white"
      >
        {commonMessages[locale].skipToContent}
      </a>
      <Header />

      <div className="relative flex flex-1 flex-col">
        {/* Side ads, in the empty gutters beside the content, only on large screens
            (≥1536px) so they never cover it. They grow with the free space
            (160px → 300px) and stay in view while scrolling (sticky). */}
        <div className="pointer-events-none absolute bottom-0 start-4 top-36 z-40 hidden w-[min(340px,calc((100vw-72rem)/2-2rem))] 2xl:block">
          <div className="pointer-events-auto sticky top-24">
            <AdSlot placement="sidebarLeft" vertical label={false} />
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 end-4 top-36 z-40 hidden w-[min(340px,calc((100vw-72rem)/2-2rem))] 2xl:block">
          <div className="pointer-events-auto sticky top-24">
            <AdSlot placement="sidebarRight" vertical label={false} />
          </div>
        </div>

        {/* Top banner */}
        <AdSlot placement="top" className="container max-w-5xl px-4 py-4" />

        <main id="main" className="flex-1">
          {children}
        </main>

        {/* Footer banner */}
        <AdSlot placement="footer" className="container max-w-5xl px-4 py-4" />
      </div>

      <Footer />
      <ConsentBanner />
      <AndroidInstallPrompt />
      <VpnOfferModal />
      <InterstitialAd />
    </AdsProvider>
    </LocaleProvider>
  );
}
