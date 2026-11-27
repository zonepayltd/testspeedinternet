// Speed tiers used by the guide (same ranges as the "tiers at a glance" list):
// <10 slow · 10–50 basic · 50–200 good · 200–500 fast · 500+ very fast.
export function tierIndex(mbps: number): number {
  if (mbps < 10) return 0;
  if (mbps < 50) return 1;
  if (mbps < 200) return 2;
  if (mbps < 500) return 3;
  return 4;
}

/** Badge colours (on dark/gradient backgrounds). */
export const TIER_TEXT = [
  "bg-rose-400/20 text-rose-50 ring-rose-200/30",
  "bg-amber-400/20 text-amber-50 ring-amber-200/30",
  "bg-white/15 text-white ring-white/30",
  "bg-emerald-400/20 text-emerald-50 ring-emerald-200/30",
  "bg-cyan-400/20 text-cyan-50 ring-cyan-200/30",
];

/** Badge colours on normal cards (light + dark). */
export const TIER_BADGE = [
  "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-400/10 dark:text-rose-300 dark:ring-rose-400/20",
  "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20",
  "bg-brand-50 text-brand-700 ring-brand-200 dark:bg-brand-400/10 dark:text-brand-300 dark:ring-brand-400/20",
  "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20",
  "bg-cyan-50 text-cyan-700 ring-cyan-200 dark:bg-cyan-400/10 dark:text-cyan-300 dark:ring-cyan-400/20",
];

/** Minimum download (Mbps) for each "How much speed do you need?" card, in the same order. */
export const USE_MIN_MBPS = [5, 5, 25, 25, 100, 500];
