"use client";

// Under the speed-test results: Surfshark's four products in one compact card.
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { pick } from "@/i18n/config";
import { affiliateMessages } from "@/i18n/messages/affiliate";
import { affHref, OFFER_KEYS, OFFER_NAMES } from "@/lib/affiliate";
import { useAffiliate } from "./useAffiliate";
import { OfferIcon } from "./OfferArt";

export default function PartnerCard({ className = "" }: { className?: string }) {
  const aff = useAffiliate();
  const locale = useLocale();
  const m = pick(affiliateMessages, locale);
  if (!aff?.show || !aff.placements.resultsCard) return null;
  const offers = OFFER_KEYS.filter((k) => aff.offers[k]);
  if (!offers.length) return null;

  return (
    <aside aria-label={m.sponsored} className={`rounded-3xl bg-white p-5 text-start ring-1 ring-slate-900/[0.07] dark:bg-white/[0.03] dark:ring-white/[0.08] sm:p-6 ${className}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{m.card.title}</h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:bg-white/[0.06] dark:text-slate-400">{m.sponsored} · Surfshark</span>
      </div>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{m.card.text}</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {offers.map((k) => (
          <li key={k}>
            <a
              href={affHref(k, "resultsCard")}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex items-center gap-3 rounded-2xl p-3 ring-1 ring-slate-900/[0.06] transition hover:bg-teal-50/60 hover:ring-teal-300/60 dark:ring-white/[0.08] dark:hover:bg-teal-400/[0.06] dark:hover:ring-teal-400/30"
            >
              <OfferIcon offer={k} className="h-10 w-10 rounded-xl" icon="h-5 w-5" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-slate-900 dark:text-white">{OFFER_NAMES[k]}</span>
                <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{m.offers[k].short}</span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-300">
                {m.card.see}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-slate-400 dark:text-slate-500">{m.disclosure}</p>
    </aside>
  );
}
