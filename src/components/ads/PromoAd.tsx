"use client";

// Built-in "Advertise with us" house ad. Two layouts:
//   banner, wide slots (top, in-content, after results, footer); stacks on phones
//   rail, 160px side rails (wide screens)
// Text is translated automatically; admins can override title / text / button / link.
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Megaphone, PackageOpen } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { lp, pick } from "@/i18n/config";
import { promoAdMessages } from "@/i18n/messages/promoAd";

type Props = {
  /** "brand" = Advertise with us (blue), "product" = Add your product here (green) */
  variant?: "brand" | "product";
  title?: string;
  description?: string;
  buttonText?: string;
  link?: string;
  vertical?: boolean;
  /** Force the stacked (phone) layout, e.g. in small preview boxes. */
  compact?: boolean;
  preview?: boolean;
  onClick?: () => void;
};

function Dot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
    </span>
  );
}

// Colours per design.
const THEMES = {
  brand: {
    bg: "bg-[radial-gradient(120%_140%_at_0%_0%,#1e3a8a_0%,#0f1b3d_45%,#070d22_100%)]",
    glowA: "bg-brand-500/30",
    glowB: "bg-cyan-400/15",
    tile: "from-brand-500 to-indigo-600 shadow-brand-600/40",
    eyebrow: "text-sky-300",
    hi: "from-sky-300 to-cyan-200",
    btn: "from-brand-500 to-indigo-500 shadow-brand-600/40 group-hover:shadow-brand-500/60",
    Icon: Megaphone,
  },
  product: {
    bg: "bg-[radial-gradient(120%_140%_at_0%_0%,#065f46_0%,#0b2a2a_45%,#061517_100%)]",
    glowA: "bg-emerald-400/30",
    glowB: "bg-cyan-400/15",
    tile: "from-emerald-400 to-teal-600 shadow-emerald-600/40",
    eyebrow: "text-emerald-300",
    hi: "from-emerald-300 to-lime-200",
    btn: "from-emerald-500 to-teal-500 shadow-emerald-600/40 group-hover:shadow-emerald-500/60",
    Icon: PackageOpen,
  },
} as const;

export default function PromoAd({ variant = "brand", title, description, buttonText, link, vertical = false, compact = false, preview = false, onClick }: Props) {
  const locale = useLocale();
  const all = pick(promoAdMessages, locale);
  const m = variant === "product" ? all.product : all;
  const th = THEMES[variant === "product" ? "product" : "brand"];
  const Icon = th.Icon;
  // Default: straight to the contact form with "Advertising" preselected.
  const href = link?.trim() || `${lp(locale, "/contact")}?topic=advertising#contact-form`;
  const external = /^https?:\/\//i.test(href);
  const cta = buttonText?.trim() || m.cta;

  const shell =
    `group relative block overflow-hidden rounded-2xl ${th.bg} text-white shadow-xl shadow-slate-950/30 ring-1 ring-inset ring-white/10 transition-transform duration-300 hover:-translate-y-0.5`;
  const deco = (
    <>
      <span aria-hidden="true" className={`pointer-events-none absolute -end-16 -top-20 h-56 w-56 rounded-full blur-3xl ${th.glowA}`} />
      <span aria-hidden="true" className={`pointer-events-none absolute -bottom-24 start-1/3 h-48 w-48 rounded-full blur-3xl ${th.glowB}`} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
    </>
  );
  const button = (
    <span className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r px-5 py-3 text-sm font-bold text-white shadow-lg ring-1 ring-inset ring-white/20 transition-all ${th.btn}`}>
      {cta}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
    </span>
  );

  const body = vertical ? (
    // ── Side rail (160px) ──
    <div className="relative flex min-h-[600px] w-full flex-col p-4 [container-type:inline-size] min-[1700px]:p-5">
      {deco}
      <span className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg ring-1 ring-inset ring-white/20 ${th.tile}`}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className={`relative mt-4 flex items-center gap-1.5 text-[10px] font-bold uppercase leading-tight tracking-wider [html[lang=ar]_&]:normal-case ${th.eyebrow}`}>
        <Dot />
        {m.eyebrow}
      </p>
      <p className="relative mt-3 text-[clamp(1.25rem,13cqw,2rem)] font-extrabold leading-tight">{title?.trim() || m.railTitle}</p>
      <p className="relative mt-2 text-[clamp(0.75rem,7cqw,0.95rem)] leading-relaxed text-slate-300">{description?.trim() || m.railText}</p>
      <ul className="relative mt-5 space-y-2.5">
        {m.railPoints.map((pt) => (
          <li key={pt} className="flex gap-1.5 text-[clamp(0.69rem,6.5cqw,0.9rem)] leading-snug text-slate-200">
            <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
            {pt}
          </li>
        ))}
      </ul>
      <div className="relative mt-auto pt-6">
        <span className="mb-3 flex items-center gap-1.5 text-[10px] font-medium text-slate-400">
          <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
          {m.chips[2]}
        </span>
        <span className={`flex w-full items-center justify-center gap-1 rounded-xl bg-gradient-to-r px-2 py-2.5 text-center text-[clamp(0.75rem,7cqw,0.95rem)] font-bold shadow-lg ring-1 ring-inset ring-white/20 ${th.btn}`}>
          {cta}
        </span>
      </div>
    </div>
  ) : (
    // ── Banner (responsive) ──
    <div className={`relative flex flex-col gap-5 p-5 ${compact ? "" : "sm:p-6 md:flex-row md:items-center md:gap-6"}`}>
      {deco}
      <span className={`relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg ring-1 ring-inset ring-white/20 ${compact ? "" : "sm:flex"} ${th.tile}`}>
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
      <div className="relative min-w-0 flex-1 text-start">
        <p className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider [html[lang=ar]_&]:normal-case ${th.eyebrow}`}>
          <Dot />
          {m.eyebrow}
        </p>
        <p className={`mt-1.5 text-xl font-extrabold leading-tight tracking-tight ${compact ? "" : "sm:text-2xl"}`}>
          {title?.trim() ? (
            title
          ) : (
            <>
              {m.titleLead} <span className={`bg-gradient-to-r bg-clip-text text-transparent ${th.hi}`}>{m.titleHighlight}</span>
            </>
          )}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{description?.trim() || m.text}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {m.chips.map((c) => (
            <li key={c} className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200 ring-1 ring-inset ring-white/10">
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div className={`relative shrink-0 [&>span]:w-full ${compact ? "" : "md:[&>span]:w-auto"}`}>{button}</div>
    </div>
  );

  if (preview) return <div className={shell}>{body}</div>;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" onClick={onClick} className={shell}>
        {body}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={shell}>
      {body}
    </Link>
  );
}
