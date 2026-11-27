import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleAlert, MailX } from "lucide-react";
import { localeFromParams } from "@/i18n/server";
import { lp, pick } from "@/i18n/config";
import { newsletterMessages } from "@/i18n/messages/newsletter";
import { adminConfigured } from "@/lib/firebaseAdmin";
import { unsubscribeByToken } from "@/app/api/newsletter/_lib";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ token?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await localeFromParams(params);
  return { title: pick(newsletterMessages, locale).unsub.metaTitle, robots: { index: false, follow: false } };
}

export default async function UnsubscribePage({ params, searchParams }: Props) {
  const locale = await localeFromParams(params);
  const { token = "" } = await searchParams;
  const m = pick(newsletterMessages, locale).unsub;
  const ok = adminConfigured && token ? await unsubscribeByToken(String(token)).catch(() => false) : false;
  const Icon = ok ? MailX : CircleAlert;

  return (
    <div className="hero-bg">
      <div aria-hidden="true" className="hero-glow" />
      <div className="container relative flex max-w-xl flex-col items-center py-20 text-center md:py-28">
        <span className={`flex h-16 w-16 items-center justify-center rounded-2xl ring-1 ring-inset ${ok ? "bg-brand-50 text-brand-600 ring-brand-100 dark:bg-brand-400/10 dark:text-brand-300 dark:ring-brand-400/20" : "bg-amber-50 text-amber-600 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20"}`}>
          <Icon className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{ok ? m.okTitle : m.badTitle}</h1>
        <p className="muted mt-3 text-[15px] leading-relaxed">{ok ? m.okText : m.badText}</p>
        <Link href={lp(locale, "/")} className="btn-primary mt-8">
          {m.home}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
