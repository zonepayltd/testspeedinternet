import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Check, Download, Globe, History, Languages, ShieldCheck, Smartphone, UserX, Zap } from "lucide-react";
import AppCrumbs from "@/components/apps/AppCrumbs";
import { AndroidLogo, PhoneMockup, WindowsLogo } from "@/components/apps/PlatformArt";
import { appsMessages } from "@/i18n/messages/apps";
import SectionHead from "@/components/marketing/SectionHead";
import FaqList from "@/components/marketing/FaqList";
import JsonLd, { faqJsonLd } from "@/components/marketing/JsonLd";
import { LOCALE_META, lp, pick } from "@/i18n/config";
import { localeFromParams, pageMetadata } from "@/i18n/server";
import { appPageMessages } from "@/i18n/messages/app";
import { COMPANY } from "@/lib/company";
import { APP_RELEASE } from "@/lib/appRelease";

const PATH = "/app/android";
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
      <AndroidLogo className="h-6 w-6 text-emerald-500" />
      {label}
      <Download className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
    </a>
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

  const hub = pick(appsMessages, locale).hub;
  const crumbs = [
    { href: lp(locale, "/"), label: COMPANY.brand },
    { href: lp(locale, "/app"), label: hub.crumb },
    { label: hub.android.name },
  ];
  const crumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${COMPANY.siteUrl}${c.href ?? lp(locale, PATH)}` })),
  };
  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={crumbJsonLd} />
      <JsonLd data={faqJsonLd(faqs, inLanguage)} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(120%_120%_at_10%_0%,#1e3a8a_0%,#0b1023_45%,#05070f_100%)] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-24 top-10 -z-10 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="container grid max-w-6xl items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="text-center lg:text-start">
            <AppCrumbs crumbs={crumbs} />
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-inset ring-white/15">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" /> {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.title}{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">{t.hero.highlight}</span>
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
              href={lp(locale, "/app/windows")}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-sm font-medium text-slate-200 ring-1 ring-inset ring-white/10 transition hover:bg-white/10 hover:text-white"
            >
              <WindowsLogo className="h-4 w-4 text-sky-300" />
              {hub.windows.more}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
          <PhoneMockup t={t.phone} />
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
