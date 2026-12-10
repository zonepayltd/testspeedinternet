import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BellRing, Check, Gauge, Globe, HardDrive, History, Info, LayoutGrid, Monitor, MousePointerClick, ShieldCheck } from "lucide-react";
import SectionHead from "@/components/marketing/SectionHead";
import FaqList from "@/components/marketing/FaqList";
import JsonLd, { faqJsonLd } from "@/components/marketing/JsonLd";
import AppCrumbs from "@/components/apps/AppCrumbs";
import { AndroidLogo, DesktopMockup, WindowsLogo } from "@/components/apps/PlatformArt";
import { LOCALE_META, lp, pick } from "@/i18n/config";
import { localeFromParams, pageMetadata } from "@/i18n/server";
import { appsMessages } from "@/i18n/messages/apps";
import { COMPANY } from "@/lib/company";
import { WINDOWS_RELEASE } from "@/lib/appRelease";

const PATH = "/app/windows";
// Plain <a> (not next/link) so the download isn't prefetched or counted twice.
const DOWNLOAD = "/api/app/download?platform=windows&src=page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = pick(appsMessages, locale).windows;
  return pageMetadata({ locale, path: PATH, title: t.meta.title, description: t.meta.description, keywords: t.meta.keywords });
}

const FEATURE_ICONS = [MousePointerClick, Gauge, History, Globe, LayoutGrid, BellRing];
const FEATURE_TONES = [
  "from-sky-500 to-cyan-400",
  "from-brand-500 to-indigo-400",
  "from-violet-500 to-fuchsia-400",
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-orange-400",
  "from-rose-500 to-pink-400",
];
const REQ_ICONS = [WindowsLogo, Monitor, HardDrive, ShieldCheck, History];

const fill = (s: string) =>
  s.replace("{v}", WINDOWS_RELEASE.version).replace("{size}", String(WINDOWS_RELEASE.sizeMb)).replace("{min}", WINDOWS_RELEASE.minWindows);

function DownloadButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <a
      href={DOWNLOAD}
      className={`group inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-slate-900 shadow-xl shadow-brand-950/30 ring-1 ring-white/60 transition-all hover:-translate-y-0.5 hover:shadow-2xl ${className}`}
    >
      <WindowsLogo className="h-5 w-5 text-sky-500" />
      {label}
      <ArrowRight className="h-5 w-5 rotate-90 text-slate-400 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
    </a>
  );
}

export default async function WindowsAppPage({ params }: Props) {
  const locale = await localeFromParams(params);
  const all = pick(appsMessages, locale);
  const t = all.windows;
  const inLanguage = LOCALE_META[locale].htmlLang;
  const url = `${COMPANY.siteUrl}${lp(locale, PATH)}`;

  const crumbs = [
    { href: lp(locale, "/"), label: COMPANY.brand },
    { href: lp(locale, "/app"), label: all.hub.crumb },
    { label: t.crumb },
  ];

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${COMPANY.brand} for Windows`,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Internet speed test",
    softwareVersion: WINDOWS_RELEASE.version,
    fileSize: `${WINDOWS_RELEASE.sizeMb}MB`,
    downloadUrl: `${COMPANY.siteUrl}/api/app/download?platform=windows`,
    installUrl: url,
    url,
    inLanguage,
    description: t.meta.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: COMPANY.brand, url: COMPANY.siteUrl },
  };
  const crumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${COMPANY.siteUrl}${c.href ?? lp(locale, PATH)}` })),
  };

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={crumbJsonLd} />
      <JsonLd data={faqJsonLd(t.faq.items, inLanguage)} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(120%_120%_at_90%_0%,#1e3a8a_0%,#0b1023_45%,#05070f_100%)] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -start-24 top-24 -z-10 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="container grid max-w-6xl items-center gap-14 py-16 md:py-24 lg:grid-cols-[1fr_1.05fr]">
          <div className="text-center lg:text-start">
            <AppCrumbs crumbs={crumbs} />
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-200 ring-1 ring-inset ring-white/15">
              <WindowsLogo className="h-3.5 w-3.5" /> {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {t.hero.title}{" "}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-300 to-violet-300 bg-clip-text text-transparent">{t.hero.highlight}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-slate-300 lg:mx-0">{t.hero.subtitle}</p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <DownloadButton label={t.hero.download} className="w-full sm:w-auto" />
              <Link href={`${lp(locale, "/")}#speed-test`} className="text-sm font-semibold text-slate-300 underline-offset-4 hover:text-white hover:underline">
                {t.hero.web}
              </Link>
            </div>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400 lg:justify-start">
              <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> {t.hero.free}</span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> <bdi>{fill(t.hero.meta)}</bdi></span>
            </p>
            <Link
              href={lp(locale, "/app/android")}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm font-medium text-slate-200 ring-1 ring-inset ring-white/10 transition hover:bg-white/10 hover:text-white"
            >
              <AndroidLogo className="h-4 w-4 text-emerald-300" />
              {t.android.text} {t.android.link}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
          <DesktopMockup t={t.window} />
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl">
          <SectionHead title={t.features.title} intro={t.features.intro} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((f, i) => {
              const Icon = FEATURE_ICONS[i] ?? Gauge;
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

      {/* Install + requirements */}
      <section className="border-y border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/[0.06] dark:bg-ink-900/40 md:py-24">
        <div className="container grid max-w-6xl gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{t.install.title}</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">{t.install.intro}</p>
            <ol className="mt-8 space-y-4">
              {t.install.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-base font-extrabold text-white shadow-lg shadow-brand-600/30">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{fill(s.desc)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
              {t.install.note}
            </p>
          </div>

          <aside className="h-fit rounded-3xl bg-white p-6 ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08] lg:sticky lg:top-24">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{t.requirements.title}</h2>
            <dl className="mt-5 divide-y divide-slate-200/80 dark:divide-white/[0.07]">
              {t.requirements.items.map((r, i) => {
                const Icon = REQ_ICONS[i] ?? Check;
                return (
                  <div key={r.label} className="flex gap-3 py-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 dark:bg-sky-400/10 dark:text-sky-300 dark:ring-sky-400/20">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 [html[lang=ar]_&]:normal-case [html[lang=ar]_&]:tracking-normal">{r.label}</dt>
                      <dd className="mt-0.5 text-sm font-medium text-slate-800 dark:text-slate-100">{r.value}</dd>
                    </div>
                  </div>
                );
              })}
            </dl>
            <a
              href={DOWNLOAD}
              className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition hover:brightness-110"
            >
              <WindowsLogo className="h-4 w-4" />
              {t.hero.download}
            </a>
            <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400"><bdi>{fill(t.hero.meta)}</bdi></p>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <SectionHead title={t.faq.title} />
          <FaqList items={t.faq.items} className="mt-10" />
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(120%_140%_at_0%_0%,#1e3a8a_0%,#0f1b3d_45%,#070d22_100%)] px-6 py-12 text-center text-white ring-1 ring-white/10 sm:px-12">
            <span aria-hidden="true" className="pointer-events-none absolute -end-16 -top-20 h-64 w-64 rounded-full bg-sky-500/25 blur-3xl" />
            <h2 className="relative text-balance text-3xl font-extrabold">{t.cta.title}</h2>
            <p className="relative mx-auto mt-3 max-w-xl text-slate-300">{t.cta.text}</p>
            <DownloadButton label={t.hero.download} className="relative mt-8" />
          </div>
        </div>
      </section>
    </>
  );
}
