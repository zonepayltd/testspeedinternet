import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Binary,
  BookOpenCheck,
  Calculator,
  Cloud,
  Download,
  Gamepad2,
  Gauge,
  Globe,
  Home,
  Hourglass,
  Lightbulb,
  Router,
  Sparkles,
  Star,
  Timer,
  Tv,
  Upload,
  User,
  Users,
  Video,
  Wifi,
  Zap,
} from "lucide-react";
import FaqList from "@/components/marketing/FaqList";
import CtaBanner from "@/components/marketing/CtaBanner";
import JsonLd, { faqJsonLd } from "@/components/marketing/JsonLd";
import AdSlot from "@/components/ads/AdSlot";
import GuidePartnerBanner from "@/components/affiliate/GuidePartnerBanner";
import PostCard from "@/components/PostCard";
import GuideHero from "@/components/guide/GuideHero";
import IconBubble, { BUBBLE_TONES, type BubbleTone } from "@/components/guide/IconBubble";
import SpeedCalculator from "@/components/guide/SpeedCalculator";
import YourSpeed from "@/components/guide/YourSpeed";
import DownloadTimes from "@/components/guide/DownloadTimes";
import GuideToc from "@/components/guide/GuideToc";
import QuickAnswers from "@/components/guide/QuickAnswers";
import { LOCALE_META, lp, pick } from "@/i18n/config";
import { localeFromParams, pageMetadata } from "@/i18n/server";
import { guideMessages } from "@/i18n/messages/guide";
import { guideExtraMessages } from "@/i18n/messages/guideExtra";
import { guideQuickMessages } from "@/i18n/messages/guideQuick";
import { navMessages } from "@/i18n/messages/nav";
import { getPublishedPosts, type Post } from "@/lib/posts";
import { COMPANY } from "@/lib/company";

const PATH = "/guides/good-internet-speed";
// When this guide was last reviewed (shown on the page and in the Article schema).
const UPDATED = "2026-12-09";
const PUBLISHED = "2026-11-06";
// Related blog posts: articles about speed, WiFi, ping, streaming or gaming.
const RELATED_RE = /speed|mbps|wifi|wi-fi|ping|latency|stream|gaming|slow|router|fiber|upload|download/i;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  const t = pick(guideMessages, locale);
  return pageMetadata({
    locale,
    path: PATH,
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    absoluteTitle: true,
  });
}

const USE_ICONS = [Globe, Video, Tv, Gamepad2, Users, Cloud];
const USE_TONES: BubbleTone[] = ["blue", "violet", "rose", "green", "amber", "cyan"];
const FACTOR_ICONS = [Users, Upload, Timer, Router];
const HOUSE_ICONS = [User, Video, Tv, Home, Zap];
const TIER_COLORS = ["#f43f5e", "#f59e0b", "#3b82f6", "#10b981", "#06b6d4"];
// Bar widths for the household cards (download, upload), on a log-like scale.
const HOUSE_DOWN = [18, 34, 52, 74, 100];
const HOUSE_UP = [12, 22, 36, 58, 100];

// Ad spots on this page also use banners from these placements, so all of them show here.
const AD_FALLBACK: ("afterResults" | "inArticle" | "top" | "footer")[] = ["afterResults", "inArticle", "top", "footer"];


// One card style for the whole page: soft layered shadow, hairline ring, rounded.
const GCARD =
  "relative overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08]";
const HOVER = "transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-20px_rgba(37,99,235,0.28)] dark:hover:bg-white/[0.05]";
const FACTOR_TONES: BubbleTone[] = ["blue", "violet", "green", "amber"];
const GLOW: Record<BubbleTone, string> = {
  blue: "bg-brand-400/20", cyan: "bg-cyan-400/20", violet: "bg-violet-400/20", green: "bg-emerald-400/20", amber: "bg-amber-400/25", rose: "bg-rose-400/20",
};
const CHIP: Record<BubbleTone, string> = {
  blue: "bg-brand-50 text-brand-700 ring-brand-100 dark:bg-brand-400/10 dark:text-brand-300 dark:ring-brand-400/20",
  cyan: "bg-cyan-50 text-cyan-700 ring-cyan-100 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20",
  violet: "bg-violet-50 text-violet-700 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/20",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-100 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
  rose: "bg-rose-50 text-rose-700 ring-rose-100 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20",
};
/** Soft coloured light in a card corner. */
function Glow({ tone }: { tone: BubbleTone }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute -end-12 -top-12 h-36 w-36 rounded-full blur-3xl ${GLOW[tone]}`} />;
}

function SectionTitle({ eyebrow, icon: Icon, title, intro }: { eyebrow?: string; icon?: React.ComponentType<{ className?: string }>; title: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <span className="eyebrow">
          {Icon && <Icon className="h-3.5 w-3.5" />}
          {eyebrow}
        </span>
      )}
      <h2 className={`h-section text-balance ${eyebrow ? "mt-4" : ""}`}>{title}</h2>
      {intro && <p className="lead mt-3 text-pretty">{intro}</p>}
    </div>
  );
}

export default async function GoodSpeedPage({ params }: Props) {
  const locale = await localeFromParams(params);
  const t = pick(guideMessages, locale);
  const x = pick(guideExtraMessages, locale);
  const qa = pick(guideQuickMessages, locale);
  const nav = pick(navMessages, locale);
  const inLanguage = LOCALE_META[locale].htmlLang;
  const url = `${COMPANY.siteUrl}${lp(locale, PATH)}`;
  const testHref = `${lp(locale, "/")}#speed-test`;
  const tierLabels = t.tiers.items.map((i) => i.label);
  const posts = await getPublishedPosts(locale).catch(() => [] as Post[]);
  const related = posts.filter((p) => RELATED_RE.test(`${p.slug} ${p.title}`)).slice(0, 3);
  // Reading time from the page's own text (≈ 200 words per minute).
  const readMin = Math.max(3, Math.round(JSON.stringify([t, x]).split(/\s+/).length / 200));
  const dateLabel = new Intl.DateTimeFormat(inLanguage, { dateStyle: "long" }).format(new Date(UPDATED));
  const toc: [string, string][] = [
    ["summary", x.toc.summary],
    ["your-connection", x.toc.compare],
    ["calculator", x.toc.calculator],
    ["uses", x.toc.uses],
    ["speed-table", x.toc.table],
    ["is-my-speed-good", qa.toc],
    ["factors", x.toc.factors],
    ["download-time", x.toc.downloadTime],
    ["units", x.toc.units],
    ["glossary", x.toc.glossary],
    ["faq", x.toc.faq],
  ];
  const tools = [
    { key: "download", href: "/tools/download-speed-test", icon: Download, tone: "blue" },
    { key: "upload", href: "/tools/upload-speed-test", icon: Upload, tone: "violet" },
    { key: "ping", href: "/tools/ping-test", icon: Activity, tone: "green" },
    { key: "wifi", href: "/tools/wifi-speed-test", icon: Wifi, tone: "cyan" },
  ] as const;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: t.meta.title,
    description: t.meta.description,
    inLanguage,
    mainEntityOfPage: url,
    url,
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: { "@type": "Organization", name: COMPANY.brand, url: COMPANY.siteUrl },
    publisher: { "@type": "Organization", name: COMPANY.brand, url: COMPANY.siteUrl },
  };

  return (
    <>
      <JsonLd
        data={faqJsonLd(
          [
            ...t.faqs,
            ...qa.speeds.map((s) => ({ q: qa.question.replace("{n}", new Intl.NumberFormat(inLanguage).format(s.mbps)), a: s.a })),
            ...qa.more,
          ],
          inLanguage,
        )}
      />
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: nav.items.internet.title, item: `${COMPANY.siteUrl}${lp(locale, "/")}` },
            { "@type": "ListItem", position: 2, name: nav.items.guide.title, item: url },
          ],
        }}
      />

      <GuideHero
        eyebrow={t.hero.eyebrow}
        titleLead={t.hero.titleLead}
        titleHighlight={t.hero.titleHighlight}
        intro={t.hero.intro}
        cta={t.hero.cta}
        ctaHref={testHref}
        secondary={t.hero.secondary}
        updated={x.meta.updated.replace("{date}", dateLabel)}
        updatedIso={UPDATED}
        readTime={x.meta.readTime.replace("{n}", String(readMin))}
        reviewed={x.meta.reviewed}
        cardTitle={x.meta.gauge}
        labels={{ download: x.yourSpeed.download, upload: x.yourSpeed.upload, ping: x.yourSpeed.ping }}
        units={locale === "ru" ? { mbps: "Мбит/с", ms: "мс" } : locale === "de" ? { mbps: "Mbit/s", ms: "ms" } : { mbps: "Mbps", ms: "ms" }}
        goodFor={[t.uses.items[2].title, t.uses.items[3].title, t.uses.items[1].title]}
      />

      <GuideToc title={x.toc.title} items={toc} />

      {/* ───── Short answer + key takeaways ───── */}
      <section id="summary" className="scroll-mt-32 pt-14 md:pt-20">
        <div className="container grid max-w-6xl gap-6 lg:grid-cols-[1.15fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800 p-8 text-white shadow-xl shadow-brand-900/20 ring-1 ring-inset ring-white/10 sm:p-10">
            <div aria-hidden="true" className="absolute -end-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -start-16 h-60 w-60 rounded-full bg-indigo-400/25 blur-3xl" />
            <div className="relative">
              <h2 className="flex items-center gap-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 ring-1 ring-inset ring-white/25">
                  <Lightbulb className="h-5 w-5 text-amber-300" aria-hidden="true" />
                </span>
                {t.summary.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-blue-50 sm:text-xl sm:leading-relaxed">{t.summary.text}</p>
            </div>
          </div>

          <div className={`${GCARD} p-7 sm:p-8`}>
            <Glow tone="green" />
            <p className="relative flex items-center gap-3 text-lg font-bold text-slate-900 dark:text-white">
              <IconBubble icon={BookOpenCheck} tone="green" size="sm" />
              {x.takeaways.title}
            </p>
            <ol className="relative mt-6 space-y-4">
              {x.takeaways.items.map((item, i) => (
                <li key={item} className="flex gap-4">
                  <span className="tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-black text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">{i + 1}</span>
                  <span className="text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Tiers */}
        <div className="container mt-6 max-w-6xl">
          <div className={`${GCARD} p-6 sm:p-8`}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t.tiers.title}</h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.tiers.intro}</p>
              </div>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {t.tiers.items.map((tier, i) => (
                <li key={tier.range} className="relative overflow-hidden rounded-2xl p-4 ring-1 ring-inset ring-slate-900/[0.04] dark:ring-white/[0.06]" style={{ background: `linear-gradient(180deg, ${TIER_COLORS[i]}14, transparent 70%)` }}>
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: TIER_COLORS[i] }} />
                  <p className="text-xs font-bold uppercase tracking-wider [html[lang=ar]_&]:normal-case" style={{ color: TIER_COLORS[i] }}>{tier.label}</p>
                  <p className="tabular mt-1 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white"><bdi>{tier.range}</bdi></p>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600 dark:text-slate-400">{tier.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───── Your connection ───── */}
      <section id="your-connection" className="scroll-mt-32 py-14 md:py-20">
        <div className="container max-w-6xl">
          <YourSpeed t={x.yourSpeed} tierLabels={tierLabels} useTitles={t.uses.items.map((u) => u.title)} />
        </div>
      </section>

      <AdSlot placement="inContent" nth={0} fallback={AD_FALLBACK} className="container max-w-4xl pb-14" />

      {/* ───── Calculator ───── */}
      <section id="calculator" className="scroll-mt-32 border-y border-slate-200/70 bg-gradient-to-b from-slate-50 to-white py-16 dark:border-white/[0.06] dark:from-ink-900/60 dark:to-ink-950 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle eyebrow={x.toc.calculator} icon={Calculator} title={x.calc.title} intro={x.calc.intro} />
          <div className="mt-10 md:mt-12">
            <SpeedCalculator t={x.calc} tierLabels={tierLabels} />
          </div>
        </div>
      </section>

      {/* ───── Speed by activity ───── */}
      <section id="uses" className="scroll-mt-32 py-16 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle eyebrow={x.toc.uses} icon={Sparkles} title={t.uses.title} intro={t.uses.intro} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.uses.items.map((u, i) => {
              const tone = USE_TONES[i] ?? "blue";
              return (
                <div key={u.title} className={`${GCARD} ${HOVER} p-6`}>
                  <Glow tone={tone} />
                  <div className="relative flex items-start justify-between gap-3">
                    <IconBubble icon={USE_ICONS[i] ?? Gauge} tone={tone} />
                    <span className={`tabular rounded-full px-3 py-1 text-sm font-bold ring-1 ring-inset ${CHIP[tone]}`}>
                      <bdi>{u.speed}</bdi>
                    </span>
                  </div>
                  <h3 className="relative mt-5 text-lg font-bold text-slate-900 dark:text-white">{u.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{u.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── Speed by household ───── */}
      <section id="speed-table" className="scroll-mt-32 border-y border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/[0.06] dark:bg-ink-900/40 md:py-24">
        <div className="container max-w-5xl">
          <SectionTitle eyebrow={x.toc.table} icon={Home} title={t.table.title} intro={t.table.intro} />
          <div className={`${GCARD} mt-12 p-2 sm:p-3`}>
            <div className="hidden grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-8 px-5 pb-3 pt-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 md:grid [html[lang=ar]_&]:normal-case">
              <span>{t.table.cols[0]}</span>
              <span>{t.table.cols[1]}</span>
              <span>{t.table.cols[2]}</span>
            </div>
            <ul className="space-y-1">
              {t.table.rows.map((row, i) => {
                const Icon = HOUSE_ICONS[i] ?? Home;
                return (
                  <li key={row.use} className="grid items-center gap-4 rounded-2xl p-4 transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03] sm:px-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
                    <div className="flex items-center gap-4">
                      <IconBubble icon={Icon} tone={BUBBLE_TONES[i % BUBBLE_TONES.length]} size="sm" />
                      <p className="font-semibold text-slate-900 dark:text-white">{row.use}</p>
                    </div>
                    {([
                      [t.table.cols[1], row.down, HOUSE_DOWN[i], ArrowDown, "from-brand-500 to-cyan-400"],
                      [t.table.cols[2], row.up, HOUSE_UP[i], ArrowUp, "from-violet-500 to-fuchsia-400"],
                    ] as const).map(([label, value, w, Ic, grad]) => (
                      <div key={label}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 md:sr-only"><Ic className="h-3.5 w-3.5" aria-hidden="true" />{label}</span>
                          <span className="tabular text-base font-extrabold text-slate-900 dark:text-white"><bdi>{value}</bdi></span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.06]">
                          <div className={`h-full rounded-full bg-gradient-to-r ${grad} rtl:bg-gradient-to-l`} style={{ width: `${w}%` }} />
                        </div>
                      </div>
                    ))}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ───── Is my speed good? (quick answers) ───── */}
      <GuidePartnerBanner tracking="guide-good-speed" className="container max-w-6xl pt-16 md:pt-24" />

      <section id="is-my-speed-good" className="scroll-mt-32 py-16 md:py-24">
        <div className="container max-w-5xl">
          <SectionTitle eyebrow={qa.eyebrow} icon={Gauge} title={qa.title} intro={qa.intro} />
          <div className="mt-12">
            <QuickAnswers t={qa} tierLabels={tierLabels} testHref={testHref} />
          </div>
        </div>
      </section>

      <AdSlot placement="inContent" nth={1} fallback={AD_FALLBACK} className="container max-w-4xl" />

      {/* ───── What decides it ───── */}
      <section id="factors" className="scroll-mt-32 py-16 md:py-24">
        <div className="container max-w-5xl">
          <SectionTitle eyebrow={x.toc.factors} icon={Lightbulb} title={t.factors.title} />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {t.factors.items.map((f, i) => {
              const tone = FACTOR_TONES[i] ?? "blue";
              return (
                <div key={f.title} className={`${GCARD} ${HOVER} p-6 sm:p-7`}>
                  <Glow tone={tone} />
                  <span aria-hidden="true" className="tabular absolute bottom-3 end-5 text-6xl font-black leading-none text-slate-900/[0.05] dark:text-white/[0.05]">{String(i + 1).padStart(2, "0")}</span>
                  <div className="relative flex items-center gap-4">
                    <IconBubble icon={FACTOR_ICONS[i] ?? Gauge} tone={tone} />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{f.title}</h3>
                  </div>
                  <p className="relative mt-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── Download times ───── */}
      <section id="download-time" className="scroll-mt-32 border-y border-slate-200/70 bg-gradient-to-b from-slate-50 to-white py-16 dark:border-white/[0.06] dark:from-ink-900/60 dark:to-ink-950 md:py-24">
        <div className="container max-w-4xl">
          <SectionTitle eyebrow={x.toc.downloadTime} icon={Hourglass} title={x.downloadTime.title} intro={x.downloadTime.intro} />
          <div className="mt-10">
            <DownloadTimes t={x.downloadTime} />
          </div>
        </div>
      </section>

      {/* ───── Units ───── */}
      <section id="units" className="scroll-mt-32 py-16 md:py-24">
        <div className="container max-w-5xl">
          <div className={`${GCARD} grid gap-8 p-7 sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-12`}>
            <Glow tone="violet" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <IconBubble icon={Binary} tone="violet" />
                <h2 className="h-section !text-2xl sm:!text-3xl">{t.units.title}</h2>
              </div>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t.units.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="relative space-y-3 rounded-2xl bg-slate-50 p-5 dark:bg-white/[0.03]">
              {[
                ["100 Mbps", "≈ 12.5 MB/s"],
                ["500 Mbps", "≈ 62.5 MB/s"],
                ["1 Gbps", "≈ 125 MB/s"],
              ].map(([a, b]) => (
                <div key={a} className="flex items-center justify-between gap-3">
                  <span className="tabular flex-1 rounded-full bg-white py-2 text-center text-sm font-bold text-brand-700 shadow-sm ring-1 ring-inset ring-brand-100 dark:bg-brand-400/10 dark:text-brand-300 dark:ring-brand-400/20"><bdi>{a}</bdi></span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 rtl:rotate-180" />
                  <span className="tabular flex-1 rounded-full bg-white py-2 text-center text-sm font-bold text-violet-700 shadow-sm ring-1 ring-inset ring-violet-100 dark:bg-violet-400/10 dark:text-violet-300 dark:ring-violet-400/20"><bdi>{b}</bdi></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── Glossary ───── */}
      <section id="glossary" className="scroll-mt-32 border-y border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/[0.06] dark:bg-ink-900/40 md:py-24">
        <div className="container max-w-5xl">
          <SectionTitle eyebrow={x.toc.glossary} icon={BookOpenCheck} title={x.glossary.title} intro={x.glossary.intro} />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2">
            {x.glossary.items.map((g, i) => (
              <div key={g.term} className={`${GCARD} ${HOVER} flex gap-4 p-5`}>
                <span aria-hidden="true" className="w-1 shrink-0 rounded-full" style={{ background: TIER_COLORS[i % TIER_COLORS.length] }} />
                <div>
                  <dt className="text-base font-bold text-slate-900 dark:text-white">{g.term}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{g.text}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AdSlot placement="inContent" nth={2} fallback={AD_FALLBACK} className="container max-w-4xl pt-14" />

      {/* ───── FAQ ───── */}
      <section id="faq" className="scroll-mt-32 py-16 md:py-24">
        <div className="container max-w-3xl">
          <SectionTitle title={t.faqTitle} />
          <FaqList items={t.faqs} className="mt-10" />
        </div>
      </section>

      {/* ───── Related ───── */}
      <section className="border-t border-slate-200/70 bg-slate-50/70 py-16 dark:border-white/[0.06] dark:bg-ink-900/40 md:py-24">
        <div className="container max-w-6xl">
          <SectionTitle title={x.related.toolsTitle} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map(({ key, href, icon, tone }) => (
              <Link key={key} href={lp(locale, href)} className={`${GCARD} ${HOVER} group flex flex-col p-6`}>
                <Glow tone={tone} />
                <span className="relative"><IconBubble icon={icon} tone={tone} /></span>
                <span className="relative mt-5 font-bold text-slate-900 dark:text-white">{nav.items[key].title}</span>
                <span className="relative mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{nav.items[key].desc}</span>
                <ArrowRight className="relative mt-4 h-4 w-4 text-brand-600 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1 dark:text-brand-400" aria-hidden="true" />
              </Link>
            ))}
          </div>

          {related.length > 0 && (
            <>
              <div className="mt-16">
                <SectionTitle title={x.related.blogTitle} />
              </div>
              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {related.map((p) => <PostCard key={p.slug} post={p} locale={locale} />)}
              </div>
            </>
          )}

          <div className={`${GCARD} mt-16 flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:p-8`}>
            <Glow tone="amber" />
            <span className="relative"><IconBubble icon={Star} tone="amber" size="lg" /></span>
            <div className="relative flex-1">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{x.related.providersTitle}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{x.related.providersText}</p>
            </div>
            <Link href={lp(locale, "/providers")} className="btn-primary relative shrink-0">
              {x.related.providersCta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner title={t.cta.title} text={t.cta.text} button={t.cta.button} href={testHref} />
    </>
  );
}
