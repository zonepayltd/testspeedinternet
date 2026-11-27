// Shared look for the advertise page (same card style as the speed guide).
import type { BubbleTone } from "@/components/guide/IconBubble";

export const GCARD =
  "relative overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/[0.06] dark:bg-white/[0.03] dark:shadow-none dark:ring-white/[0.08]";
export const HOVER =
  "transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-20px_rgba(37,99,235,0.28)] dark:hover:bg-white/[0.05]";

const GLOW: Record<BubbleTone, string> = {
  blue: "bg-brand-400/20",
  cyan: "bg-cyan-400/20",
  violet: "bg-violet-400/20",
  green: "bg-emerald-400/20",
  amber: "bg-amber-400/25",
  rose: "bg-rose-400/20",
};

/** Soft coloured light in a card corner. */
export function Glow({ tone }: { tone: BubbleTone }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute -end-12 -top-12 h-36 w-36 rounded-full blur-3xl ${GLOW[tone]}`} />;
}

export function SectionTitle({ eyebrow, icon: Icon, title, intro }: { eyebrow?: string; icon?: React.ComponentType<{ className?: string }>; title: string; intro?: string }) {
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
