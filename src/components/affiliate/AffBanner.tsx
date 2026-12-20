"use client";

// Surfshark offer banner: fills empty ad spaces (horizontal or side rail) and blog boxes.
// Renders nothing when offers are off, the visitor's country is excluded, or the spot is disabled.
import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { pick } from "@/i18n/config";
import { affiliateMessages } from "@/i18n/messages/affiliate";
import { affHref, type AffPlacement, type OfferKey } from "@/lib/affiliate";
import { useAffiliate } from "./useAffiliate";
import { OFFER_ICON, OfferIcon } from "./OfferArt";

type Props = {
  offer: OfferKey;
  /** Which settings switch controls this spot. */
  spot: Extract<AffPlacement, "emptySlots" | "blog">;
  /** Sent as aff_sub to the partner dashboard, e.g. "slot-footer" or "blog-best-vpn". */
  tracking: string;
  vertical?: boolean;
  className?: string;
};

export default function AffBanner({ offer, spot, tracking, vertical = false, className = "" }: Props) {
  const aff = useAffiliate();
  const locale = useLocale();
  const m = pick(affiliateMessages, locale);
  if (!aff?.show || !aff.placements[spot] || !aff.offers[offer]) return null;
  const o = m.offers[offer];
  const Icon = OFFER_ICON[offer];
  const href = affHref(offer, tracking);
  const linkProps = { href, target: "_blank", rel: "sponsored nofollow noopener" } as const;

  if (vertical) {
    const t = RAIL_THEME[offer];
    return (
      <aside aria-label={m.sponsored} className={`mx-auto w-full ${className}`}>
        <a
          {...linkProps}
          className={`group relative block overflow-hidden rounded-3xl text-white shadow-2xl shadow-black/40 ring-1 transition duration-300 hover:-translate-y-0.5 ${t.card}`}
        >
          {/* Glow + header */}
          <span aria-hidden="true" className={`pointer-events-none absolute -top-20 start-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-3xl rtl:translate-x-1/2 ${t.glow}`} />
          <div className="relative px-5 pb-5 pt-5 text-center">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${t.muted}`}>{m.sponsored} · Surfshark</p>
            <span className={`mx-auto mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br shadow-xl ring-4 ring-white/10 ${t.icon}`}>
              <Icon className="h-8 w-8" aria-hidden="true" />
            </span>
            <p className="mt-4 text-balance text-lg font-extrabold leading-snug">{o.title}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-300">{o.text}</p>
          </div>

          <ul className="relative mx-4 space-y-2.5 rounded-2xl bg-white/[0.05] p-4 ring-1 ring-inset ring-white/10">
            {m.rail.points[offer].map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-100">
                <span className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${t.check}`}>
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {pt}
              </li>
            ))}
          </ul>

          <div className="relative px-4 pb-5 pt-4">
            <p className={`flex items-center justify-center gap-1.5 text-xs font-semibold ${t.accent}`}>
              <BadgeCheck className="h-4 w-4" aria-hidden="true" /> {m.rail.badge}
            </p>
            <span className={`mt-3 flex h-12 items-center justify-center gap-2 rounded-full px-4 text-center text-sm font-bold shadow-lg transition ${t.btn}`}>
              {o.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
            </span>
            <p className="mt-3 text-center text-[10px] leading-snug text-slate-400">{m.disclosure}</p>
          </div>
        </a>
      </aside>
    );
  }

  return (
    <aside aria-label={m.sponsored} className={`mx-auto w-full ${className}`}>
      <div className="relative overflow-hidden rounded-2xl bg-[radial-gradient(120%_160%_at_0%_0%,#0f3d47_0%,#0a2530_45%,#071a22_100%)] p-3.5 text-white ring-1 ring-teal-400/20 sm:p-5">
        <span aria-hidden="true" className="pointer-events-none absolute -end-12 -top-16 h-44 w-44 rounded-full bg-teal-400/15 blur-3xl" />
        <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
            <OfferIcon offer={offer} className="h-11 w-11 sm:h-14 sm:w-14" icon="h-5 w-5 sm:h-6 sm:w-6" />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-teal-200/70">{m.sponsored} · Surfshark</p>
              <p className="mt-0.5 text-[15px] font-extrabold leading-snug sm:mt-1 sm:text-lg">{o.title}</p>
              <p className="mt-1 hidden text-sm leading-relaxed text-slate-300 sm:block">{o.text}</p>
            </div>
          </div>
          <a {...linkProps} className="group inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-teal-400 px-5 text-sm font-bold text-slate-950 shadow-lg shadow-teal-900/30 transition hover:bg-teal-300 sm:h-11 sm:w-auto">
            {o.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
          </a>
        </div>
        <p className="relative mt-2.5 text-[10px] leading-snug text-slate-400 sm:mt-3 sm:text-[11px]">{m.disclosure}</p>
      </div>
    </aside>
  );
}

/** Each product gets its own look so the two side rails don't repeat each other. */
const RAIL_THEME: Record<OfferKey, { card: string; glow: string; icon: string; check: string; accent: string; muted: string; btn: string }> = {
  vpn: {
    card: "bg-[linear-gradient(180deg,#0e3a45_0%,#0a2530_55%,#071a22_100%)] ring-teal-300/25 hover:ring-teal-300/50",
    glow: "bg-teal-400/30",
    icon: "from-teal-300 to-cyan-600",
    check: "bg-teal-400 text-slate-950",
    accent: "text-teal-200",
    muted: "text-teal-200/70",
    btn: "bg-teal-400 text-slate-950 shadow-teal-900/40 group-hover:bg-teal-300",
  },
  antivirus: {
    card: "bg-[linear-gradient(180deg,#123a2a_0%,#0b2a24_55%,#071a1a_100%)] ring-emerald-300/25 hover:ring-emerald-300/50",
    glow: "bg-emerald-400/30",
    icon: "from-lime-300 to-emerald-600",
    check: "bg-emerald-400 text-slate-950",
    accent: "text-emerald-200",
    muted: "text-emerald-200/70",
    btn: "bg-emerald-400 text-slate-950 shadow-emerald-900/40 group-hover:bg-emerald-300",
  },
  adblock: {
    card: "bg-[linear-gradient(180deg,#1b2a55_0%,#141f40_55%,#0c1328_100%)] ring-sky-300/25 hover:ring-sky-300/50",
    glow: "bg-sky-400/30",
    icon: "from-sky-300 to-indigo-600",
    check: "bg-sky-400 text-slate-950",
    accent: "text-sky-200",
    muted: "text-sky-200/70",
    btn: "bg-sky-400 text-slate-950 shadow-sky-900/40 group-hover:bg-sky-300",
  },
  antiscam: {
    card: "bg-[linear-gradient(180deg,#3d2a12_0%,#2a1d10_55%,#1a1209_100%)] ring-amber-300/25 hover:ring-amber-300/50",
    glow: "bg-amber-400/30",
    icon: "from-amber-300 to-orange-600",
    check: "bg-amber-400 text-slate-950",
    accent: "text-amber-200",
    muted: "text-amber-200/70",
    btn: "bg-amber-400 text-slate-950 shadow-amber-900/40 group-hover:bg-amber-300",
  },
};
