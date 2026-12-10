"use client";

// Footer "Get our apps" block: Android and Windows apps (always shown), plus store badges
// (Google Play, App Store, Amazon) once their links are set in the admin settings.
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Play, ShoppingBag, Smartphone } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { lp, pick } from "@/i18n/config";
import { chromeMessages } from "@/i18n/messages/chrome";
import { appsMessages } from "@/i18n/messages/apps";
import { AndroidLogo, WindowsLogo } from "@/components/apps/PlatformArt";

type Stores = { appGooglePlay?: string; appApple?: string; appAmazon?: string };

export default function AppDownloads() {
  const locale = useLocale();
  const t = pick(appsMessages, locale).footer;
  const c = pick(chromeMessages, locale).apps;
  const [stores, setStores] = useState<Stores>({});

  useEffect(() => {
    fetch("/api/config", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setStores({ appGooglePlay: d?.appGooglePlay, appApple: d?.appApple, appAmazon: d?.appAmazon }))
      .catch(() => setStores({}));
  }, []);

  const badges = [
    { href: stores.appGooglePlay, top: c.googlePlayTop, label: "Google Play", Icon: Play },
    { href: stores.appApple, top: c.appleTop, label: "App Store", Icon: Smartphone },
    { href: stores.appAmazon, top: c.amazonTop, label: "Amazon Appstore", Icon: ShoppingBag },
  ].filter((b) => Boolean(b.href));

  const platforms = [
    { key: "android", m: t.android, Logo: AndroidLogo, tone: "text-emerald-400", ring: "hover:ring-emerald-400/40", page: lp(locale, "/app/android"), download: "/api/app/download?src=footer" },
    { key: "windows", m: t.windows, Logo: WindowsLogo, tone: "text-sky-400", ring: "hover:ring-sky-400/40", page: lp(locale, "/app/windows"), download: "/api/app/download?platform=windows&src=footer" },
  ];

  return (
    <section aria-labelledby="footer-apps-title" className="mt-14">
      <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(120%_160%_at_0%_0%,rgba(37,99,235,0.28)_0%,rgba(15,23,42,0.2)_45%,transparent_100%)] p-6 ring-1 ring-white/[0.08] sm:p-8 lg:p-10">
        <span aria-hidden="true" className="pointer-events-none absolute -end-20 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.25fr]">
          <div className="text-center lg:text-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300 [html[lang=ar]_&]:normal-case [html[lang=ar]_&]:tracking-normal">{t.eyebrow}</p>
            <h2 id="footer-apps-title" className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {t.title}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-pretty text-sm leading-relaxed text-slate-400 lg:mx-0">{t.text}</p>
            <Link href={lp(locale, "/app")} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
              {t.all}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {platforms.map(({ key, m, Logo, tone, ring, page, download }) => (
              <div key={key} className={`flex flex-col rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/[0.08] transition ${ring}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.07] ring-1 ring-white/10">
                    <Logo className={`h-6 w-6 ${tone}`} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-white">{m.name}</p>
                    <p className="truncate text-xs text-slate-400">{m.sub}</p>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <a href={download} className="inline-flex h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-4 text-sm font-bold text-slate-900 transition hover:bg-slate-100">
                    <Logo className={`h-4 w-4 ${key === "windows" ? "text-sky-500" : "text-emerald-500"}`} />
                    {m.get}
                  </a>
                  <Link href={page} className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-semibold text-slate-300 ring-1 ring-inset ring-white/15 transition hover:bg-white/10 hover:text-white">
                    {t.details}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {badges.length > 0 && (
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3 border-t border-white/[0.07] pt-6 lg:justify-start">
            {badges.map(({ href, top, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2.5 rounded-xl bg-black/40 px-4 py-2 text-white ring-1 ring-inset ring-white/15 transition hover:-translate-y-0.5 hover:bg-black/60"
              >
                <Icon className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <span className="flex flex-col text-start leading-tight">
                  <span className="text-[10px] font-medium text-slate-300">{top}</span>
                  <span className="text-sm font-bold">{label}</span>
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
