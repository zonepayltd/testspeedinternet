import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUp, BookOpen, Check, Download, Gauge, Globe, History, Info, Languages, Monitor, ShieldCheck, Smartphone, UserX, Zap } from "lucide-react";
import SectionHead from "@/components/marketing/SectionHead";
import FaqList from "@/components/marketing/FaqList";
import JsonLd, { faqJsonLd } from "@/components/marketing/JsonLd";
import { LOCALE_META, lp, pick } from "@/i18n/config";
import { localeFromParams, pageMetadata } from "@/i18n/server";
import { appPageMessages } from "@/i18n/messages/app";
import { COMPANY } from "@/lib/company";
import { APP_RELEASE, WINDOWS_RELEASE } from "@/lib/appRelease";

const PATH = "/app";
// Plain <a> (not next/link) so the download isn't prefetched or counted twice.
const DOWNLOAD = "/api/app/download";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = pick(appPageMessages, locale);
  return pageMetadata({ locale, path: PATH, title: t.meta.title, description: t.meta.description, keywords: t.meta.keywords });
}

const FEATURE_ICONS = [Zap, History, Globe, UserX, BookOpen, Languages];
const FEATURE_TONES = [
  "from-brand-500 to-cyan-400",
  "from-violet-500 to-fuchsia-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-400",
  "from-rose-500 to-pink-400",
  "from-sky-500 to-indigo-400",
];
const fill = (s: string) =>
  s.replace("{v}", APP_RELEASE.versionName).replace("{size}", String(APP_RELEASE.sizeMb)).replace("{min}", APP_RELEASE.minAndroid);

function DownloadButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={`${DOWNLOAD}?src=page`}
      className={`group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-slate-900 shadow-xl shadow-brand-950/30 ring-1 ring-white/60 transition-all hover:-translate-y-0.5 hover:shadow-2xl ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-emerald-500" fill="currentColor" aria-hidden="true">
        <path d="M17.6 9.48l1.84-3.18a.4.4 0 00-.7-.4l-1.86 3.22a11.4 11.4 0 00-9.76 0L5.26 5.9a.4.4 0 10-.7.4L6.4 9.48A10.8 10.8 0 001 18h22a10.8 10.8 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
      </svg>
      {label}
      <Download className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
    </a>
  );
}

const fillWin = (s: string) =>
  s.replace("{v}", WINDOWS_RELEASE.version).replace("{size}", String(WINDOWS_RELEASE.sizeMb)).replace("{min}", WINDOWS_RELEASE.minWindows);

function WindowsLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M3 5.1 10.4 4v7.2H3V5.1zm0 13.8 7.4 1.1v-7.1H3v6zm8.3 1.2L21 21.5V12.9h-9.7v7.2zm0-16.2v7.3H21V2.5l-9.7 1.4z" />
    </svg>
  );
}

function WindowsButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={`${DOWNLOAD}?platform=windows&src=page`}
      className={`group inline-flex items-center justify-center gap-3 rounded-2xl bg-white/10 px-6 py-3.5 text-base font-bold text-white ring-1 ring-inset ring-white/25 transition-all hover:-translate-y-0.5 hover:bg-white/15 ${className}`}
    >
      <WindowsLogo className="h-5 w-5 text-sky-300" />
      {label}
    </a>
  );
}

/** Phone mockup with a speed gauge, drawn in CSS + SVG. */
function PhoneMockup({ t }: { t: (typeof appPageMessages)["en"]["phone"] }) {
  const R = 78;
  const C = Math.PI * R * 1.5; // 270° arc
  return (
    <div className="relative mx-auto w-[260px] sm:w-[290px]" aria-hidden="true">
      <div className="absolute -inset-10 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="relative rounded-[2.75rem] bg-slate-900 p-2.5 shadow-2xl shadow-black/50 ring-1 ring-white/15">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-[radial-gradient(120%_80%_at_50%_0%,#1e3a8a_0%,#0b1023_60%)] px-5 pb-6 pt-8" dir="ltr">
          <div className="absolute left-1/2 top-2.5 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-900" />
          <div className="flex items-center justify-between text-[11px] font-semibold text-white/80">
            <span className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5 text-cyan-300" /> TestSpeedInternet</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400" />
          </div>
          <svg viewBox="0 0 200 180" className="mx-auto mt-4 w-full">
            <defs>
              <linearGradient id="app-g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#22d3ee" />
                <stop offset="1" stopColor="#6366f1" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${C} 999`} transform="rotate(135 100 100)" />
            <circle cx="100" cy="100" r={R} fill="none" stroke="url(#app-g)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${C * 0.68} 999`} transform="rotate(135 100 100)" className="motion-safe:animate-[pulse_3s_ease-in-out_infinite]" />
            <text x="100" y="104" textAnchor="middle" fontSize="38" fontWeight="800" fill="#fff">286.4</text>
            <text x="100" y="126" textAnchor="middle" fontSize="12" fill="#94a3b8">{t.unit}</text>
            <text x="100" y="168" textAnchor="middle" fontSize="11" fill="#67e8f9">{t.status}</text>
          </svg>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              [t.download, "286", ArrowDown, "text-cyan-300"],
              [t.upload, "94.2", ArrowUp, "text-violet-300"],
              [t.ping, "12", Zap, "text-emerald-300"],
            ].map(([label, v, Icon, c]) => {
              const I = Icon as typeof ArrowDown;
              return (
                <div key={label as string} className="rounded-xl bg-white/[0.06] px-1 py-2 ring-1 ring-white/10">
                  <I className={`mx-auto h-3.5 w-3.5 ${c}`} />
                  <p className="mt-1 text-sm font-bold text-white">{v as string}</p>
                  <p className="text-[9px] uppercase tracking-wide text-white/50">{label as string}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/[0.05] px-3 py-2 text-[10px] text-white/60 ring-1 ring-white/10">
            <Globe className="h-3.5 w-3.5 text-sky-300" /> {t.server}
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function AppPage({ params }: Props) {
  const locale = await localeFromParams(params);
  const t = pick(appPageMessages, locale);
  const inLanguage = LOCALE_META[locale].htmlLang;
  const url = `${COMPANY.siteUrl}${lp(locale, PATH)}`;
  const faqs = t.faq.items;

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: COMPANY.brand,
    operatingSystem: `Android ${APP_RELEASE.minAndroid}+`,
    applicationCategory: "UtilitiesApplication",
    softwareVersion: APP_RELEASE.versionName,
    fileSize: `${APP_RELEASE.sizeMb}MB`,
    downloadUrl: `${COMPANY.siteUrl}${DOWNLOAD}`,
    installUrl: url,
    url,
    inLanguage,
    description: t.meta.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: COMPANY.brand, url: COMPANY.siteUrl },
  };

  const windowsJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${COMPANY.brand} for Windows`,
    operatingSystem: `Windows ${WINDOWS_RELEASE.minWindows}, Windows 11`,
    applicationCategory: "UtilitiesApplication",
    softwareVersion: WINDOWS_RELEASE.version,
    fileSize: `${WINDOWS_RELEASE.sizeMb}MB`,
    downloadUrl: `${COMPANY.siteUrl}${DOWNLOAD}?platform=windows`,
    url: `${url}#windows`,
    inLanguage,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: COMPANY.brand, url: COMPANY.siteUrl },
  };

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={windowsJsonLd} />
      <JsonLd data={faqJsonLd(faqs, inLanguage)} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(120%_120%_at_10%_0%,#1e3a8a_0%,#0b1023_45%,#05070f_100%)] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-24 top-10 -z-10 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="container grid max-w-6xl items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-inset ring-white/15">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" /> {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.title}{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">{t.hero.highlight}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-300 lg:mx-0">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <DownloadButton label={t.hero.download} className="w-full sm:w-auto" />
              <WindowsButton label={t.windows.page.download} className="w-full sm:w-auto" />
              <Link href={`${lp(locale, "/")}#speed-test`} className="text-sm font-semibold text-slate-300 underline-offset-4 hover:text-white hover:underline">
                {t.hero.web}
              </Link>
            </div>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400 lg:justify-start">
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> {t.hero.free}</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> <bdi>{fill(t.hero.meta)}</bdi></span>
            </p>
          </div>
          <PhoneMockup t={t.phone} />
        </div>
      </section>

      {/* Windows */}
      <section id="windows" className="scroll-mt-20 border-b border-slate-200/70 py-16 dark:border-white/[0.06] md:py-20">
        <div className="container max-w-5xl">
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08] sm:p-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700 ring-1 ring-inset ring-sky-200 dark:bg-sky-400/10 dark:text-sky-200 dark:ring-sky-400/20">
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" /> {t.windows.page.eyebrow}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{t.windows.page.title}</h2>
              <p className="mt-3 text-pretty leading-relaxed text-slate-600 dark:text-slate-300">{t.windows.page.text}</p>
              <a
                href={`${DOWNLOAD}?platform=windows&src=page`}
                className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <WindowsLogo className="h-5 w-5" />
                {t.windows.page.download}
                <Download className="h-5 w-5 text-white/70" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400"><bdi>{fillWin(t.windows.page.meta)}</bdi></p>
              <p className="mt-4 flex items-start gap-2 rounded-2xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 ring-1 ring-slate-900/[0.05] dark:bg-white/[0.04] dark:text-slate-300 dark:ring-white/[0.06]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                {t.windows.page.note}
              </p>
            </div>
            <div className="relative hidden md:block" aria-hidden="true">
              <div className="absolute -inset-6 rounded-full bg-brand-500/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-2xl bg-[#0b1023] shadow-2xl ring-1 ring-slate-900/10 dark:ring-white/15">
                <div className="flex h-7 items-center gap-2 border-b border-white/10 bg-white/[0.04] px-3" dir="ltr">
                  <span className="text-[10px] font-semibold text-white/70">TestSpeedInternet</span>
                  <span className="ms-auto text-[10px] text-white/40">— ▢ ✕</span>
                </div>
                <div className="bg-[radial-gradient(120%_90%_at_30%_0%,#1e3a8a_0%,#0b1023_65%)] px-6 py-8 text-center" dir="ltr">
                  <p className="text-5xl font-extrabold text-white">286<span className="ms-1 text-base font-semibold text-slate-400">Mbps</span></p>
                  <p className="mt-2 text-xs text-cyan-300">{t.phone.status}</p>
                  <div className="mx-auto mt-5 grid max-w-[220px] grid-cols-3 gap-2 text-[10px] text-white/60">
                    <span className="rounded-lg bg-white/[0.06] py-1.5">↓ 286</span>
                    <span className="rounded-lg bg-white/[0.06] py-1.5">↑ 94.2</span>
                    <span className="rounded-lg bg-white/[0.06] py-1.5">12 ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl">
          <SectionHead title={t.features.title} intro={t.features.intro} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((f, i) => {
              const Icon = FEATURE_ICONS[i] ?? Zap;
              return (
                <div key={f.title} className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] transition-all duration-300 hover:-translate-y-1 dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08]">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${FEATURE_TONES[i]} text-white shadow-lg`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Install steps */}
      <section className="border-y border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/[0.06] dark:bg-ink-900/40 md:py-24">
        <div className="container max-w-5xl">
          <SectionHead title={t.install.title} intro={t.install.intro} />
          <ol className="mt-12 grid gap-5 md:grid-cols-2">
            {t.install.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-base font-extrabold text-white shadow-lg shadow-brand-600/30">{i + 1}</span>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{fill(s.desc)}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">{t.install.note}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <SectionHead title={t.faq.title} />
          <FaqList items={faqs} className="mt-10" />
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(120%_140%_at_0%_0%,#1e3a8a_0%,#0f1b3d_45%,#070d22_100%)] px-6 py-12 text-center text-white ring-1 ring-white/10 sm:px-12">
            <span aria-hidden="true" className="pointer-events-none absolute -end-16 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
            <h2 className="relative text-balance text-3xl font-extrabold">{t.cta.title}</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-slate-300">{t.cta.text}</p>
            <DownloadButton label={t.hero.download} className="relative mt-8" />
          </div>
        </div>
      </section>
    </>
  );
}
