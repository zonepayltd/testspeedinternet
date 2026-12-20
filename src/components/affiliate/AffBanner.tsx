"use client";

// Surfshark offer banner: fills empty ad spaces (horizontal or side rail) and blog boxes.
// Renders nothing when offers are off, the visitor's country is excluded, or the spot is disabled.
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { pick } from "@/i18n/config";
import { affiliateMessages } from "@/i18n/messages/affiliate";
import { affHref, type AffPlacement, type OfferKey } from "@/lib/affiliate";
import { useAffiliate } from "./useAffiliate";
import { OfferIcon } from "./OfferArt";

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
  const href = affHref(offer, tracking);
  const linkProps = { href, target: "_blank", rel: "sponsored nofollow noopener" } as const;

  if (vertical) {
    return (
      <aside aria-label={m.sponsored} className={`mx-auto w-full ${className}`}>
        <a {...linkProps} className="group block overflow-hidden rounded-2xl bg-gradient-to-b from-[#0b2a33] to-[#071a22] p-4 text-white ring-1 ring-teal-400/20 transition hover:ring-teal-300/50">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-teal-200/70">{m.sponsored}</p>
          <OfferIcon offer={offer} className="mt-3 h-11 w-11" icon="h-5 w-5" />
          <p className="mt-3 text-[15px] font-extrabold leading-snug">{o.title}</p>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">{o.text}</p>
          <span className="mt-4 flex h-10 items-center justify-center gap-1.5 rounded-full bg-teal-400 px-3 text-center text-[13px] font-bold text-slate-950 transition group-hover:bg-teal-300">
            {o.cta}
          </span>
          <p className="mt-3 text-[10px] leading-snug text-slate-400">{m.disclosure}</p>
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
