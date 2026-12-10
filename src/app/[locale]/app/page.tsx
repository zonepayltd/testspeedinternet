import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, History, MousePointerClick, ShieldCheck } from "lucide-react";
import SectionHead from "@/components/marketing/SectionHead";
import FaqList from "@/components/marketing/FaqList";
import JsonLd, { faqJsonLd } from "@/components/marketing/JsonLd";
import AppCrumbs from "@/components/apps/AppCrumbs";
import { AndroidLogo, DesktopMockup, PhoneMockup, WindowsLogo } from "@/components/apps/PlatformArt";
import { LOCALE_META, lp, pick } from "@/i18n/config";
import { localeFromParams, pageMetadata } from "@/i18n/server";
import { appsMessages } from "@/i18n/messages/apps";
import { appPageMessages } from "@/i18n/messages/app";
import { COMPANY } from "@/lib/company";
import { APP_RELEASE, WINDOWS_RELEASE } from "@/lib/appRelease";

const PATH = "/app";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = pick(appsMessages, locale).hub;
  return pageMetadata({ locale, path: PATH, title: t.meta.title, description: t.meta.description, keywords: t.meta.keywords });
}

const WHY_ICONS = [MousePointerClick, ShieldCheck, History];

export default async function AppsHubPage({ params }: Props) {
  const locale = await localeFromParams(params);
  const all = pick(appsMessages, locale);
  const t = all.hub;
  const phone = pick(appPageMessages, locale).phone;
  const inLanguage = LOCALE_META[locale].htmlLang;

  const crumbs = [{ href: lp(locale, "/"), label: COMPANY.brand }, { label: t.crumb }];
  const platforms = [
    {
      key: "android",
      m: t.android,
      href: lp(locale, "/app/android"),
      download: "/api/app/download?src=page",
      meta: t.android.meta.replace("{min}", APP_RELEASE.minAndroid).replace("{size}", String(APP_RELEASE.sizeMb)),
      Logo: AndroidLogo,
      tone: "text-emerald-400",
      glow: "bg-emerald-500/20",
      art: <PhoneMockup t={phone} className="w-[250px]" />,
    },
    {
      key: "windows",
      m: t.windows,
      href: lp(locale, "/app/windows"),
      download: "/api/app/download?platform=windows&src=page",
      meta: t.windows.meta.replace("{size}", String(WINDOWS_RELEASE.sizeMb)),
      Logo: WindowsLogo,
      tone: "text-sky-400",
      glow: "bg-sky-500/20",
      art: <DesktopMockup t={all.windows.window} className="max-w-[440px]" />,
    },
  ];

  const listJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.meta.title,
    itemListElement: platforms.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${COMPANY.siteUrl}${p.href}`, name: `${COMPANY.brand} ${p.m.name}` })),
  };
  const crumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${COMPANY.siteUrl}${c.href ?? lp(locale, PATH)}` })),
  };

  return (
    <>
      <JsonLd data={listJsonLd} />
      <JsonLd data={crumbJsonLd} />
      <JsonLd data={faqJsonLd(t.faq.items, inLanguage)} />

      {/* Hero + platforms */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(120%_120%_at_50%_0%,#1e3a8a_0%,#0b1023_45%,#05070f_100%)] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(70%_60%_at_50%_20%,black,transparent)]" />
        <div className="container max-w-6xl pb-20 pt-14 md:pb-24 md:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <AppCrumbs crumbs={crumbs} />
            </div>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 ring-1 ring-inset ring-white/15">
              <Check className="h-3.5 w-3.5" aria-hidden="true" /> {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {t.hero.title}{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">{t.hero.highlight}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-300">{t.hero.subtitle}</p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {platforms.map(({ key, m, href, download, meta, Logo, tone, glow, art }) => (
              <article key={key} className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-white/[0.04] ring-1 ring-white/10 transition hover:bg-white/[0.06] hover:ring-white/20">
                <span aria-hidden="true" className={`pointer-events-none absolute -end-16 -top-16 h-56 w-56 rounded-full ${glow} blur-3xl`} />
                <div className="relative flex h-64 items-start justify-center overflow-hidden px-6 pt-8 [mask-image:linear-gradient(to_bottom,black_75%,transparent)] sm:h-72">
                  <div className="w-full transition-transform duration-500 group-hover:-translate-y-2">{art}</div>
                </div>
                <div className="relative flex flex-1 flex-col border-t border-white/10 bg-[#0a0f22]/60 p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                      <Logo className={`h-6 w-6 ${tone}`} />
                    </span>
                    <div>
                      <h2 className="text-xl font-extrabold">
                        <Link href={href} className="hover:underline">
                          {COMPANY.brand} {m.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-slate-400">{m.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-4 flex-1 text-pretty text-[15px] leading-relaxed text-slate-300">{m.desc}</p>
                  <p className="mt-3 text-xs text-slate-500"><bdi>{meta}</bdi></p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a href={download} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5">
                      <Logo className={`h-4 w-4 ${key === "windows" ? "text-sky-500" : "text-emerald-500"}`} />
                      {m.download}
                    </a>
                    <Link href={href} className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-semibold text-slate-200 ring-1 ring-inset ring-white/15 transition hover:bg-white/10 hover:text-white">
                      {m.more}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why an app */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl">
          <SectionHead title={t.why.title} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {t.why.items.map((w, i) => {
              const Icon = WHY_ICONS[i] ?? Check;
              return (
                <div key={w.title} className="rounded-3xl bg-white p-6 ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:ring-white/[0.08]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-500 text-white shadow-lg shadow-brand-600/25">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{w.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200/70 py-16 dark:border-white/[0.06] md:py-24">
        <div className="container max-w-3xl">
          <SectionHead title={t.faq.title} />
          <FaqList items={t.faq.items} className="mt-10" />
        </div>
      </section>
    </>
  );
}
