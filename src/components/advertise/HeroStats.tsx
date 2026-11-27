"use client";

// Headline numbers in the advertise hero (live from /api/public-stats).
import { useEffect, useMemo, useState } from "react";
import { Activity, Eye, Globe2, Users } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { LOCALE_META } from "@/i18n/config";
import type { AdvertiseMessages } from "@/i18n/messages/advertise";
import IconBubble, { type BubbleTone } from "@/components/guide/IconBubble";
import { usePublicStats } from "./useStats";

export default function HeroStats({ t }: { t: AdvertiseMessages["hero"] }) {
  const locale = useLocale();
  const lang = LOCALE_META[locale].htmlLang;
  const nf = useMemo(() => new Intl.NumberFormat(lang, { notation: "compact", maximumFractionDigits: 1 }), [lang]);
  const { data, loading } = usePublicStats();

  const items: { label: string; value: number | undefined; icon: typeof Users; tone: BubbleTone }[] = [
    { label: t.chips.visitors, value: data?.last30.visitors, icon: Users, tone: "blue" },
    { label: t.chips.pageViews, value: data?.last30.pageViews, icon: Eye, tone: "violet" },
    { label: t.chips.countries, value: data?.last30.countries, icon: Globe2, tone: "green" },
    { label: t.chips.speedTests, value: data?.last30.speedTests, icon: Activity, tone: "amber" },
  ];
  // The visitor's local time is only known in the browser: fill it in after mount
  // (the server can't know their time zone, which would cause a hydration mismatch).
  const [time, setTime] = useState("");
  useEffect(() => {
    if (data) setTime(new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }).format(data.generatedAt));
  }, [data, lang]);

  return (
    <div className="w-full">
      <ul className="grid grid-cols-2 gap-3 sm:gap-4">
        {items.map(({ label, value, icon, tone }) => (
          <li key={label} className="rounded-2xl bg-white/70 p-4 shadow-[0_12px_32px_-18px_rgba(15,23,42,0.25)] ring-1 ring-slate-900/[0.06] backdrop-blur-md dark:bg-white/[0.04] dark:ring-white/10 sm:p-5">
            <IconBubble icon={icon} tone={tone} size="sm" />
            <p className="tabular mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {loading ? <span className="inline-block h-7 w-20 animate-pulse rounded-md bg-slate-200/80 dark:bg-white/10" /> : value != null ? nf.format(value) : "–"}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm">{label}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400 lg:justify-start">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        {data ? t.live.replace("{time}", time) : " "}
      </p>
    </div>
  );
}
