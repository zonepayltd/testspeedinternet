"use client";

// Showcase banner for guide pages: VPN + Antivirus side by side, in the visitor's language.
// Controlled by the "Blog articles & guides" switch in Admin → Affiliate offers.
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { pick } from "@/i18n/config";
import { affiliateMessages } from "@/i18n/messages/affiliate";
import { affHref, type OfferKey } from "@/lib/affiliate";
import { useAffiliate } from "./useAffiliate";
import { OFFER_ICON } from "./OfferArt";

const TILE: Record<"vpn" | "antivirus", { icon: string; check: string; btn: string; ring: string }> = {
  vpn: { icon: "from-teal-300 to-cyan-600", check: "bg-teal-400", btn: "bg-teal-400 hover:bg-teal-300", ring: "hover:ring-teal-300/50" },
  antivirus: { icon: "from-lime-300 to-emerald-600", check: "bg-emerald-400", btn: "bg-emerald-400 hover:bg-emerald-300", ring: "hover:ring-emerald-300/50" },
};

export default function GuidePartnerBanner({ tracking, className = "" }: { tracking: string; className?: string }) {
  const aff = useAffiliate();
  const locale = useLocale();
  const m = pick(affiliateMessages, locale);
  if (!aff?.show || !aff.placements.blog) return null;
  const offers = (["vpn", "antivirus"] as const).filter((k) => aff.offers[k]);
  if (!offers.length) return null;

  return (
    <aside aria-label={m.sponsored} className={className}>
      <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_0%_0%,#0f4a55_0%,#0a2a36_45%,#071a22_100%)] p-6 text-white shadow-2xl shadow-slate-900/20 ring-1 ring-teal-400/20 sm:p-8 lg:p-10">
        <span aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 -start-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-200/80">{m.sponsored} · Surfshark</p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-100 ring-1 ring-inset ring-white/15">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {m.guide.eyebrow}
            </p>
            <h2 className="mt-4 text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{m.guide.title}</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">{m.guide.text}</p>
            <p className="mt-5 hidden text-[11px] text-slate-400 lg:block">{m.disclosure}</p>
          </div>

          <div className={`grid gap-4 ${offers.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {offers.map((k: OfferKey & ("vpn" | "antivirus")) => {
              const o = m.offers[k];
              const t = TILE[k];
              const Icon = OFFER_ICON[k];
              return (
                <a
                  key={k}
                  href={affHref(k, tracking)}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className={`group flex flex-col rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/[0.09] ${t.ring}`}
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg ring-4 ring-white/10 ${t.icon}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-base font-extrabold leading-snug">{o.title}</p>
                  <ul className="mt-3 flex-1 space-y-2">
                    {m.rail.points[k].map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[13px] leading-snug text-slate-200">
                        <span className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-slate-950 ${t.check}`}>
                          <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <span className={`mt-5 flex h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold text-slate-950 transition ${t.btn}`}>
                    {o.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
        <p className="relative mt-5 text-center text-[11px] text-slate-400 lg:hidden">{m.disclosure}</p>
      </div>
    </aside>
  );
}
