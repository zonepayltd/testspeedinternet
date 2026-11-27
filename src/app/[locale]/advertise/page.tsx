import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BadgeCheck,
  Code2,
  CreditCard,
  Gauge,
  Globe2,
  Image as ImageIcon,
  LayoutTemplate,
  Megaphone,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  Target,
  Type,
  Zap,
  Handshake,
  LineChart,
  Mail,
  CheckCircle2,
  Calculator,
} from "lucide-react";
import FaqList from "@/components/marketing/FaqList";
import { StatsProvider } from "@/components/advertise/useStats";
import { getPublicStats } from "@/lib/publicStats";
import JsonLd, { faqJsonLd } from "@/components/marketing/JsonLd";
import HeroMap from "@/components/guide/HeroMap";
import IconBubble, { type BubbleTone } from "@/components/guide/IconBubble";
import HeroStats from "@/components/advertise/HeroStats";
import AudienceStats from "@/components/advertise/AudienceStats";
import PlacementsMock from "@/components/advertise/PlacementsMock";
import AudienceInsights from "@/components/advertise/AudienceInsights";
import CampaignEstimator from "@/components/advertise/CampaignEstimator";
import { GCARD, Glow, HOVER, SectionTitle } from "@/components/advertise/ui";
import { LOCALE_META, lp, pick } from "@/i18n/config";
import { localeFromParams, pageMetadata } from "@/i18n/server";
import { advertiseMessages, estimatorMessages, insightsMessages } from "@/i18n/messages/advertise";
import { COMPANY } from "@/lib/company";

const PATH = "/advertise";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = pick(advertiseMessages, locale);
  return pageMetadata({ locale, path: PATH, title: t.meta.title, description: t.meta.description, absoluteTitle: true });
}

const FORMAT_ICONS = [ImageIcon, CreditCard, Type, Code2, BadgeCheck];
const FORMAT_TONES: BubbleTone[] = ["blue", "violet", "amber", "rose", "green"];
const WHY_ICONS = [Target, Globe2, ShieldCheck, Zap, LineChart, Handshake];
const WHY_TONES: BubbleTone[] = ["blue", "green", "violet", "amber", "cyan", "rose"];

export default async function AdvertisePage({ params }: Props) {
  const locale = await localeFromParams(params);
  const t = pick(advertiseMessages, locale);
  const ins = pick(insightsMessages, locale);
  const est = pick(estimatorMessages, locale);
  const inLanguage = LOCALE_META[locale].htmlLang;
  const url = `${COMPANY.siteUrl}${lp(locale, PATH)}`;
  const contactHref = `${lp(locale, "/contact")}?topic=advertising#contact-form`;
  // Load the (hourly cached) stats here so charts render with the page, no loading flash.
  const initialStats = await getPublicStats().catch(() => null);

  return (
    <StatsProvider initial={initialStats}>
      <JsonLd data={faqJsonLd(t.faq.items, inLanguage)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: COMPANY.brand, item: `${COMPANY.siteUrl}${lp(locale, "/")}` },
            { "@type": "ListItem", position: 2, name: t.hero.eyebrow, item: url },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <HeroMap />
        <div className="container grid max-w-6xl items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
          <div className="text-center lg:text-start">
            <span className="eyebrow">
              <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.eyebrow}
            </span>
            <h1 className="h-display mt-5 text-balance">
              {t.hero.titleLead} <span className="text-gradient">{t.hero.titleHighlight}</span>
            </h1>
            <p className="lead mx-auto mt-5 max-w-xl text-pretty lg:mx-0">{t.hero.intro}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href={contactHref} className="btn-primary px-6 py-3 shadow-lg shadow-brand-600/25">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t.hero.cta}
              </Link>
              <a href="#audience" className="btn-secondary px-6 py-3">
                {t.hero.secondary}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <HeroStats t={t.hero} />
        </div>
      </section>

      {/* Live audience */}
      <section id="audience" className="scroll-mt-24 border-y border-slate-200/70 bg-gradient-to-b from-slate-50 to-white py-16 dark:border-white/[0.06] dark:from-ink-900/60 dark:to-ink-950 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle eyebrow={t.stats.eyebrow} icon={BarChart3} title={t.stats.title} intro={t.stats.intro} />
          <div className="mt-10 md:mt-12">
            <AudienceStats t={t.stats} />
            <AudienceInsights t={ins} />
          </div>
        </div>
      </section>

      {/* Campaign estimator */}
      <section id="estimator" className="scroll-mt-24 py-16 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle eyebrow={est.eyebrow} icon={Calculator} title={est.title3} intro={est.intro3} />
          <div className="mt-10 md:mt-12">
            <CampaignEstimator t={est} />
          </div>
        </div>
      </section>

      {/* Placements */}
      <section id="placements" className="scroll-mt-24 border-y border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/[0.06] dark:bg-ink-900/40 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle eyebrow={t.placements.eyebrow} icon={LayoutTemplate} title={t.placements.title} intro={t.placements.intro} />
          <div className="mt-12">
            <PlacementsMock t={t.placements} />
          </div>
        </div>
      </section>

      {/* Formats & targeting */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle eyebrow={t.formats.eyebrow} icon={Sparkles} title={t.formats.title} intro={t.formats.intro} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.formats.items.map((f, i) => (
              <div key={f.title} className={`${GCARD} ${HOVER} p-5`}>
                <Glow tone={FORMAT_TONES[i] ?? "blue"} />
                <span className="relative"><IconBubble icon={FORMAT_ICONS[i] ?? ImageIcon} tone={FORMAT_TONES[i] ?? "blue"} size="sm" /></span>
                <h3 className="relative mt-4 font-bold text-slate-900 dark:text-white">{f.title}</h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {([
              [t.formats.targetingTitle, t.formats.targeting, Target, "blue"],
              [t.formats.reportingTitle, t.formats.reporting, MousePointerClick, "green"],
            ] as const).map(([title, list, Icon, tone]) => (
              <div key={title} className={`${GCARD} p-6 sm:p-7`}>
                <Glow tone={tone} />
                <h3 className="relative flex items-center gap-3 text-lg font-bold text-slate-900 dark:text-white">
                  <IconBubble icon={Icon} tone={tone} size="sm" />
                  {title}
                </h3>
                <ul className="relative mt-5 space-y-3">
                  {list.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-16 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle eyebrow={t.why.eyebrow} icon={Gauge} title={t.why.title} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.why.items.map((w, i) => {
              const tone = WHY_TONES[i] ?? "blue";
              return (
                <div key={w.title} className={`${GCARD} ${HOVER} p-6`}>
                  <Glow tone={tone} />
                  <span className="relative"><IconBubble icon={WHY_ICONS[i] ?? Target} tone={tone} /></span>
                  <h3 className="relative mt-5 text-lg font-bold text-slate-900 dark:text-white">{w.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{w.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/[0.06] dark:bg-ink-900/40 md:py-24">
        <div className="container max-w-3xl">
          <SectionTitle title={t.faq.title} />
          <FaqList items={t.faq.items} className="mt-10" />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800 px-6 py-12 text-center text-white shadow-2xl shadow-brand-900/25 ring-1 ring-inset ring-white/10 sm:px-12 sm:py-16">
            <div aria-hidden="true" className="absolute -end-20 -top-24 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -start-10 h-64 w-64 rounded-full bg-indigo-400/25 blur-3xl" />
            <div className="relative">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25">
                <Megaphone className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">{t.cta.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-blue-100 sm:text-lg">{t.cta.text}</p>
              <Link href={contactHref} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition-transform hover:scale-[1.03]">
                {t.cta.button}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <p className="mt-4 text-sm text-blue-100">
                {t.cta.email.split("{email}")[0]}
                <a href={`mailto:${COMPANY.email}`} className="font-semibold text-white underline-offset-4 hover:underline" dir="ltr">
                  {COMPANY.email}
                </a>
                {t.cta.email.split("{email}")[1]}
              </p>
            </div>
          </div>
        </div>
      </section>
    </StatsProvider>
  );
}
